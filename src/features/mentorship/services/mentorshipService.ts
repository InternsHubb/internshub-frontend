import { isAnyBackendTransportActive, notConnected } from '@/backend';
import {
  PREVIEW_ENROLLMENTS,
  PREVIEW_MENTORS,
  PREVIEW_PACKAGES,
  PREVIEW_TRACKS,
  createInitialPreviewBookings,
  createPreviewSlotsByMentor,
} from '@/features/mentorship/data/mentorshipFixtures';
import type {
  FeedbackDraft,
  MentorBookingDto,
  MentorSlotDto,
  MentorSummaryDto,
  MentorshipEnrollmentDto,
  MentorshipPackageDto,
  MentorshipTrackDto,
} from '@/features/mentorship/types/mentorship';

export type {
  MentorBookingDto,
  MentorSlotDto,
  MentorSummaryDto,
  MentorshipEnrollmentDto,
  MentorshipPackageDto,
  MentorshipTrackDto,
};

// PREVIEW: In-memory session store active ONLY in local disconnected dev mode (`DEV && !isAnyBackendTransportActive()`).
// Once backend endpoints are wired, replace the preview branch below with real HTTP calls.
function isLocalPreviewActive(): boolean {
  return import.meta.env.DEV && !isAnyBackendTransportActive();
}

let previewBookingsStore: MentorBookingDto[] | null = null;
let previewSlotsStore: Record<string, MentorSlotDto[]> | null = null;

function getPreviewBookings(): MentorBookingDto[] {
  if (!previewBookingsStore) {
    previewBookingsStore = createInitialPreviewBookings();
  }
  return previewBookingsStore;
}

function getPreviewSlots(): Record<string, MentorSlotDto[]> {
  if (!previewSlotsStore) {
    previewSlotsStore = createPreviewSlotsByMentor();
  }
  return previewSlotsStore;
}

export async function getMyEnrollments(): Promise<MentorshipEnrollmentDto[]> {
  if (isLocalPreviewActive()) return [...PREVIEW_ENROLLMENTS]; // PREVIEW
  return notConnected('mentorship', 'getMyEnrollments');
}

export async function getPackages(): Promise<MentorshipPackageDto[]> {
  if (isLocalPreviewActive()) return [...PREVIEW_PACKAGES]; // PREVIEW
  return notConnected('mentorship', 'getPackages');
}

export async function getTracks(): Promise<MentorshipTrackDto[]> {
  if (isLocalPreviewActive()) return [...PREVIEW_TRACKS]; // PREVIEW
  return notConnected('mentorship', 'getTracks');
}

export async function getMentors(params?: { trackId?: string }): Promise<MentorSummaryDto[]> {
  if (isLocalPreviewActive()) {
    const trackId = params?.trackId;
    return trackId
      ? PREVIEW_MENTORS.filter((mentor) => mentor.trackIds.includes(trackId))
      : [...PREVIEW_MENTORS]; // PREVIEW
  }
  return notConnected('mentorship', 'getMentors');
}

export async function getMentorSlots(mentorId: string): Promise<MentorSlotDto[]> {
  if (isLocalPreviewActive()) {
    const slots = getPreviewSlots()[mentorId] ?? [];
    return slots.map((slot) => ({ ...slot })); // PREVIEW
  }
  return notConnected('mentorship', 'getMentorSlots');
}

export async function getMyBookings(): Promise<MentorBookingDto[]> {
  if (isLocalPreviewActive()) {
    return getPreviewBookings().map((booking) => ({ ...booking })); // PREVIEW
  }
  return notConnected('mentorship', 'getMyBookings');
}

export async function bookMentorSlot(
  mentorId: string,
  slotId: string,
  topic?: string,
): Promise<MentorBookingDto> {
  if (isLocalPreviewActive()) {
    // PREVIEW: Local stateful booking simulation when backend is disconnected in dev mode.
    const mentor = PREVIEW_MENTORS.find((item) => item.userId === mentorId);
    const slots = getPreviewSlots()[mentorId] ?? [];
    const slot = slots.find((item) => item.id === slotId);
    if (!mentor || !slot) {
      throw new Error('Selected slot is no longer available');
    }

    slot.isBlocked = true;
    const newBooking: MentorBookingDto = {
      id: `session-${Date.now()}`,
      mentorUserId: mentor.userId,
      mentorName: mentor.fullName,
      mentorTitle: mentor.title,
      mentorCompany: mentor.company,
      mentorAvatarUrl: mentor.avatarUrl ?? null,
      slotId: slot.id,
      startsAt: slot.startsAt,
      endsAt: slot.endsAt,
      status: 'Booked',
      topic: topic?.trim() || 'React state management in a large application',
      meetingUrl: 'https://meet.google.com/hub-vance-430',
      cancelledAt: null,
      feedbackSubmitted: false,
    };
    previewBookingsStore = [newBooking, ...getPreviewBookings()];
    return { ...newBooking };
  }
  return notConnected('mentorship', 'bookMentorSlot');
}

export async function cancelMyBooking(bookingId: string): Promise<void> {
  if (isLocalPreviewActive()) {
    // PREVIEW: Local stateful cancellation simulation preserving the 24h standard/late rule.
    const bookings = getPreviewBookings();
    const target = bookings.find((item) => item.id === bookingId);
    if (!target) {
      throw new Error('Booking not found');
    }
    target.status = 'Cancelled';
    target.cancelledAt = new Date().toISOString();

    const slots = getPreviewSlots()[target.mentorUserId];
    const matchingSlot = slots?.find((item) => item.id === target.slotId);
    if (matchingSlot) {
      matchingSlot.isBlocked = false;
    }
    return;
  }
  return notConnected('mentorship', 'cancelMyBooking');
}

export async function submitSessionFeedback(draft: FeedbackDraft): Promise<void> {
  if (isLocalPreviewActive()) {
    // PREVIEW: Feedback submit stays local in preview mode until backend endpoint is wired.
    const target = getPreviewBookings().find((item) => item.id === draft.sessionId);
    if (target) {
      target.feedbackSubmitted = true;
    }
    return;
  }
  return notConnected('mentorship', 'submitSessionFeedback');
}
