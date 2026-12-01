import { useSearchParams } from 'react-router-dom';

import { CoursesStageView } from '@/features/internships/components/CoursesStageView';
import { FindingSquadView } from '@/features/internships/components/FindingSquadView';
import { InterviewReviewView } from '@/features/internships/components/InterviewReviewView';
import { JourneyStepper } from '@/features/internships/components/JourneyStepper';
import { SquadReadyView } from '@/features/internships/components/SquadReadyView';
import { resolveStateId, type PlanConfig } from '@/features/internships/data/plans/planJourney';

// One plan's Internship page: the journey stepper and the current journey frame. The frame
// comes from the URL (?state=<frame id>, or ?step=<stepper step>) and defaults to the plan's
// first frame. Each plan has its own page (pages/*MonthsInternshipPage) that renders this
// with its own config and mock data.
export function InternshipJourney({ plan }: { plan: PlanConfig }) {
  const [searchParams] = useSearchParams();
  const stateId = resolveStateId(plan, searchParams);
  const state = plan.states[stateId] ?? plan.states[plan.defaultStateId];
  if (!state) return null;

  return (
    <div className="flex min-w-0 flex-col gap-6">
      {state.stepper && <JourneyStepper stepper={state.stepper} />}
      {/* Keyed on the frame so a new step fades in and its local state resets. */}
      <div key={stateId} className="db-page-enter flex min-w-0 flex-col gap-6">
        {state.kind === 'courses' && <CoursesStageView state={state} percent={state.requiredCourses?.percent ?? 0} />}
        {state.kind === 'interviewReview' && <InterviewReviewView />}
        {state.kind === 'waiting' && <FindingSquadView state={state} internship={plan.mock} />}
        {state.kind === 'squad' && <SquadReadyView state={state} squad={plan.mock.squad} />}
      </div>
    </div>
  );
}

export default InternshipJourney;
