import type { ComponentType } from 'react';
import {
  Activity,
  Award,
  Bell,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  FolderKanban,
  House,
  ListChecks,
  MessageCircle,
  MessageSquarePlus,
  MonitorCheck,
  Star,
  UserCheck,
  UserRound,
  Users,
  Zap,
  CalendarDays,
  ClipboardList,
} from 'lucide-react';

import { ROUTES } from '@/app/routes';

export type SidebarIcon =
  | string
  | ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;

// Items of the shared student workspace sidebar across internships, courses,
// mentorship, chat, and recruitment workflows.
export type SidebarSubItem = {
  id: string;
  labelKey: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  to?: string;
  disabled?: boolean;
  end?: boolean;
  activePrefixes?: ReadonlyArray<string>;
  badge?: string;
};

export type SidebarNavItem = {
  id: string;
  labelKey: string;
  icon: SidebarIcon;
  to?: string;
  end?: boolean;
  activePrefixes?: ReadonlyArray<string>;
  hideActiveHighlight?: boolean;
  badge?: string;
  children?: ReadonlyArray<SidebarSubItem>;
};

// Sub-items of the Internship dropdown group (journey stages)
export const INTERNSHIP_ITEMS: ReadonlyArray<SidebarSubItem> = [
  {
    id: 'internship-technical-interview',
    labelKey: 'dashboard.journey.technicalInterview',
    icon: ClipboardCheck,
    to: `${ROUTES.dashboardInternship}?step=technicalInterview`,
  },
  {
    id: 'internship-waiting-for-squad',
    labelKey: 'dashboard.journey.waitingForSquad',
    icon: Clock,
    to: `${ROUTES.dashboardInternship}?step=waitingForSquad`,
  },
  {
    id: 'internship-squad-ready',
    labelKey: 'dashboard.journey.squadReady',
    icon: CheckCircle2,
    to: `${ROUTES.dashboardInternship}?step=squadReady`,
  },
  {
    id: 'internship-project',
    labelKey: 'dashboard.journey.project',
    icon: FolderKanban,
    to: ROUTES.dashboardProject,
  },
];

// Student recruitment submenu items
export const RECRUITMENT_ITEMS: ReadonlyArray<SidebarSubItem> = [
  { id: 'recruitment-dashboard', labelKey: 'recruitment.nav.dashboard', icon: House, to: ROUTES.recruitment, end: true },
  { id: 'recruitment-eligibility', labelKey: 'recruitment.nav.eligibility', icon: Star, to: ROUTES.recruitmentEligibility },
  { id: 'recruitment-profile', labelKey: 'recruitment.nav.talentProfile', icon: UserRound, to: ROUTES.recruitmentProfile },
  {
    id: 'recruitment-opportunities',
    labelKey: 'recruitment.nav.opportunities',
    icon: BriefcaseBusiness,
    to: ROUTES.recruitmentOpportunities,
    badge: '4',
  },
  { id: 'recruitment-applications', labelKey: 'recruitment.nav.applications', icon: FileText, to: ROUTES.recruitmentApplications },
  { id: 'recruitment-interview', labelKey: 'recruitment.nav.interview', icon: CalendarDays, to: ROUTES.recruitmentInterview, badge: '1' },
  { id: 'recruitment-agreement', labelKey: 'recruitment.nav.agreement', icon: ClipboardList, to: ROUTES.recruitmentAgreements },
  {
    id: 'recruitment-notifications',
    labelKey: 'recruitment.nav.notifications',
    icon: Bell,
    to: ROUTES.recruitmentNotifications,
    badge: '2',
  },
];

// Mentorship expandable submenu matching the Mentorship Flow design:
// Dashboard, Mentors, Sessions, and Messages (with unread count pill).
export const MENTORSHIP_ITEMS: ReadonlyArray<SidebarSubItem> = [
  {
    id: 'mentorship-dashboard',
    labelKey: 'mentorship.nav.dashboard',
    icon: House,
    to: ROUTES.mentorship,
    end: true,
  },
  {
    id: 'mentorship-mentors',
    labelKey: 'mentorship.nav.mentors',
    icon: Users,
    to: ROUTES.mentorshipMentors,
    activePrefixes: [ROUTES.mentorshipMentors],
  },
  {
    id: 'mentorship-sessions',
    labelKey: 'mentorship.nav.sessions',
    icon: MonitorCheck,
    to: ROUTES.mentorshipSessions,
    activePrefixes: ['/mentorship/sessions', '/mentorship/book'],
  },
  {
    id: 'mentorship-messages',
    labelKey: 'mentorship.nav.messages',
    icon: MessageSquarePlus,
    to: ROUTES.chat,
    badge: '4',
  },
];

export const SIDEBAR_NAV_ITEMS: ReadonlyArray<SidebarNavItem> = [
  {
    id: 'internship',
    labelKey: 'dashboard.sidebar.internship',
    icon: ListChecks,
    to: ROUTES.dashboardInternship,
    children: INTERNSHIP_ITEMS,
  },
  { id: 'squad', labelKey: 'dashboard.sidebar.mySquad', icon: Users },
  {
    id: 'courses',
    labelKey: 'dashboard.sidebar.courses',
    icon: BookOpen,
    to: ROUTES.dashboardCourses,
  },
  {
    id: 'recruitment',
    labelKey: 'dashboard.sidebar.recruitment',
    icon: BriefcaseBusiness,
    to: ROUTES.recruitment,
    children: RECRUITMENT_ITEMS,
  },
  {
    id: 'mentorship',
    labelKey: 'dashboard.sidebar.mentorship',
    icon: UserCheck,
    to: ROUTES.mentorship,
    activePrefixes: [ROUTES.mentorship, ROUTES.chat],
    children: MENTORSHIP_ITEMS,
  },
  { id: 'sprints', labelKey: 'dashboard.sidebar.sprints', icon: Zap },
  { id: 'progress', labelKey: 'dashboard.sidebar.progress', icon: Activity },
  {
    id: 'chat',
    labelKey: 'dashboard.sidebar.chat',
    icon: MessageCircle,
    to: ROUTES.chat,
    hideActiveHighlight: true,
  },
  {
    id: 'notifications',
    labelKey: 'dashboard.sidebar.notifications',
    icon: Bell,
    badge: '2',
  },
  { id: 'certificate', labelKey: 'dashboard.sidebar.certificate', icon: Award },
];
