// Internship journey frames and shared screen types. Each plan (data/plans) picks the frames it
// shows and fills in its own package details; squad, sprint and task data come from its mock.

import avatarBandana from '@/features/internships/assets/journey/avatars/avatar-bandana.svg';
import avatarBeanie from '@/features/internships/assets/journey/avatars/avatar-beanie.svg';
import avatarCurly from '@/features/internships/assets/journey/avatars/avatar-curly.svg';
import avatarGirl from '@/features/internships/assets/journey/avatars/avatar-girl.svg';

export type TrackTone = 'uiux' | 'frontend' | 'backend' | 'ai' | 'other';

export type SquadMember = {
  id: string;
  name: string;
  track: string;
  trackTone: TrackTone;
  avatar: string;
  github: string;
  email: string;
};

// Journey stepper (Figma "Header" in the "3 months" frames). Only the 12-month plan starts with
// its required courses, so its stepper adds a "Courses" step in front.
export const JOURNEY_STEPS = ['technicalInterview', 'waitingForSquad', 'squadReady', 'project'] as const;
export const COURSES_JOURNEY_STEPS = ['courses', ...JOURNEY_STEPS] as const;
export type JourneyStep = (typeof COURSES_JOURNEY_STEPS)[number];
export type StepperState = {
  firstNumber: number;
  currentIndex: number;
  withCourses?: boolean;
  // The current step is finished but the next one hasn't started ("pre start" 66:38305).
  isCurrentDone?: boolean;
};

// Required-courses progress of the 12-month plan (Profile card, courses frames).
export type RequiredCoursesStatus = 'locked' | 'lockedInterview' | 'lockedReview' | 'unlocked';
export type RequiredCoursesProgress = { percent: number; status: RequiredCoursesStatus };

// `missing`: the learner tried to join a squad without a username ("missed user name").
export type GithubStatus = 'add' | 'missing' | 'invalid' | 'saved';
export type SquadNotice = 'pressReady' | 'youAreReady' | 'allSet';

type JourneyExtras = { requiredCourses?: RequiredCoursesProgress };

// Course stage of the 12-month plan: "internship plan 6 or 12 incase uncompleted courses"
// (66:35138) and "completed courses" (66:35417).
export type CoursesState = JourneyExtras & { kind: 'courses'; status: 'inProgress' | 'completed'; stepper?: StepperState };

export type InterviewReviewState = JourneyExtras & { kind: 'interviewReview'; stepper: StepperState };

export type WaitingState = JourneyExtras & {
  kind: 'waiting';
  stepper: StepperState;
  // Set per plan by data/plans/planJourney.ts.
  packageMonths: 3 | 6 | 12;
  packageCard: 'timeline' | 'active';
  // More than 7 days shows "Over 7 Days of waiting" and the delay note.
  waitingDays: number;
  github: GithubStatus;
  githubUsername: string;
};

export type SquadState = JourneyExtras & {
  kind: 'squad';
  stepper: StepperState;
  notice: SquadNotice;
  hasPressedReady: boolean;
  seatsFilled: number;
  membersReady: number;
};

export type ProjectState = JourneyExtras & { kind: 'project'; stepper: StepperState };

export type InternshipState = CoursesState | InterviewReviewState | WaitingState | SquadState | ProjectState;

const waiting = (waitingDays: number, github: GithubStatus, githubUsername: string): WaitingState => ({
  kind: 'waiting',
  stepper: { firstNumber: 1, currentIndex: 1 },
  packageMonths: 3,
  packageCard: 'timeline',
  waitingDays,
  github,
  githubUsername,
});

const squad = (notice: SquadNotice, seatsFilled: number, membersReady: number): SquadState => ({
  kind: 'squad',
  stepper: { firstNumber: 1, currentIndex: 2, isCurrentDone: notice === 'allSet' },
  notice,
  hasPressedReady: notice !== 'pressReady',
  seatsFilled,
  membersReady,
});

// One entry per Figma frame. Stepper indexes count from "Technical Interview"; plans with
// courses shift them by one. Node ids: "internship 6 and 12 months" / "3 months".
export const INTERNSHIP_STATES = {
  // 66:35138 (12 months only)
  'courses-in-progress': { kind: 'courses', status: 'inProgress' },
  // 66:35417 (12 months only)
  'courses-completed': { kind: 'courses', status: 'completed', stepper: { firstNumber: 1, currentIndex: 0 } },
  // "interview in review" 66:35761 / 66:46462
  'interview-review': { kind: 'interviewReview', stepper: { firstNumber: 1, currentIndex: 0 } },
  // "waiting for squad" 66:36352 / 66:47047
  waiting: waiting(3, 'add', ''),
  // "missed user name" 66:40862 / 66:47543
  'github-missing': waiting(3, 'missing', ''),
  // "wrong user name" 66:40607 / 66:47293
  'github-invalid': waiting(3, 'invalid', 's.kassem'),
  // "waiting for squad 12 month" 66:41123 (also 66:47799): over 7 days, username saved
  'github-saved': waiting(8, 'saved', 's.kassem'),
  // "pre start" 66:36603 / 66:48047
  'squad-ready-check': squad('pressReady', 3, 2),
  // "pre start" 66:37454 / 66:48893
  'squad-you-ready': squad('youAreReady', 3, 3),
  // "pre start" 66:38305 / 66:49739
  'squad-all-ready': squad('allSet', 4, 4),
} satisfies Record<string, InternshipState>;

export type InternshipStateId = keyof typeof INTERNSHIP_STATES;

// Illustrated navy avatars (66:36483): the API has no member photos.
export const AVATARS = { bandana: avatarBandana, beanie: avatarBeanie, curly: avatarCurly, girl: avatarGirl };
export const WAITING_AVATARS: ReadonlyArray<string> = [avatarCurly, avatarGirl, avatarBandana, avatarBeanie];

// Seats shown on the squad screen; a squad with more members shows them all.
export const SQUAD_SEATS = 4;

export const EMPTY_SEAT_AVATAR = avatarBandana;

