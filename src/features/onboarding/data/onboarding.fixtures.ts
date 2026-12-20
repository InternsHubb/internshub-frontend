import type {
  OnboardingPersistedState,
  OnboardingProfileDraft,
  VerificationState,
} from '@/features/onboarding/types/onboarding.types';

/**
 * DEVELOPMENT PREVIEW FIXTURES — Isolated UI Preview Data.
 * Never persisted as real account credentials, payment details, or real backend state.
 */

export const PREVIEW_VERIFICATION_INITIAL: VerificationState = {
  emailVerified: false,
  phoneVerified: false,
  nationalIdVerified: false,
  emailMasked: 'preview***@example.com',
  phoneMasked: '+20 ••••4821',
};

export const PREVIEW_EMPTY_PROFILE: OnboardingProfileDraft = {
  fullName: '',
  emailMasked: PREVIEW_VERIFICATION_INITIAL.emailMasked,
  phoneMasked: PREVIEW_VERIFICATION_INITIAL.phoneMasked,
  age: '22',
  gender: 'Female',
  governorate: 'Giza',
  university: '',
  faculty: '',
  graduationYear: '',
  skills: [],
  additionalEducation: [],
  experiences: [],
  currentStatus: '',
  englishLevel: '',
  origins: {
    emailMasked: 'readonly',
    phoneMasked: 'readonly',
    age: 'id',
    gender: 'id',
    governorate: 'id',
  },
};

// Preview extracted CV sample (clean realistic preview values — no legacy typos/placeholders)
export const PREVIEW_CV_EXTRACTED_PROFILE: OnboardingProfileDraft = {
  fullName: 'Sama Kassem',
  emailMasked: PREVIEW_VERIFICATION_INITIAL.emailMasked,
  phoneMasked: PREVIEW_VERIFICATION_INITIAL.phoneMasked,
  age: '22',
  gender: 'Female',
  governorate: 'Giza',
  university: 'Cairo University',
  faculty: 'Engineering',
  graduationYear: '',
  skills: ['React', 'Figma', 'UI Research'],
  additionalEducation: [],
  experiences: [],
  currentStatus: '',
  englishLevel: '',
  origins: {
    fullName: 'cv',
    emailMasked: 'readonly',
    phoneMasked: 'readonly',
    age: 'cv',
    gender: 'cv',
    governorate: 'cv',
    university: 'cv',
    faculty: 'cv',
  },
};

export const SUGGESTED_SKILL_TAGS: ReadonlyArray<string> = [
  'React',
  'TypeScript',
  'Figma',
  'UI Research',
  'Tailwind CSS',
  'Node.js',
  'SQL',
  'Flutter',
  'Python',
];

export const INITIAL_ONBOARDING_STATE: OnboardingPersistedState = {
  screen: 'verify-account',
  verification: PREVIEW_VERIFICATION_INITIAL,
  cvConsentAgreed: true,
  cvMeta: null,
  profileEntryMode: null,
  profile: PREVIEW_EMPTY_PROFILE,
  selectedPackageId: '12m',
  selectedTrackIds: ['frontend'],
  paymentSummary: null,
  deviceReadiness: {
    cameraReady: false,
    microphoneReady: false,
    screenShareReady: false,
  },
  interviewConsents: {
    recordingAccepted: false,
    policyAccepted: false,
    soloAccepted: false,
  },
  attemptsUsed: 0,
  maxAttempts: 2,
  interviewCompleted: false,
  transcripts: [],
  resultData: null,
};
