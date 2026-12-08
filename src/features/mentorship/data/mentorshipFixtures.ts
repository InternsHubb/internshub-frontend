import type {
  MentorBookingDto,
  MentorSlotDto,
  MentorSummaryDto,
  MentorshipEnrollmentDto,
  MentorshipPackageDto,
  MentorshipTrackDto,
} from '@/features/mentorship/types/mentorship';

// PREVIEW: Exact screenshot-accurate mentorship fixtures used ONLY in local backend-disconnected
// dev preview (`DEV && !isAnyBackendTransportActive()`).

const HOUR_MS = 3_600_000;
const DAY_MS = 24 * HOUR_MS;

function hoursFromNowIso(hours: number): string {
  return new Date(Date.now() + hours * HOUR_MS).toISOString();
}

function slotIso(dayOffset: number, hour: number, minute = 0): { startsAt: string; endsAt: string } {
  const start = new Date(Date.now() + dayOffset * DAY_MS);
  start.setHours(hour, minute, 0, 0);
  const end = new Date(start.getTime() + 45 * 60_000);
  return { startsAt: start.toISOString(), endsAt: end.toISOString() };
}

// Schedule slots matching Screen 3 & Screen 4 screenshots (October 2026 week MON 23 - SUN 29)
const OCT_2026_SLOTS: ReadonlyArray<{
  id: string;
  startsAt: string;
  endsAt: string;
  isBlocked: boolean;
  unavailableReason?: string;
}> = [
  { id: 'slot-oct24-1', startsAt: '2026-10-24T10:30:00', endsAt: '2026-10-24T11:15:00', isBlocked: false },
  { id: 'slot-oct24-2', startsAt: '2026-10-24T14:00:00', endsAt: '2026-10-24T14:45:00', isBlocked: false },
  { id: 'slot-oct25-900', startsAt: '2026-10-25T09:00:00', endsAt: '2026-10-25T09:45:00', isBlocked: true, unavailableReason: 'Unavailable' },
  { id: 'slot-oct25-1030', startsAt: '2026-10-25T10:30:00', endsAt: '2026-10-25T11:15:00', isBlocked: false },
  { id: 'slot-oct25-1400', startsAt: '2026-10-25T14:00:00', endsAt: '2026-10-25T14:45:00', isBlocked: false },
  { id: 'slot-oct25-1530', startsAt: '2026-10-25T15:30:00', endsAt: '2026-10-25T16:15:00', isBlocked: true, unavailableReason: 'Unavailable' },
  { id: 'slot-oct25-1630', startsAt: '2026-10-25T16:30:00', endsAt: '2026-10-25T17:15:00', isBlocked: false },
  { id: 'slot-oct25-1730', startsAt: '2026-10-25T17:30:00', endsAt: '2026-10-25T18:15:00', isBlocked: false },
  { id: 'slot-oct26-1', startsAt: '2026-10-26T11:00:00', endsAt: '2026-10-26T11:45:00', isBlocked: false },
  { id: 'slot-oct26-2', startsAt: '2026-10-26T13:30:00', endsAt: '2026-10-26T14:15:00', isBlocked: false },
  { id: 'slot-oct26-3', startsAt: '2026-10-26T16:00:00', endsAt: '2026-10-26T16:45:00', isBlocked: false },
  { id: 'slot-oct27-1', startsAt: '2026-10-27T15:00:00', endsAt: '2026-10-27T15:45:00', isBlocked: false },
  { id: 'slot-oct30-1', startsAt: '2026-10-30T15:00:00', endsAt: '2026-10-30T15:45:00', isBlocked: false },
  { id: 'slot-nov15-1', startsAt: '2026-11-15T20:30:00', endsAt: '2026-11-15T21:15:00', isBlocked: false },
];

export const PREVIEW_TRACKS: MentorshipTrackDto[] = [
  { id: 'track-frontend', code: 'FE', name: 'Frontend Development' },
];

export const PREVIEW_PACKAGES: MentorshipPackageDto[] = [
  {
    id: 'pkg-6m',
    name: '6-Month Career Track',
    durationMonths: 6,
    stages: [{ featureType: 'Mentorship', sessionQuota: 6 }],
  },
];

export const PREVIEW_ENROLLMENTS: MentorshipEnrollmentDto[] = [
  {
    id: 'enr-preview-1',
    packageId: 'pkg-6m',
    trackId: 'track-frontend',
    status: 'Active',
    chosenAt: '2026-09-01T10:00:00.000Z',
  },
];

// Featured mentor shown across Screens 3-13 (accessible via /mentorship/mentors/alex-vance)
export const PREVIEW_PRIMARY_MENTOR: MentorSummaryDto = {
  userId: 'alex-vance',
  fullName: 'Alex Vance',
  avatarUrl: null,
  title: 'Senior Frontend Engineer & UI Architect',
  company: 'Spacetech',
  bio: 'Alex is a Senior Frontend Engineer and UI Architect focusing on practical code craft, component modularity, and interview readiness. Mentorship sessions are centered on actionable, real-world feedback—whether polishing production-ready code, deconstructing complex UI states, or refining your personal portfolio.',
  expertise: [
    'Portfolio Critiques',
    'Figma Best Practices',
    'Internship Prep',
    'Design Thinking',
    'Frontend Architecture',
    'Clean Code Reviews',
  ],
  rating: 4.9,
  reviewCount: 42,
  languages: ['English'],
  location: 'San Francisco, CA (Remote)',
  timezone: 'America/New_York',
  trackIds: ['track-frontend'],
  nextAvailableLabel: 'Tomorrow, 2:00 PM',
};

// Exact 6 directory cards matching Screen 2 ("5 mentors available" + 1 "No available slots")
export const PREVIEW_DIRECTORY_MENTORS: MentorSummaryDto[] = [
  {
    userId: 'elena-vance',
    fullName: 'Elena Vance',
    avatarUrl: null,
    title: 'Senior Frontend Engineer',
    company: 'Spacetech',
    bio: 'Specializes in large-scale React architecture, performance profiling, and state machines with 8+ years building production web apps.',
    expertise: [
      'Portfolio Critiques',
      'Figma Best Practices',
      'Internship Prep',
      'Design Thinking',
      'Frontend Architecture',
      'Clean Code Reviews',
    ],
    rating: 4.9,
    reviewCount: 42,
    languages: ['English'],
    location: 'San Francisco, CA (Remote)',
    timezone: 'America/New_York',
    trackIds: ['track-frontend'],
    nextAvailableLabel: 'Tomorrow, 2:00 PM',
  },
  {
    userId: 'tariq-ramos',
    fullName: 'Tariq Ramos',
    avatarUrl: null,
    title: 'Design Systems Architect',
    company: 'Nova Labs',
    bio: 'Focuses on design tokens, micro-interactions, and accessible component architectures across multi-brand web applications.',
    expertise: ['Design Systems', 'Accessibility', 'Figma Tokens', 'React', 'CSS Architecture', 'UI Craft'],
    rating: 4.9,
    reviewCount: 31,
    languages: ['English'],
    location: 'London, UK (Remote)',
    timezone: 'Europe/London',
    trackIds: ['track-frontend'],
    nextAvailableLabel: 'Wednesday, Oct 25 · 4:30 PM',
  },
  {
    userId: 'aaliyah-archer',
    fullName: 'Aaliyah Archer',
    avatarUrl: null,
    title: 'Frontend Developer',
    company: 'Spacetech',
    bio: 'Passionate about modern CSS, animations, and frontend developer tooling. Mentoring early-career engineers ready for production.',
    expertise: ['Modern CSS', 'Animations', 'TypeScript', 'Tooling', 'Code Reviews', 'Portfolio'],
    rating: 4.8,
    reviewCount: 27,
    languages: ['English'],
    location: 'Cairo, EG (Remote)',
    timezone: 'Africa/Cairo',
    trackIds: ['track-frontend'],
    nextAvailableLabel: 'Friday, Nov 15 · 6:30 PM',
  },
  {
    userId: 'zackary-huang',
    fullName: 'Zackary Huang',
    avatarUrl: null,
    title: 'Senior Frontend & Cloud Engineer',
    company: 'CloudScale',
    bio: 'Full-stack frontend specialist building reactive user interfaces, TypeScript systems, and real-time dashboard data pipelines.',
    expertise: ['TypeScript', 'State Machines', 'Performance', 'React', 'Cloud UI', 'Debugging'],
    rating: 4.9,
    reviewCount: 36,
    languages: ['English'],
    location: 'Toronto, CA (Remote)',
    timezone: 'America/Toronto',
    trackIds: ['track-frontend'],
    nextAvailableLabel: 'Thursday, 11:30 AM',
  },
  {
    userId: 'nora-lindqvist',
    fullName: 'Nora Lindqvist',
    avatarUrl: null,
    title: 'Staff UI Engineer',
    company: 'NextWave',
    bio: 'Guides interns through responsive layout fundamentals, Vite/Webpack optimization, and writing clean, maintainable code.',
    expertise: ['Responsive UI', 'Vite Optimization', 'Clean Code', 'Testing', 'Design Review', 'Career Prep'],
    rating: 4.8,
    reviewCount: 19,
    languages: ['English'],
    location: 'Stockholm, SE (Remote)',
    timezone: 'Europe/Stockholm',
    trackIds: ['track-frontend'],
    nextAvailableLabel: 'Monday, Oct 30 · 3:00 PM',
  },
  {
    userId: 'siddharth-kapoor',
    fullName: 'Siddharth Kapoor',
    avatarUrl: null,
    title: 'Lead React Engineer',
    company: 'FinTech Labs',
    bio: 'Currently focused on client architecture reviews and mentoring senior capstones. Bookings reopening next cycle.',
    expertise: ['React Architecture', 'FinTech Security', 'Code Reviews'],
    rating: 5.0,
    reviewCount: 48,
    languages: ['English'],
    location: 'Bengaluru, IN (Remote)',
    timezone: 'Asia/Kolkata',
    trackIds: ['track-frontend'],
    nextAvailableLabel: null,
  },
];

// Full lookup set so /mentorship/mentors/:id works for Alex Vance and all 6 Explore Mentors cards
export const PREVIEW_MENTORS: MentorSummaryDto[] = [
  ...PREVIEW_DIRECTORY_MENTORS,
  PREVIEW_PRIMARY_MENTOR,
];

// Dashboard-highlighted cards matching Screen 1 ("Mentors You Can Book")
export const PREVIEW_DASHBOARD_MENTOR_SUMMARIES: ReadonlyArray<{
  mentorId: string;
  displayName: string;
  displayRole: string;
  nextSlotLabel: string;
  duration: string;
}> = [
  {
    mentorId: 'alex-vance',
    displayName: 'Ahmed Adel',
    displayRole: 'Frontend Developer at Spacetech',
    nextSlotLabel: 'Tomorrow, 2:00 PM',
    duration: '45 min',
  },
  {
    mentorId: 'zackary-huang',
    displayName: 'Zayd Al-Hassan',
    displayRole: 'Senior Frontend & Cloud Engineer',
    nextSlotLabel: 'Thursday, 11:30 AM',
    duration: '45 min',
  },
];

export function createPreviewSlotsByMentor(): Record<string, MentorSlotDto[]> {
  const t1 = slotIso(1, 14, 0);
  const t2 = slotIso(2, 11, 30);
  const t3 = slotIso(3, 15, 0);

  return {
    'alex-vance': OCT_2026_SLOTS.map((s) => ({ ...s })),
    'elena-vance': OCT_2026_SLOTS.map((s) => ({ ...s, id: `elena-${s.id}` })),
    'tariq-ramos': [
      { id: 'slot-tariq-1', startsAt: '2026-10-25T16:30:00', endsAt: '2026-10-25T17:15:00', isBlocked: false },
      { id: 'slot-tariq-2', startsAt: t2.startsAt, endsAt: t2.endsAt, isBlocked: false },
    ],
    'aaliyah-archer': [
      { id: 'slot-aaliyah-1', startsAt: '2026-11-15T18:30:00', endsAt: '2026-11-15T19:15:00', isBlocked: false },
    ],
    'zackary-huang': [
      { id: 'slot-zackary-1', startsAt: t2.startsAt, endsAt: t2.endsAt, isBlocked: false },
      { id: 'slot-zackary-2', startsAt: t1.startsAt, endsAt: t1.endsAt, isBlocked: false },
    ],
    'nora-lindqvist': [
      { id: 'slot-nora-1', startsAt: '2026-10-30T15:00:00', endsAt: '2026-10-30T15:45:00', isBlocked: false },
      { id: 'slot-nora-2', startsAt: t3.startsAt, endsAt: t3.endsAt, isBlocked: false },
    ],
    'siddharth-kapoor': [],
  };
}

// Initial bookings matching Screen 1 (2 used of 6 -> 4 remaining) + completed session for Screen 12
export function createInitialPreviewBookings(): MentorBookingDto[] {
  const soonStart = hoursFromNowIso(0.9);
  const soonEnd = new Date(new Date(soonStart).getTime() + 45 * 60_000).toISOString();

  const laterStart = hoursFromNowIso(72);
  const laterEnd = new Date(new Date(laterStart).getTime() + 45 * 60_000).toISOString();

  const completedStart = hoursFromNowIso(-48);
  const completedEnd = new Date(new Date(completedStart).getTime() + 45 * 60_000).toISOString();

  return [
    {
      id: 'session-tariq-1',
      mentorUserId: 'alex-vance',
      mentorName: 'Tariq Mansoor',
      mentorTitle: 'Senior Frontend Engineer',
      mentorCompany: 'Spacetech',
      mentorAvatarUrl: null,
      slotId: 'booked-tariq-1',
      startsAt: soonStart,
      endsAt: soonEnd,
      displayDate: 'Wednesday, Oct 25',
      displayTime: '4:30 PM – 5:15 PM',
      status: 'Booked',
      topic: 'React state management in large applications',
      meetingUrl: 'https://meet.google.com/hub-var',
      cancelledAt: null,
      feedbackSubmitted: false,
    },
    {
      id: 'session-elena-2',
      mentorUserId: 'tariq-ramos',
      mentorName: 'Elena Chen',
      mentorTitle: 'Staff Design Systems Architect',
      mentorCompany: 'Nova Labs',
      mentorAvatarUrl: null,
      slotId: 'booked-elena-2',
      startsAt: laterStart,
      endsAt: laterEnd,
      displayDate: 'Friday, Nov 15',
      displayTime: '6:30 PM – 7:15 PM',
      status: 'Booked',
      topic: 'Micro-Interactions, CSS Performance & Accessibility Review',
      meetingUrl: 'https://meet.google.com/hub-elena',
      cancelledAt: null,
      feedbackSubmitted: false,
    },
    {
      id: 'session-alex-completed',
      mentorUserId: 'alex-vance',
      mentorName: 'Alex Vance',
      mentorTitle: 'Senior Frontend Engineer & UI Architect',
      mentorCompany: 'Spacetech',
      mentorAvatarUrl: null,
      slotId: 'booked-alex-past',
      startsAt: completedStart,
      endsAt: completedEnd,
      displayDate: 'Wednesday, Oct 25, 2026',
      displayTime: '4:30 PM – 5:15 PM',
      status: 'Completed',
      topic: 'React state management in a large application',
      meetingUrl: 'https://meet.google.com/hub-vance-430',
      cancelledAt: null,
      feedbackSubmitted: false,
    },
  ];
}
