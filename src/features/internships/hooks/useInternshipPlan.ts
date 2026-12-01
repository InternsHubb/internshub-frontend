import { useLocation } from 'react-router-dom';

import type { PlanConfig } from '@/features/internships/data/plans/planJourney';
import { SIX_MONTHS_PLAN } from '@/features/internships/data/plans/sixMonths.mock';
import { THREE_MONTHS_PLAN } from '@/features/internships/data/plans/threeMonths.mock';
import { TWELVE_MONTHS_PLAN } from '@/features/internships/data/plans/twelveMonths.mock';
import type { InternshipPlan } from '@/features/internships/types/internships.types';

export const PLANS: Record<InternshipPlan, PlanConfig> = {
  '3m': THREE_MONTHS_PLAN,
  '6m': SIX_MONTHS_PLAN,
  '12m': TWELVE_MONTHS_PLAN,
};

export type PlanPaths = ReturnType<typeof internshipPlanPaths>;

export function internshipPlanPaths(basePath: string) {
  const project = `${basePath}/project`;
  return {
    journey: basePath,
    project,
    details: `${project}/details`,
    review: `${project}/review`,
    done: `${project}/done`,
    completed: `${project}/completed`,
    finalReview: `${project}/final-review`,
    results: `${project}/results`,
  };
}

export function planForPath(pathname: string): PlanConfig | null {
  return Object.values(PLANS).find((plan) => pathname === plan.basePath || pathname.startsWith(`${plan.basePath}/`)) ?? null;
}

// The plan whose route is open. Read from the URL so it also works in the sidebar footer slot,
// which renders outside the page's element tree. Falls back to 3 months.
export function useInternshipPlan(): { plan: PlanConfig; paths: PlanPaths; data: PlanConfig['mock'] } {
  const { pathname } = useLocation();
  const plan = planForPath(pathname) ?? THREE_MONTHS_PLAN;
  return { plan, paths: internshipPlanPaths(plan.basePath), data: plan.mock };
}
