import { useSearchParams } from 'react-router-dom';

import { CoursesStageView } from '@/features/internships/components/CoursesStageView';
import { FindingSquadView } from '@/features/internships/components/FindingSquadView';
import { InterviewReviewView } from '@/features/internships/components/InterviewReviewView';
import { JourneyStepper } from '@/features/internships/components/JourneyStepper';
import { MAIN_CARD } from '@/features/internships/components/primitives';
import { ProfileCard } from '@/features/internships/components/ProfileCard';
import { SquadReadyView } from '@/features/internships/components/SquadReadyView';
import { resolveStateId, type PlanConfig } from '@/features/internships/data/plans/planJourney';
import { cn } from '@/shared/utils/cn';

// One plan's Internship page: the journey frame inside Figma's main panel (66:35237), with the
// Profile panel beside it on the courses and interview frames (66:35325). The frame comes from
// the URL (?state=<frame id>, or ?step=<stepper step>) and defaults to the plan's first frame.
// Each plan has its own page (pages/*MonthsInternshipPage) that renders this with its config.
export function InternshipJourney({ plan }: { plan: PlanConfig }) {
  const [searchParams] = useSearchParams();
  const stateId = resolveStateId(plan, searchParams);
  const state = plan.states[stateId] ?? plan.states[plan.defaultStateId];
  if (!state) return null;
  const hasProfile = state.kind === 'courses' || state.kind === 'interviewReview';

  return (
    <div className={cn('grid min-w-0 items-start gap-6', hasProfile && 'xl:grid-cols-[minmax(0,1fr)_340px]')}>
      <div className={cn(MAIN_CARD, 'flex min-w-0 flex-col gap-6 self-stretch p-4 sm:p-7')}>
        {state.stepper && <JourneyStepper stepper={state.stepper} />}
        {/* Keyed on the frame so a new step fades in and its local state resets. */}
        <div key={stateId} className="db-page-enter flex min-w-0 flex-1 flex-col gap-6">
          {state.kind === 'courses' && <CoursesStageView state={state} />}
          {state.kind === 'interviewReview' && <InterviewReviewView />}
          {state.kind === 'waiting' && <FindingSquadView state={state} internship={plan.mock} />}
          {state.kind === 'squad' && <SquadReadyView state={state} squad={plan.mock.squad} people={plan.mock.people} />}
        </div>
      </div>
      {hasProfile && <ProfileCard plan={plan} state={state} />}
    </div>
  );
}

export default InternshipJourney;
