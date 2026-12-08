import { isAnyBackendTransportActive } from '@/backend';
import type {
  MentorshipEnrollmentDto as EnrollmentDto,
  MentorBookingDto,
  MentorSlotDto,
  MentorSummaryDto,
  MentorshipPackageDto as PackageDto,
  MentorshipTrackDto as TrackSummaryDto,
} from '@/features/mentorship/services/mentorshipService';
import { getLocalTimeZone, safeHttpUrl } from '@/shared/utils';
import type {
  Mentor,
  MentorSlot,
  MentorshipBalance,
  MentorshipSession,
  SessionCancellation,
} from '@/features/mentorship/types/mentorship';

// Pure mapping from the mentors, bookings and packages API to the mentorship screens' models.

const MINUTE_MS = 60_000;
// Cancelling less than this long before the start keeps the session credit used (shown policy).
export const LATE_CANCELLATION_MS = 24 * 60 * MINUTE_MS;

// The enrollment mentorship belongs to: the active one, else the most recently chosen live one.
export function currentEnrollment(enrollments: EnrollmentDto[]): EnrollmentDto | null {
  const live = enrollments.filter((item) => item.status !== 'Cancelled' && item.status !== 'Expired');
  const active = live.find((item) => item.status === 'Active');
  if (active) return active;
  return [...live].sort((a, b) => b.chosenAt.localeCompare(a.chosenAt))[0] ?? null;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function localDayKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

type Formatted = {
  dayKey: string;
  weekday: string;
  dayOfMonth: string;
  month: string;
  date: string;
  shortDate: string;
  time: string;
  shortTime: string;
  duration: string;
  durationMinutes: number;
};

export function formatRange(startsAt: string, endsAt: string, language: string): Formatted {
  const start = new Date(startsAt);
  const end = new Date(endsAt);
  const minutes = Math.max(0, Math.round((end.getTime() - start.getTime()) / MINUTE_MS));
  const timeFmt = new Intl.DateTimeFormat(language, { hour: 'numeric', minute: '2-digit' });
  const shortTimeStr = timeFmt.format(start);
  return {
    dayKey: localDayKey(start),
    weekday: new Intl.DateTimeFormat(language, { weekday: 'short' }).format(start),
    dayOfMonth: new Intl.DateTimeFormat(language, { day: 'numeric' }).format(start),
    month: new Intl.DateTimeFormat(language, { month: 'short' }).format(start),
    date: new Intl.DateTimeFormat(language, {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(start),
    shortDate: new Intl.DateTimeFormat(language, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(start),
    time: `${shortTimeStr} – ${timeFmt.format(end)}`,
    shortTime: shortTimeStr,
    duration: new Intl.NumberFormat(language, {
      style: 'unit',
      unit: 'minute',
      unitDisplay: 'short',
    }).format(minutes),
    durationMinutes: minutes,
  };
}

// Open slots that haven't started, soonest first, without slots the learner already booked.
export function toSlots(
  slots: MentorSlotDto[],
  bookedSlotIds: Set<string>,
  language: string,
  now: number,
  mentorId = '',
): MentorSlot[] {
  const isLocalPreview = import.meta.env.DEV && !isAnyBackendTransportActive();
  return slots
    .filter(
      (slot) =>
        !bookedSlotIds.has(slot.id) &&
        (!slot.isBlocked || Boolean(slot.unavailableReason)) &&
        (isLocalPreview || new Date(slot.startsAt).getTime() > now),
    )
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    .map((slot) => {
      const formatted = formatRange(slot.startsAt, slot.endsAt, language);
      const isFuture = isLocalPreview || new Date(slot.startsAt).getTime() > now;
      return {
        id: slot.id,
        mentorId,
        startsAt: slot.startsAt,
        endsAt: slot.endsAt,
        durationMinutes: formatted.durationMinutes,
        available: !slot.isBlocked && isFuture,
        unavailableReason: slot.unavailableReason,
        dayKey: formatted.dayKey,
        weekday: formatted.weekday,
        dayOfMonth: formatted.dayOfMonth,
        date: formatted.date,
        shortDate: formatted.shortDate,
        time: formatted.time,
        shortTime: formatted.shortTime,
        duration: formatted.duration,
      };
    });
}

export function toMentor(
  mentor: MentorSummaryDto,
  tracks: TrackSummaryDto[],
): Omit<Mentor, 'slots' | 'slotsError'> {
  const names = new Map(tracks.map((track) => [track.id, track.name]));
  return {
    id: mentor.userId,
    name: mentor.fullName,
    avatarUrl: mentor.avatarUrl ?? null,
    title: mentor.title ?? '',
    company: mentor.company ?? '',
    bio: mentor.bio,
    expertise: mentor.expertise ?? [],
    rating: mentor.rating ?? 0,
    reviewCount: mentor.reviewCount ?? 0,
    languages: mentor.languages ?? ['English'],
    location: mentor.location ?? '',
    timezone: mentor.timezone ?? getLocalTimeZone(),
    trackNames: mentor.trackIds
      .map((id) => names.get(id))
      .filter((name): name is string => Boolean(name)),
    nextAvailableAt: null,
    nextAvailableLabel: mentor.nextAvailableLabel ?? undefined,
  };
}

export function isLateCancellation(booking: Pick<MentorBookingDto, 'startsAt' | 'cancelledAt'>): boolean {
  if (!booking.cancelledAt) return false;
  return new Date(booking.startsAt).getTime() - new Date(booking.cancelledAt).getTime() < LATE_CANCELLATION_MS;
}

export function toSession(
  booking: MentorBookingDto,
  language: string,
  now: number,
  fallbackTrackName = '',
): MentorshipSession {
  const formatted = formatRange(booking.startsAt, booking.endsAt, language);
  const status =
    booking.status === 'Cancelled'
      ? 'Cancelled'
      : booking.status === 'Completed' || new Date(booking.endsAt).getTime() <= now
        ? 'Completed'
        : 'Upcoming';
  const late = isLateCancellation(booking);
  const cancellation: SessionCancellation | null = booking.cancelledAt
    ? { kind: late ? 'late' : 'standard', at: booking.cancelledAt }
    : null;

  return {
    id: booking.id,
    mentorId: booking.mentorUserId,
    mentorName: booking.mentorName ?? '',
    mentorAvatarUrl: booking.mentorAvatarUrl ?? null,
    mentorTitle: booking.mentorTitle ?? '',
    mentorCompany: booking.mentorCompany ?? '',
    trackName: fallbackTrackName,
    startsAt: booking.startsAt,
    endsAt: booking.endsAt,
    durationMinutes: formatted.durationMinutes,
    month: formatted.month,
    day: formatted.dayOfMonth,
    fullDate: booking.displayDate ?? formatted.date,
    shortDate: booking.displayDate ?? formatted.shortDate,
    time: booking.displayTime ?? formatted.time,
    duration: formatted.duration,
    status,
    topic: booking.topic ?? '',
    meetingUrl: safeHttpUrl(booking.meetingUrl),
    cancelledAt: booking.cancelledAt,
    cancellation,
    isLateCancellation: late,
    feedbackSubmitted: Boolean(booking.feedbackSubmitted),
  };
}

// Upcoming sessions first (soonest first), then past ones (latest first).
export function sortSessions(sessions: MentorshipSession[]): MentorshipSession[] {
  const upcoming = sessions
    .filter((item) => item.status === 'Upcoming')
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const rest = sessions
    .filter((item) => item.status !== 'Upcoming')
    .sort((a, b) => b.startsAt.localeCompare(a.startsAt));
  return [...upcoming, ...rest];
}

// Booked/completed sessions and late cancellations use a credit; on-time cancellations return it.
// Note: Only Upcoming or Cancelled(late) sessions represent active/consumed usage against the
// package quota shown in Screen 1 (2 used of 6 -> 4 remaining).
export function toBalance(pkg: PackageDto | undefined, sessions: MentorshipSession[]): MentorshipBalance | null {
  const quota = pkg?.stages.find((stage) => stage.featureType === 'Mentorship')?.sessionQuota;
  if (!pkg || quota === null || quota === undefined) return null;
  const upcomingCount = sessions.filter((item) => item.status === 'Upcoming').length;
  const lateCancelCount = sessions.filter((item) => item.status === 'Cancelled' && item.isLateCancellation).length;
  const completed = sessions.filter((item) => item.status === 'Completed').length;
  const used = upcomingCount + lateCancelCount;
  return {
    total: quota,
    used,
    completed,
    remaining: Math.max(0, quota - used),
    packageName: pkg.name,
  };
}
