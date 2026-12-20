import { PACKAGES } from '@/shared/constants/packages';
import type {
  OnboardingTrackId,
  ScholarshipCurriculum,
  ScholarshipPackage,
  TrackOption,
} from '@/features/onboarding/types/onboarding.types';

/**
 * DEVELOPMENT PREVIEW CATALOG — Onboarding Scholarship Packages, Tracks & Curricula.
 *
 * CRITICAL BUSINESS RULES:
 * - 3-Month Package: NO courses included (`includesCourses: false`, no `curriculumId`).
 * - 6-Month Package: Dedicated 6-month curriculum (`curriculum-6m`), separate from 12-month.
 * - 12-Month Package: Dedicated 12-month curriculum (`curriculum-12m`), distinct from 6-month.
 */

export const ONBOARDING_TRACK_OPTIONS: ReadonlyArray<TrackOption> = [
  {
    id: 'frontend',
    code: 'FRONTEND',
    stackLabel: 'React',
    nameKey: 'onboarding.plans.tracks.frontend.name',
    descriptionKey: 'onboarding.plans.tracks.frontend.desc',
  },
  {
    id: 'uiux',
    code: 'UI_UX',
    stackLabel: 'Figma',
    nameKey: 'onboarding.plans.tracks.uiux.name',
    descriptionKey: 'onboarding.plans.tracks.uiux.desc',
  },
  {
    id: 'backend',
    code: 'BACKEND',
    stackLabel: 'ASP.NET / Node.js',
    nameKey: 'onboarding.plans.tracks.backend.name',
    descriptionKey: 'onboarding.plans.tracks.backend.desc',
  },
  {
    id: 'mobile',
    code: 'MOBILE',
    stackLabel: 'Flutter',
    nameKey: 'onboarding.plans.tracks.mobile.name',
    descriptionKey: 'onboarding.plans.tracks.mobile.desc',
  },
  {
    id: 'data',
    code: 'DATA_ENGINEERING',
    stackLabel: 'Python / SQL',
    nameKey: 'onboarding.plans.tracks.data.name',
    descriptionKey: 'onboarding.plans.tracks.data.desc',
  },
];

// Package ordering matches Screen 06 visual order: 3 Months (left), 12 Months (center hero), 6 Months (right).
export const SCHOLARSHIP_PACKAGES: ReadonlyArray<ScholarshipPackage> = [
  {
    id: '3m',
    durationMonths: 3,
    pricePerMonthEgp: PACKAGES['3m'].priceEgp,
    installmentMonths: 3,
    includesCourses: false,
    maxTracks: 1,
    mentorshipSessions: 3,
    titleKey: 'onboarding.plans.packages.threeMonths.title',
    subtitleKey: 'onboarding.plans.packages.threeMonths.subtitle',
    featureKeys: [
      'onboarding.plans.packages.threeMonths.f1',
      'onboarding.plans.packages.threeMonths.f2',
      'onboarding.plans.packages.threeMonths.f3',
      'onboarding.plans.packages.threeMonths.f4',
    ],
  },
  {
    id: '12m',
    durationMonths: 12,
    pricePerMonthEgp: 9499,
    installmentMonths: 3,
    includesCourses: true,
    curriculumId: 'curriculum-12m',
    maxTracks: 3,
    mentorshipSessions: 12,
    titleKey: 'onboarding.plans.packages.twelveMonths.title',
    subtitleKey: 'onboarding.plans.packages.twelveMonths.subtitle',
    featureKeys: [
      'onboarding.plans.packages.twelveMonths.f1',
      'onboarding.plans.packages.twelveMonths.f2',
      'onboarding.plans.packages.twelveMonths.f3',
      'onboarding.plans.packages.twelveMonths.f4',
    ],
  },
  {
    id: '6m',
    durationMonths: 6,
    pricePerMonthEgp: PACKAGES['6m'].priceEgp,
    installmentMonths: 3,
    includesCourses: true,
    curriculumId: 'curriculum-6m',
    maxTracks: 3,
    mentorshipSessions: 6,
    isPopular: true,
    badgeKey: 'onboarding.plans.mostPopular',
    titleKey: 'onboarding.plans.packages.sixMonths.title',
    subtitleKey: 'onboarding.plans.packages.sixMonths.subtitle',
    featureKeys: [
      'onboarding.plans.packages.sixMonths.f1',
      'onboarding.plans.packages.sixMonths.f2',
      'onboarding.plans.packages.sixMonths.f3',
      'onboarding.plans.packages.sixMonths.f4',
    ],
  },
];

// Dedicated 6-Month Package Curriculum (Applied Intensive + Sprint Readiness)
export const SIX_MONTH_CURRICULUM: ScholarshipCurriculum = {
  id: 'curriculum-6m',
  durationMonths: 6,
  coursesByTrack: {
    frontend: [
      { id: '6m-fe-1', titleKey: 'onboarding.curriculum.6m.fe1', defaultTitle: 'Modern React & Component Architecture', hoursLabel: '18h · Preview', statusKey: 'notStarted' },
      { id: '6m-fe-2', titleKey: 'onboarding.curriculum.6m.fe2', defaultTitle: 'TypeScript State & API Integration', hoursLabel: '16h · Preview', statusKey: 'notStarted' },
      { id: '6m-fe-3', titleKey: 'onboarding.curriculum.6m.fe3', defaultTitle: 'Accessibility & Performance Auditing', hoursLabel: '14h · Preview', statusKey: 'notStarted' },
    ],
    uiux: [
      { id: '6m-ux-1', titleKey: 'onboarding.curriculum.6m.ux1', defaultTitle: 'Advanced Design Systems in Figma', hoursLabel: '22h · Preview', statusKey: 'notStarted' },
      { id: '6m-ux-2', titleKey: 'onboarding.curriculum.6m.ux2', defaultTitle: 'Interactive Prototyping & Handoff', hoursLabel: '16h · Preview', statusKey: 'notStarted' },
      { id: '6m-ux-3', titleKey: 'onboarding.curriculum.6m.ux3', defaultTitle: 'Usability Testing & Product Metrics', hoursLabel: '12h · Preview', statusKey: 'notStarted' },
    ],
    backend: [
      { id: '6m-be-1', titleKey: 'onboarding.curriculum.6m.be1', defaultTitle: 'RESTful Service Architecture', hoursLabel: '20h · Preview', statusKey: 'notStarted' },
      { id: '6m-be-2', titleKey: 'onboarding.curriculum.6m.be2', defaultTitle: 'Relational Data Modeling & Queries', hoursLabel: '18h · Preview', statusKey: 'notStarted' },
      { id: '6m-be-3', titleKey: 'onboarding.curriculum.6m.be3', defaultTitle: 'Authentication, Caching & Testing', hoursLabel: '15h · Preview', statusKey: 'notStarted' },
    ],
    mobile: [
      { id: '6m-mb-1', titleKey: 'onboarding.curriculum.6m.mb1', defaultTitle: 'Cross-Platform UI with Flutter', hoursLabel: '19h · Preview', statusKey: 'notStarted' },
      { id: '6m-mb-2', titleKey: 'onboarding.curriculum.6m.mb2', defaultTitle: 'Offline Sync & Local Persistence', hoursLabel: '15h · Preview', statusKey: 'notStarted' },
      { id: '6m-mb-3', titleKey: 'onboarding.curriculum.6m.mb3', defaultTitle: 'App Release & Diagnostics', hoursLabel: '12h · Preview', statusKey: 'notStarted' },
    ],
    data: [
      { id: '6m-da-1', titleKey: 'onboarding.curriculum.6m.da1', defaultTitle: 'Applied SQL & Exploratory Analytics', hoursLabel: '20h · Preview', statusKey: 'notStarted' },
      { id: '6m-da-2', titleKey: 'onboarding.curriculum.6m.da2', defaultTitle: 'Python Data Pipelines with Pandas', hoursLabel: '18h · Preview', statusKey: 'notStarted' },
      { id: '6m-da-3', titleKey: 'onboarding.curriculum.6m.da3', defaultTitle: 'Executive BI Dashboards', hoursLabel: '14h · Preview', statusKey: 'notStarted' },
    ],
  },
};

// Dedicated 12-Month Package Curriculum (Foundations + Extended Multi-Stage Bootcamp)
export const TWELVE_MONTH_CURRICULUM: ScholarshipCurriculum = {
  id: 'curriculum-12m',
  durationMonths: 12,
  coursesByTrack: {
    frontend: [
      { id: '12m-fe-1', titleKey: 'onboarding.curriculum.12m.fe1', defaultTitle: 'Web Standards, Semantic HTML & CSS Systems', hoursLabel: '24h · Preview', statusKey: 'notStarted' },
      { id: '12m-fe-2', titleKey: 'onboarding.curriculum.12m.fe2', defaultTitle: 'JavaScript Deep Internals & Async Patterns', hoursLabel: '28h · Preview', statusKey: 'notStarted' },
      { id: '12m-fe-3', titleKey: 'onboarding.curriculum.12m.fe3', defaultTitle: 'Production React, Routing & Form Architecture', hoursLabel: '30h · Preview', statusKey: 'notStarted' },
      { id: '12m-fe-4', titleKey: 'onboarding.curriculum.12m.fe4', defaultTitle: 'Testing, CI Workflows & Frontend Scalability', hoursLabel: '22h · Preview', statusKey: 'notStarted' },
    ],
    uiux: [
      { id: '12m-ux-1', titleKey: 'onboarding.curriculum.12m.ux1', defaultTitle: 'Foundations of Human-Centered Design', hoursLabel: '22h · Preview', statusKey: 'notStarted' },
      { id: '12m-ux-2', titleKey: 'onboarding.curriculum.12m.ux2', defaultTitle: 'User Research, Flows & Information Architecture', hoursLabel: '24h · Preview', statusKey: 'notStarted' },
      { id: '12m-ux-3', titleKey: 'onboarding.curriculum.12m.ux3', defaultTitle: 'Design Tokens, Figma Auto-Layout & Variants', hoursLabel: '28h · Preview', statusKey: 'notStarted' },
      { id: '12m-ux-4', titleKey: 'onboarding.curriculum.12m.ux4', defaultTitle: 'Portfolio Case Studies & Design Critiques', hoursLabel: '20h · Preview', statusKey: 'notStarted' },
    ],
    backend: [
      { id: '12m-be-1', titleKey: 'onboarding.curriculum.12m.be1', defaultTitle: 'Computer Science Foundations & OOP Design', hoursLabel: '26h · Preview', statusKey: 'notStarted' },
      { id: '12m-be-2', titleKey: 'onboarding.curriculum.12m.be2', defaultTitle: 'ASP.NET / Node.js API Engineering', hoursLabel: '30h · Preview', statusKey: 'notStarted' },
      { id: '12m-be-3', titleKey: 'onboarding.curriculum.12m.be3', defaultTitle: 'Distributed Storage, Queues & Security', hoursLabel: '26h · Preview', statusKey: 'notStarted' },
      { id: '12m-be-4', titleKey: 'onboarding.curriculum.12m.be4', defaultTitle: 'Containerized Deployment & Observability', hoursLabel: '20h · Preview', statusKey: 'notStarted' },
    ],
    mobile: [
      { id: '12m-mb-1', titleKey: 'onboarding.curriculum.12m.mb1', defaultTitle: 'Dart Language Mastery & Clean State', hoursLabel: '24h · Preview', statusKey: 'notStarted' },
      { id: '12m-mb-2', titleKey: 'onboarding.curriculum.12m.mb2', defaultTitle: 'Adaptive Mobile Layouts & Animations', hoursLabel: '26h · Preview', statusKey: 'notStarted' },
      { id: '12m-mb-3', titleKey: 'onboarding.curriculum.12m.mb3', defaultTitle: 'Native Device Integrations & Networking', hoursLabel: '24h · Preview', statusKey: 'notStarted' },
      { id: '12m-mb-4', titleKey: 'onboarding.curriculum.12m.mb4', defaultTitle: 'Automated App Testing & Store Publishing', hoursLabel: '18h · Preview', statusKey: 'notStarted' },
    ],
    data: [
      { id: '12m-da-1', titleKey: 'onboarding.curriculum.12m.da1', defaultTitle: 'Python Programming & Data Structures', hoursLabel: '24h · Preview', statusKey: 'notStarted' },
      { id: '12m-da-2', titleKey: 'onboarding.curriculum.12m.da2', defaultTitle: 'Data Analysis & Statistical Foundations', hoursLabel: '26h · Preview', statusKey: 'notStarted' },
      { id: '12m-da-3', titleKey: 'onboarding.curriculum.12m.da3', defaultTitle: 'ETL Orchestration & Warehouse Modeling', hoursLabel: '28h · Preview', statusKey: 'notStarted' },
      { id: '12m-da-4', titleKey: 'onboarding.curriculum.12m.da4', defaultTitle: 'Applied Machine Learning & LLM Workflows', hoursLabel: '24h · Preview', statusKey: 'notStarted' },
    ],
  },
};

export function getPackageById(id: string): ScholarshipPackage {
  return SCHOLARSHIP_PACKAGES.find((pkg) => pkg.id === id) ?? SCHOLARSHIP_PACKAGES[1];
}

export function getCurriculumForPackage(
  packageId: string,
  trackId: OnboardingTrackId,
) {
  const pkg = getPackageById(packageId);
  if (!pkg.includesCourses || !pkg.curriculumId) {
    return [];
  }
  if (pkg.curriculumId === 'curriculum-6m') {
    return [...SIX_MONTH_CURRICULUM.coursesByTrack[trackId]];
  }
  if (pkg.curriculumId === 'curriculum-12m') {
    return [...TWELVE_MONTH_CURRICULUM.coursesByTrack[trackId]];
  }
  return [];
}
