// Mentorship view models, built from mentors, bookings, and packages services.
// Dates are formatted for the learner's active language and local time zone.

export type MentorshipEnrollmentDto = {
  id: string;
  packageId: string;
  trackId: string;
  status: 'PendingPayment' | 'Active' | 'Cancelled' | 'Expired' | string;
  chosenAt: string;
};

export type MentorshipPackageDto = {
  id: string;
  name: string;
  durationMonths: number;
  stages: Array<{ featureType: string; sessionQuota?: number | null }>;
};

export type MentorshipTrackDto = {
  id: string;
  code: string;
  name: string;
};

export type MentorSummaryDto = {
  userId: string;
  fullName: string;
  avatarUrl?: string | null;
  title?: string;
  company?: string;
  bio: string;
  expertise?: string[];
  rating?: number;
  reviewCount?: number;
  languages?: string[];
  location?: string;
  timezone?: string;
  trackIds: string[];
  nextAvailableLabel?: string | null;
};

export type MentorSlotDto = {
  id: string;
  startsAt: string;
  endsAt: string;
  isBlocked: boolean;
  unavailableReason?: string;
};

export type MentorBookingDto = {
  id: string;
  mentorUserId: string;
  mentorName?: string | null;
  mentorAvatarUrl?: string | null;
  mentorTitle?: string;
  mentorCompany?: string;
  slotId: string;
  startsAt: string;
  endsAt: string;
  displayDate?: string;
  displayTime?: string;
  status: 'Booked' | 'Cancelled' | 'Completed' | string;
  topic?: string;
  meetingUrl?: string | null;
  cancelledAt: string | null;
  feedbackSubmitted?: boolean;
};

export interface MentorSlot {
  id: string;
  mentorId: string;
  startsAt: string;
  endsAt: string;
  durationMinutes: number;
  available: boolean;
  unavailableReason?: string;
  // Local calendar day (YYYY-MM-DD), used to group slots by date.
  dayKey: string;
  weekday: string;
  dayOfMonth: string;
  date: string;
  shortDate: string;
  time: string;
  shortTime: string;
  duration: string;
}

export interface Mentor {
  id: string;
  name: string;
  avatarUrl: string | null;
  title: string;
  company: string;
  bio: string;
  expertise: string[];
  rating: number;
  reviewCount: number;
  languages: string[];
  location: string;
  timezone: string;
  trackNames: string[];
  nextAvailableAt: string | null;
  nextAvailableLabel?: string;
  // Open, future slots, soonest first. Empty when the mentor has none or they failed to load.
  slots: MentorSlot[];
  slotsError: boolean;
}

export interface BookingDraft {
  mentor: Mentor;
  slot: MentorSlot;
  mentorId: string;
  slotId: string;
  startsAt: string;
  durationMinutes: number;
  topic: string;
}

export type SessionStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export interface SessionCancellation {
  kind: 'standard' | 'late';
  at: string;
}

export interface MentorshipSession {
  id: string;
  mentorId: string;
  mentorName: string;
  mentorAvatarUrl: string | null;
  mentorTitle: string;
  mentorCompany: string;
  trackName: string;
  startsAt: string;
  endsAt: string;
  durationMinutes: number;
  month: string;
  day: string;
  fullDate: string;
  shortDate: string;
  time: string;
  duration: string;
  status: SessionStatus;
  topic: string;
  // Only an http(s) URL from the backend; null until the mentor has set one.
  meetingUrl: string | null;
  cancelledAt: string | null;
  cancellation: SessionCancellation | null;
  // Cancelled less than 24 hours before the start, so the session credit is used.
  isLateCancellation: boolean;
  feedbackSubmitted: boolean;
}

export interface FeedbackDraft {
  sessionId: string;
  rating: number;
  comment?: string;
}

// From the Mentorship stage quota of the learner's package and their bookings.
export interface MentorshipBalance {
  total: number;
  used: number;
  completed: number;
  remaining: number;
  packageName: string;
}

export interface ChatMessage {
  id: string;
  threadId: string;
  author: 'me' | 'them';
  body: string;
  sentAt: string;
  read?: boolean;
}

export interface ChatThread {
  id: string;
  mentorId: string;
  participantName: string;
  avatarUrl: string;
  roleLabel: string;
  trackLabel: string;
  isOnline: boolean;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  sessionId?: string;
  sessionChipLabel?: string;
  upcomingSession?: {
    date: string;
    time: string;
    subtitle: string;
  };
  messages: ChatMessage[];
}
