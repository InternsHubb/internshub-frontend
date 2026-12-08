import {
  INTERNSHIP_STATES,
  type InternshipState,
  type InternshipStateId,
  type JourneyStep,
  type SquadMember,
} from '@/features/internships/data/internshipDashboard';
import type { InternshipPlan, InterviewLevel, SquadDetailsDto } from '@/features/internships/types/internships.types';
import { requiredCoursesFor } from '@/features/internships/utils/internship';

// Builds one internship plan's journey from the shared Figma frames. Plans differ only in their
// package length, whether they start with courses (12 months) and the waiting screen's package
// card ("Your Package Timeline" vs "Your Package Is Active").

export type PlanSlug = '3-months' | '6-months' | '12-months';

export type PlanSettings = {
  plan: InternshipPlan;
  slug: PlanSlug;
  basePath: string;
  months: 3 | 6 | 12;
  withCourses: boolean;
  packageCard: 'timeline' | 'active';
};

// Local mock data while the backend is disconnected.
export type PlanMock = {
  trackName: string;
  level: InterviewLevel;
  waitingSince: string;
  squad: SquadDetailsDto;
  // The API has no project details yet; the Figma "Your project" card shows these.
  project: { name: string; description: string; sprints: number; sprintWeeks: number };
  // Details the API doesn't have yet: the learner's Profile card (66:35325), each member's
  // avatar, track and GitHub (66:36769, keyed by userId) and the Senior's photo (66:36862).
  people: {
    profile: { name: string; initials: string; role: string; track: string; company: string };
    members: Record<string, Pick<SquadMember, 'avatar' | 'track' | 'trackTone' | 'github'>>;
    seniorPhoto: string;
  };
};

export type PlanConfig = PlanSettings & {
  mock: PlanMock;
  stateIds: ReadonlyArray<InternshipStateId>;
  states: Partial<Record<InternshipStateId, InternshipState>>;
  defaultStateId: InternshipStateId;
};

const COURSE_STATE_IDS: ReadonlyArray<InternshipStateId> = ['courses-in-progress', 'courses-completed'];

function planState(settings: PlanSettings, id: InternshipStateId): InternshipState {
  const base: InternshipState = INTERNSHIP_STATES[id];
  const stepper = base.stepper && {
    ...base.stepper,
    currentIndex: base.stepper.currentIndex + Number(settings.withCourses),
    withCourses: settings.withCourses,
  };
  const requiredCourses = settings.withCourses
    ? requiredCoursesFor(id, id === 'courses-in-progress' ? 65 : 100)
    : undefined;
  if (base.kind === 'waiting') {
    return { ...base, stepper: stepper ?? base.stepper, requiredCourses, packageMonths: settings.months, packageCard: settings.packageCard };
  }
  return { ...base, ...(stepper && { stepper }), requiredCourses } as InternshipState;
}

export function buildPlan(settings: PlanSettings, mock: PlanMock): PlanConfig {
  const stateIds = (Object.keys(INTERNSHIP_STATES) as InternshipStateId[])
    .filter((id) => settings.withCourses || !COURSE_STATE_IDS.includes(id));
  return {
    ...settings,
    mock,
    stateIds,
    states: Object.fromEntries(stateIds.map((id) => [id, planState(settings, id)])),
    defaultStateId: stateIds[0],
  };
}

// Frame opened by a stepper step (also the legacy ?step= links). `project` has its own page.
export const STEP_STATE: Record<Exclude<JourneyStep, 'project'>, InternshipStateId> = {
  courses: 'courses-in-progress',
  technicalInterview: 'interview-review',
  waitingForSquad: 'waiting',
  squadReady: 'squad-ready-check',
};

// Frame for the current URL: ?state=<id> (each Figma frame), else ?step=<step>, else the first.
export function resolveStateId(plan: PlanConfig, params: URLSearchParams): InternshipStateId {
  const isPlanState = (id: string | null): id is InternshipStateId => id !== null && id in plan.states;
  const state = params.get('state');
  if (isPlanState(state)) return state;
  const step = params.get('step');
  const fromStep = step && step in STEP_STATE ? STEP_STATE[step as keyof typeof STEP_STATE] : null;
  return isPlanState(fromStep) ? fromStep : plan.defaultStateId;
}
