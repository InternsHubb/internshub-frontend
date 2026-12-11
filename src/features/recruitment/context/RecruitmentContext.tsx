import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ROUTES } from '@/app/routes';
import {
  opportunities,
  type Opportunity,
} from '@/features/recruitment/data/student/opportunities';
import {
  profile as initialProfile,
  scoreCategories,
} from '@/features/recruitment/data/student/mockRecruitmentData';

export type ApplicationStatus =
  | 'Interview Scheduled'
  | 'Profile Viewed'
  | 'Applied'
  | 'Completed'
  | 'Declined';

export type ApplicationOutcomePreview = 'interview' | 'selected' | 'declined' | 'not_selected';

export interface StudentApplicationItem {
  id: string;
  opportunityId: string;
  title: string;
  company: string;
  location: string;
  initials: string;
  color: string;
  status: ApplicationStatus;
  appliedDate: string;
  employmentType: string;
  workMode: string;
  duration: string;
  startDate: string;
  completedStages: number;
  outcome: ApplicationOutcomePreview;
}

export type NotificationCategory =
  | 'Opportunity'
  | 'Interview'
  | 'Profile'
  | 'Certificate'
  | 'Score';

export interface StudentNotificationItem {
  id: string;
  category: NotificationCategory;
  translationKey: 'opportunity' | 'interview' | 'profile' | 'certificate' | 'score';
  title: string;
  body: string;
  detail: string;
  time: string;
  unread: boolean;
  actionLabel: string;
  href: string;
}

export interface StudentProfileEditable {
  name: string;
  title: string;
  initials: string;
  available: boolean;
  aboutEn: string;
  aboutAr: string;
  skills: string[];
  portfolioUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  primaryTrack: string;
  internship: string;
  mentor: string;
  cohort: string;
  score: number;
  percentile: number;
}

export type OpportunityResponseStatus = 'accepted' | 'declined';

interface RecruitmentContextValue {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  studentProfile: StudentProfileEditable;
  updateStudentProfile: (patch: Partial<StudentProfileEditable>) => void;
  scoreBreakdown: typeof scoreCategories;
  opportunitiesList: Opportunity[];
  opportunityResponses: Record<string, OpportunityResponseStatus>;
  acceptOpportunity: (item: Opportunity) => StudentApplicationItem;
  declineOpportunity: (item: Opportunity) => void;
  reconsiderOpportunity: (opportunityId: string) => void;
  applications: StudentApplicationItem[];
  setApplicationOutcome: (applicationId: string, outcome: ApplicationOutcomePreview) => void;
  agreementSigned: boolean;
  signedAt: string | null;
  signAgreement: () => void;
  notifications: StudentNotificationItem[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
}

const INITIAL_APPLICATIONS: StudentApplicationItem[] = [
  {
    id: 'designcraft-ui-ux',
    opportunityId: 'designcraft-uiux',
    title: 'UI/UX Designer',
    company: 'DesignCraft Agency',
    location: 'Alexandria',
    initials: 'D',
    color: '#0D9488',
    status: 'Interview Scheduled',
    appliedDate: 'Oct 14, 2024',
    employmentType: 'Internship',
    workMode: 'Hybrid',
    duration: '3 months',
    startDate: 'Nov 1, 2026',
    completedStages: 3,
    outcome: 'interview',
  },
  {
    id: 'novatech-frontend',
    opportunityId: 'novatech-frontend',
    title: 'Frontend Developer',
    company: 'NovaTech Solutions',
    location: 'Cairo, Egypt',
    initials: 'N',
    color: '#0D2455',
    status: 'Profile Viewed',
    appliedDate: 'Oct 10, 2024',
    employmentType: 'Full-time',
    workMode: 'Remote',
    duration: 'Full-time',
    startDate: 'Nov 15, 2026',
    completedStages: 2,
    outcome: 'interview',
  },
  {
    id: 'startupflow-product',
    opportunityId: 'startupflow-product',
    title: 'Product Designer',
    company: 'StartupFlow',
    location: 'Remote',
    initials: 'S',
    color: '#059669',
    status: 'Applied',
    appliedDate: 'Oct 5, 2024',
    employmentType: 'Part-time',
    workMode: 'Remote',
    duration: '6 months',
    startDate: 'Dec 1, 2026',
    completedStages: 1,
    outcome: 'interview',
  },
  {
    id: 'cloudbase-react',
    opportunityId: 'cloudbase-react',
    title: 'React Developer',
    company: 'CloudBase Inc.',
    location: 'Giza, Egypt',
    initials: 'C',
    color: '#D97706',
    status: 'Declined',
    appliedDate: 'Sep 28, 2024',
    employmentType: 'Internship',
    workMode: 'On-site',
    duration: '3 months',
    startDate: 'Nov 1, 2026',
    completedStages: 4,
    outcome: 'declined',
  },
];

const INITIAL_NOTIFICATIONS: StudentNotificationItem[] = [
  {
    id: 'opp',
    category: 'Opportunity',
    translationKey: 'opportunity',
    title: 'New Opportunity',
    body: 'NovaTech Solutions expressed interest in your profile.',
    detail: 'Frontend Developer · Remote · Full-time',
    time: '2 hours ago',
    unread: true,
    actionLabel: 'View Opportunity',
    href: `${ROUTES.recruitmentOpportunities}/novatech-frontend`,
  },
  {
    id: 'interview',
    category: 'Interview',
    translationKey: 'interview',
    title: 'Interview Scheduled',
    body: 'Your interview with DesignCraft Agency has been confirmed.',
    detail: 'Sep 28, 2026 at 2:00 PM · Online Interview',
    time: '5 hours ago',
    unread: true,
    actionLabel: 'View Interview',
    href: ROUTES.recruitmentInterview,
  },
  {
    id: 'profile',
    category: 'Profile',
    translationKey: 'profile',
    title: 'Profile Viewed',
    body: 'An employer viewed your Talent Profile.',
    detail: 'NovaTech Solutions · Today at 10:42 AM',
    time: 'Yesterday',
    unread: false,
    actionLabel: 'View Profile',
    href: ROUTES.recruitmentProfile,
  },
  {
    id: 'certificate',
    category: 'Certificate',
    translationKey: 'certificate',
    title: 'Certificate Added',
    body: 'Your React Advanced Patterns certificate has been added to your profile.',
    detail: 'InternsHub Academy · Certificate ID: IH-2026-0441',
    time: '3 days ago',
    unread: false,
    actionLabel: 'View Profile',
    href: ROUTES.recruitmentProfile,
  },
  {
    id: 'score',
    category: 'Score',
    translationKey: 'score',
    title: 'Eligibility Unlocked',
    body: 'Congratulations! Your Composite Score reached 87%. You are now visible to employers.',
    detail: 'Composite Score: 87% · Threshold: 80%',
    time: '1 week ago',
    unread: false,
    actionLabel: 'View Eligibility',
    href: ROUTES.recruitmentEligibility,
  },
];

const INITIAL_STUDENT_PROFILE: StudentProfileEditable = {
  name: initialProfile.name,
  title: initialProfile.title,
  initials: initialProfile.initials,
  available: true,
  aboutEn: initialProfile.about.en,
  aboutAr: initialProfile.about.ar,
  skills: [...initialProfile.skills],
  portfolioUrl: 'https://mernaadel.design',
  linkedinUrl: 'https://linkedin.com/in/merna-adel',
  githubUrl: 'https://github.com/merna-adel',
  primaryTrack: 'UI/UX Design',
  internship: 'DesignCraft Agency',
  mentor: initialProfile.mentor,
  cohort: initialProfile.cohort,
  score: initialProfile.score,
  percentile: initialProfile.percentile,
};

const RecruitmentContext = createContext<RecruitmentContextValue | null>(null);

export function RecruitmentProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [studentProfile, setStudentProfile] = useState<StudentProfileEditable>(INITIAL_STUDENT_PROFILE);
  const [opportunityResponses, setOpportunityResponses] = useState<
    Record<string, OpportunityResponseStatus>
  >({});
  const [applications, setApplications] = useState<StudentApplicationItem[]>(INITIAL_APPLICATIONS);
  const [agreementSigned, setAgreementSigned] = useState(false);
  const [signedAt, setSignedAt] = useState<string | null>(null);
  const [notifications, setNotifications] =
    useState<StudentNotificationItem[]>(INITIAL_NOTIFICATIONS);

  const updateStudentProfile = useCallback((patch: Partial<StudentProfileEditable>) => {
    setStudentProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const acceptOpportunity = useCallback(
    (item: Opportunity): StudentApplicationItem => {
      setOpportunityResponses((prev) => ({ ...prev, [item.id]: 'accepted' }));
      const existing = applications.find(
        (app) => app.opportunityId === item.id || app.id === item.id,
      );
      if (existing) {
        if (existing.status === 'Declined') {
          const updated: StudentApplicationItem = {
            ...existing,
            status: 'Applied',
            completedStages: 1,
            outcome: 'interview',
          };
          setApplications((prev) => prev.map((a) => (a.id === existing.id ? updated : a)));
          return updated;
        }
        return existing;
      }

      const created: StudentApplicationItem = {
        id: item.id,
        opportunityId: item.id,
        title: item.title,
        company: item.company,
        location: item.location,
        initials: item.company[0] ?? 'O',
        color: item.color,
        status: 'Applied',
        appliedDate: 'Today',
        employmentType: item.type,
        workMode: item.mode,
        duration: item.type === 'Internship' ? '3 months' : item.type,
        startDate: 'Nov 15, 2026',
        completedStages: 1,
        outcome: 'interview',
      };
      setApplications((prev) => [created, ...prev]);
      return created;
    },
    [applications],
  );

  const declineOpportunity = useCallback((item: Opportunity) => {
    setOpportunityResponses((prev) => ({ ...prev, [item.id]: 'declined' }));
    setApplications((prev) =>
      prev.map((app) =>
        app.opportunityId === item.id || app.id === item.id
          ? { ...app, status: 'Declined', outcome: 'declined' }
          : app,
      ),
    );
  }, []);

  const reconsiderOpportunity = useCallback((opportunityId: string) => {
    setOpportunityResponses((prev) => {
      const next = { ...prev };
      delete next[opportunityId];
      return next;
    });
  }, []);

  const setApplicationOutcome = useCallback(
    (applicationId: string, outcome: ApplicationOutcomePreview) => {
      setApplications((prev) =>
        prev.map((app) => {
          if (app.id !== applicationId) return app;
          const nextStatus: ApplicationStatus =
            outcome === 'declined'
              ? 'Declined'
              : outcome === 'selected'
                ? 'Interview Scheduled'
                : app.status === 'Declined'
                  ? 'Interview Scheduled'
                  : app.status;
          const nextStages =
            outcome === 'selected' ? 4 : outcome === 'interview' ? 3 : app.completedStages;
          return {
            ...app,
            outcome,
            status: nextStatus,
            completedStages: nextStages,
          };
        }),
      );
    },
    [],
  );

  const signAgreement = useCallback(() => {
    setAgreementSigned(true);
    setSignedAt('Oct 28, 2026');
    setApplications((prev) =>
      prev.map((app) =>
        app.id === 'designcraft-ui-ux'
          ? { ...app, status: 'Completed', completedStages: 6, outcome: 'selected' }
          : app,
      ),
    );
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item)),
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((item) => item.unread).length,
    [notifications],
  );

  const value = useMemo<RecruitmentContextValue>(
    () => ({
      searchQuery,
      setSearchQuery,
      studentProfile,
      updateStudentProfile,
      scoreBreakdown: scoreCategories,
      opportunitiesList: opportunities,
      opportunityResponses,
      acceptOpportunity,
      declineOpportunity,
      reconsiderOpportunity,
      applications,
      setApplicationOutcome,
      agreementSigned,
      signedAt,
      signAgreement,
      notifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
    }),
    [
      searchQuery,
      studentProfile,
      updateStudentProfile,
      opportunityResponses,
      acceptOpportunity,
      declineOpportunity,
      reconsiderOpportunity,
      applications,
      setApplicationOutcome,
      agreementSigned,
      signedAt,
      signAgreement,
      notifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
    ],
  );

  return <RecruitmentContext.Provider value={value}>{children}</RecruitmentContext.Provider>;
}

export function useRecruitment() {
  const ctx = useContext(RecruitmentContext);
  if (!ctx) {
    throw new Error('useRecruitment must be used inside RecruitmentProvider');
  }
  return ctx;
}
