import { lazy, type ComponentType } from 'react';
import type { RouteObject } from 'react-router-dom';
import type { StudentRouteHandle } from '@/shared/layouts';
import { InternshipPageBackground } from '@/features/internships/components/InternshipPageBackground';
import { InternshipSidebarFooter } from '@/features/internships/components/InternshipSidebarFooter';
import { LegacyInternshipRedirect } from '@/features/internships/components/LegacyInternshipRedirect';
import type { PlanSlug } from '@/features/internships/data/plans/planJourney';

const DashboardHomePage = lazy(() => import('@/features/internships/pages/DashboardHomePage'));
const ThreeMonthsInternshipPage = lazy(() => import('@/features/internships/pages/ThreeMonthsInternshipPage'));
const SixMonthsInternshipPage = lazy(() => import('@/features/internships/pages/SixMonthsInternshipPage'));
const TwelveMonthsInternshipPage = lazy(() => import('@/features/internships/pages/TwelveMonthsInternshipPage'));
const ProjectPage = lazy(() => import('@/features/internships/pages/ProjectPage'));
const ProjectDetailsPage = lazy(() => import('@/features/internships/pages/ProjectDetailsPage'));
const ProjectReviewPage = lazy(() => import('@/features/internships/pages/ProjectReviewPage'));
const ProjectDonePage = lazy(() => import('@/features/internships/pages/ProjectDonePage'));
const ProjectCompletedPage = lazy(() => import('@/features/internships/pages/ProjectCompletedPage'));
const ProjectFinalReviewPage = lazy(() => import('@/features/internships/pages/ProjectFinalReviewPage'));
const ProjectResultsPage = lazy(() => import('@/features/internships/pages/ProjectResultsPage'));

const handle = { sidebarFooter: InternshipSidebarFooter, pageBackground: InternshipPageBackground } satisfies StudentRouteHandle;

// Project frames are identical in every plan's Figma section; each plan mounts them under its
// own route, and the pages read the plan from the URL (useInternshipPlan).
const PROJECT_PAGES: ReadonlyArray<[string, ComponentType]> = [
  ['project', ProjectPage],
  ['project/details', ProjectDetailsPage],
  ['project/review', ProjectReviewPage],
  ['project/done', ProjectDonePage],
  ['project/completed', ProjectCompletedPage],
  ['project/final-review', ProjectFinalReviewPage],
  ['project/results', ProjectResultsPage],
];

function planRoutes(slug: PlanSlug, JourneyPage: ComponentType): RouteObject[] {
  return [
    { path: `internship/${slug}`, element: <JourneyPage />, handle },
    ...PROJECT_PAGES.map(([subPath, Page]) => ({ path: `internship/${slug}/${subPath}`, element: <Page />, handle })),
  ];
}

export const internshipDashboardChildren: RouteObject[] = [
  {
    index: true,
    element: <DashboardHomePage />,
  },
  ...planRoutes('3-months', ThreeMonthsInternshipPage),
  ...planRoutes('6-months', SixMonthsInternshipPage),
  ...planRoutes('12-months', TwelveMonthsInternshipPage),
  // Old single-journey URLs (?plan= / ?step=) redirect to the matching plan route.
  { path: 'internship', element: <LegacyInternshipRedirect /> },
  { path: 'internship/project/*', element: <LegacyInternshipRedirect /> },
];
