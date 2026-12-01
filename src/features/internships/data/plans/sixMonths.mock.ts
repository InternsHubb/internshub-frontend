import { ROUTES } from '@/app/routes';
import { buildPlan } from '@/features/internships/data/plans/planJourney';
import { MOCK_PEOPLE, MOCK_PROJECT, mockSquad } from '@/features/internships/data/plans/mockSquad';

// 6-month plan (Figma "internship 6 and 12 months", 66:35097): starts at "interview in review"
// with no courses step; waiting screen shows "Your Package Timeline" (66:36352).
export const SIX_MONTHS_PLAN = buildPlan(
  {
    plan: '6m',
    slug: '6-months',
    basePath: ROUTES.dashboardInternship6Months,
    months: 6,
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
