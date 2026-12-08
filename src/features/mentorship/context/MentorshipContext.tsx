import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { getBackendErrorKey, isAnyBackendTransportActive } from '@/backend';
import {
  bookMentorSlot,
  cancelMyBooking,
  getMentors,
  getMentorSlots,
  getMyBookings,
  getMyEnrollments,
  getPackages,
  getTracks,
  submitSessionFeedback,
  type MentorBookingDto,
  type MentorSlotDto,
  type MentorSummaryDto,
  type MentorshipPackageDto as PackageDto,
  type MentorshipTrackDto as TrackSummaryDto,
} from '@/features/mentorship/services/mentorshipService';
import {
  currentEnrollment,
  sortSessions,
  toBalance,
  toMentor,
  toSession,
  toSlots,
} from '@/features/mentorship/utils/mentorship';
import type {
  BookingDraft,
  FeedbackDraft,
  Mentor,
  MentorshipBalance,
  MentorshipSession,
} from '@/features/mentorship/types/mentorship';

interface MentorshipContextType {
  status: 'loading' | 'ready' | 'error';
  errorKey: string | null;
  /** True only in local dev when no backend transport is active; backed by typed fixtures in mentorshipService. */
  isBackendPreviewMode: boolean;
  reload: () => void;
  trackName: string | null;
  mentors: Mentor[];
  sessions: MentorshipSession[];
  balance: MentorshipBalance | null;
  draft: BookingDraft | null;
  setBookingDraft: (draft: BookingDraft | null) => void;
  confirmBooking: (draftOverride?: BookingDraft) => Promise<MentorshipSession>;
  cancelSession: (sessionId: string) => Promise<void>;
  submitFeedback: (feedback: FeedbackDraft) => Promise<void>;
  reminderDismissed: boolean;
  dismissReminder: () => void;
  getSessionById: (id: string) => MentorshipSession | undefined;
  getMentorById: (id: string) => Mentor | undefined;
}

type RawData = {
  trackId: string | null;
  trackName: string | null;
  pkg: PackageDto | undefined;
  tracks: TrackSummaryDto[];
  mentors: MentorSummaryDto[];
  slots: Map<string, MentorSlotDto[] | null>;
  bookings: MentorBookingDto[];
};

const MentorshipContext = createContext<MentorshipContextType | undefined>(undefined);

async function loadSlots(mentors: MentorSummaryDto[]): Promise<Map<string, MentorSlotDto[] | null>> {
  const results = await Promise.allSettled(mentors.map((mentor) => getMentorSlots(mentor.userId)));
  return new Map(
    mentors.map((mentor, index) => {
      const result = results[index];
      return [mentor.userId, result.status === 'fulfilled' ? result.value : null];
    }),
  );
}

async function loadAll(): Promise<RawData> {
  const [enrollments, tracks, packages, bookings] = await Promise.all([
    getMyEnrollments(),
    getTracks(),
    getPackages(),
    getMyBookings(),
  ]);
  const enrollment = currentEnrollment(enrollments);
  const trackId = enrollment?.trackId ?? null;
  const mentors = await getMentors(trackId ? { trackId } : undefined);
  return {
    trackId,
    trackName: tracks.find((track) => track.id === trackId)?.name ?? null,
    pkg: packages.find((item) => item.id === enrollment?.packageId),
    tracks,
    mentors,
    slots: await loadSlots(mentors),
    bookings,
  };
}

export const MentorshipProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n } = useTranslation();
  const language = i18n.language;
  const isBackendPreviewMode = import.meta.env.DEV && !isAnyBackendTransportActive();

  const [raw, setRaw] = useState<RawData | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [draft, setDraft] = useState<BookingDraft | null>(null);
  const [reminderDismissed, setReminderDismissed] = useState(false);

  useEffect(() => {
    let active = true;
    setStatus((current) => (current === 'ready' ? current : 'loading'));
    loadAll()
      .then((data) => {
        if (!active) return;
        setRaw(data);
        setStatus('ready');
        setErrorKey(null);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setErrorKey(getBackendErrorKey(error));
        setStatus('error');
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  const reload = useCallback(() => setAttempt((value) => value + 1), []);

  const view = useMemo(() => {
    if (!raw) return { mentors: [] as Mentor[], sessions: [] as MentorshipSession[], balance: null };
    const now = Date.now();
    const fallbackTrack = raw.trackName ?? '';
    const sessions = sortSessions(
      raw.bookings.map((booking) => toSession(booking, language, now, fallbackTrack)),
    );
    const bookedSlotIds = new Set(
      raw.bookings.filter((booking) => booking.status === 'Booked').map((booking) => booking.slotId),
    );
    const mentors: Mentor[] = raw.mentors.map((mentor) => {
      const slots = raw.slots.get(mentor.userId);
      const parsedSlots = slots
        ? toSlots(slots, bookedSlotIds, language, now, mentor.userId)
        : [];
      const firstAvailable = parsedSlots.find((s) => s.available) ?? null;
      const mapped = toMentor(mentor, raw.tracks);
      return {
        ...mapped,
        nextAvailableAt: firstAvailable?.startsAt ?? null,
        slots: parsedSlots,
        slotsError: slots === null,
      };
    });
    return { mentors, sessions, balance: toBalance(raw.pkg, sessions) };
  }, [raw, language]);

  // Reloads the bookings and the booked mentor's slots after a booking change.
  const refreshBookings = useCallback(async (mentorId?: string) => {
    const [bookings, slots] = await Promise.all([
      getMyBookings(),
      mentorId ? getMentorSlots(mentorId).catch(() => null) : Promise.resolve(undefined),
    ]);
    setRaw((current) => {
      if (!current) return current;
      const nextSlots = new Map(current.slots);
      if (mentorId && slots !== undefined) nextSlots.set(mentorId, slots);
      return { ...current, bookings, slots: nextSlots };
    });
    return bookings;
  }, []);

  const confirmBooking = useCallback(
    async (draftOverride?: BookingDraft): Promise<MentorshipSession> => {
      const activeDraft = draftOverride ?? draft;
      if (!activeDraft) throw new Error('No draft booking found');
      const booking = await bookMentorSlot(
        activeDraft.mentorId,
        activeDraft.slotId,
        activeDraft.topic,
      );
      const bookings = await refreshBookings(activeDraft.mentorId).catch(() => null);
      const saved = bookings?.find((item) => item.id === booking.id) ?? booking;
      setDraft(null);
      return toSession(saved, language, Date.now(), raw?.trackName ?? '');
    },
    [draft, language, raw?.trackName, refreshBookings],
  );

  const cancelSession = useCallback(
    async (sessionId: string) => {
      const session = view.sessions.find((item) => item.id === sessionId);
      await cancelMyBooking(sessionId);
      await refreshBookings(session?.mentorId).catch(() => undefined);
    },
    [refreshBookings, view.sessions],
  );

  const submitFeedback = useCallback(async (feedback: FeedbackDraft) => {
    await submitSessionFeedback(feedback);
    setRaw((current) => {
      if (!current) return current;
      return {
        ...current,
        bookings: current.bookings.map((booking) =>
          booking.id === feedback.sessionId
            ? { ...booking, feedbackSubmitted: true }
            : booking,
        ),
      };
    });
  }, []);

  const value: MentorshipContextType = {
    status,
    errorKey,
    isBackendPreviewMode,
    reload,
    trackName: raw?.trackName ?? null,
    mentors: view.mentors,
    sessions: view.sessions,
    balance: view.balance,
    draft,
    setBookingDraft: setDraft,
    confirmBooking,
    cancelSession,
    submitFeedback,
    reminderDismissed,
    dismissReminder: () => setReminderDismissed(true),
    getSessionById: (id) => view.sessions.find((item) => item.id === id),
    getMentorById: (id) => view.mentors.find((item) => item.id === id),
  };

  return <MentorshipContext.Provider value={value}>{children}</MentorshipContext.Provider>;
};

export const useMentorship = () => {
  const context = useContext(MentorshipContext);
  if (!context) {
    throw new Error('useMentorship must be used within a MentorshipProvider');
  }
  return context;
};
