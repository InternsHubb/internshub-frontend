import { ROUTES } from '@/app/routes';
import { buildPlan } from '@/features/internships/data/plans/planJourney';
import { MOCK_PEOPLE, MOCK_PROJECT, mockSquad } from '@/features/internships/data/plans/mockSquad';

// 12-month plan (Figma "internship 6 and 12 months", 66:35097): starts with the required
// courses (66:35138, 66:35417); waiting screen shows "Your Package Is Active" (66:41123).
export const TWELVE_MONTHS_PLAN = buildPlan(
  {
    plan: '12m',
    slug: '12-months',
    basePath: ROUTES.dashboardInternship12Months,
    months: 12,
    withCourses: true,
    packageCard: 'active',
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
