import { Navigate, useLocation } from 'react-router-dom';

import { ROUTES } from '@/app/routes';
import { PLANS } from '@/features/internships/hooks/useInternshipPlan';
import type { InternshipPlan } from '@/features/internships/types/internships.types';

const isPlan = (value: string | null): value is InternshipPlan => value === '3m' || value === '6m' || value === '12m';

// /dashboard/internship[/project/...]?plan=6m&step=… → /dashboard/internship/6-months[/project/...]?step=…
// No (or an unknown) ?plan= opens the 3-month plan.
export function LegacyInternshipRedirect() {
  const { pathname, search, hash } = useLocation();
  const params = new URLSearchParams(search);
  const requested = params.get('plan');
  const plan = PLANS[isPlan(requested) ? requested : '3m'];
  params.delete('plan');
  const subPath = pathname.slice(ROUTES.dashboardInternship.length).replace(/\/$/, '');
  const query = params.toString();
  return <Navigate replace to={`${plan.basePath}${subPath}${query ? `?${query}` : ''}${hash}`} />;
}

export default LegacyInternshipRedirect;
