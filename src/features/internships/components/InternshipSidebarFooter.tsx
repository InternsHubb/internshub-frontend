import { useLocation, useSearchParams } from 'react-router-dom';

import { RequiredCoursesCard } from '@/features/internships/components/RequiredCoursesCard';
import { resolveStateId } from '@/features/internships/data/plans/planJourney';
import { useInternshipPlan } from '@/features/internships/hooks/useInternshipPlan';

// Sidebar footer of the internship and project pages: the "Required Courses Progress" card of
// the 12-month plan, following its journey frame; the 3- and 6-month plans have none.
export function InternshipSidebarFooter() {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const { plan, paths } = useInternshipPlan();
  if (!plan.withCourses) return null;
  const progress = pathname === paths.journey ? plan.states[resolveStateId(plan, searchParams)]?.requiredCourses : undefined;
  return <RequiredCoursesCard progress={progress ?? { percent: 100, status: 'unlocked' }} />;
}

export default InternshipSidebarFooter;
