import { ROUTES } from '@/app/routes';
import { buildPlan } from '@/features/internships/data/plans/planJourney';
import { MOCK_PEOPLE, MOCK_PROJECT, mockSquad } from '@/features/internships/data/plans/mockSquad';

// 3-month plan (Figma section "3 months", 66:46461): no courses step, "Your Package Timeline".
export const THREE_MONTHS_PLAN = buildPlan(
  {
    plan: '3m',
    slug: '3-months',
    basePath: ROUTES.dashboardInternship3Months,
    months: 3,
    withCourses: false,
    packageCard: 'timeline',
  },
  {
    trackName: 'UI/UX',
    level: 'Mid',
    waitingSince: '2026-10-20T09:00:00.000Z',
    squad: mockSquad(),
    project: MOCK_PROJECT,
    people: MOCK_PEOPLE,
  },
);
