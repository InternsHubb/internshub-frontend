import type { PackageId } from '@/shared/constants/packages';

// Existing backend-aligned DTO contracts (preserved for future backend integration via src/backend/)
export type InterviewLevel = 'NotReady' | 'Junior' | 'Mid' | 'Advanced';

export type InterviewQuestionDto = {
  orderIndex: number;
  text: string;
  topic?: string | null;
  timeLimitSeconds?: number | null;
  audioUrl?: string | null;
  audioBase64?: string | null;
  audioMimeType?: string | null;
};

export type InterviewDto = {
  id: string;
  type: 'Technical' | 'Orientation' | 'Behavioral' | string;
  status:
    | 'Started'
    | 'InProgress'
    | 'Interrupted'
    | 'Abandoned'
    | 'Completed'
    | 'PendingReview'
    | 'AutoConfirmed'
    | 'Reviewed'
    | string;
  startedAt: string;
  answeredCount: number;
  totalQuestions?: number;
  currentQuestion?: InterviewQuestionDto | null;
  closingText?: string | null;
  closingAudioBase64?: string | null;
  closingAudioMimeType?: string | null;
  result?: {
    level?: InterviewLevel | null;
    score?: number | null;
  } | null;
};

export type PolicyType = 'TermsOfService' | 'PrivacyPolicy' | 'InterviewRecording' | string;

export type PolicyDto = {
  id: string;
  policyType: PolicyType;
  version: string;
  documentAssetId: string;
};

export type MyConsentDto = {
  policyType: PolicyType;
  isRequired: boolean;
  needsAcceptance: boolean;
  acceptedAt?: string | null;
};

export type PackageDto = {
  id: string;
  code?: string;
  name: string;
  durationMonths: number;
  price?: number;
  isActive: boolean;
};

export type TrackSummaryDto = {
  id: string;
  code: string;
  name: string;
};

export type EnrollmentDto = {
  id: string;
  packageId: string;
  trackId: string;
  status: 'PendingPayment' | 'Active' | 'Cancelled' | 'Expired' | string;
  chosenAt: string;
  paidAt?: string | null;
  startedAt?: string | null;
};

export type InvoiceDto = {
  id: string;
  status: 'Pending' | 'Paid' | 'Failed' | 'Cancelled' | 'RequiresReview' | string;
  amount: number;
  currency: string;
  paidAt?: string | null;
};

export type CheckoutSessionDto = {
  invoiceId: string;
  redirectUrl: string;
};

export type CvParseStatus = 'Pending' | 'Processing' | 'Parsed' | 'Failed';

export type CvDto = {
  id: string;
  assetId?: string;
  parseStatus: CvParseStatus;
  parsedSummary?: string | null;
  downloadUrl?: string | null;
  uploadedAt: string;
};

export type ProficiencyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export type SkillDto = {
  id: string;
  name: string;
  isActive: boolean;
};

export type ProfileSkillDto = {
  skillId: string;
  name: string;
  proficiencyLevel: ProficiencyLevel | null;
};

export type EducationDto = {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string | null;
  startDate: string;
  endDate?: string | null;
};

export type WorkExperienceDto = {
  id: string;
  companyName: string;
  jobTitle: string;
  description?: string | null;
  startDate: string;
  endDate?: string | null;
};

export type CareerProfileDto = {
  skills: ProfileSkillDto[];
  education: EducationDto[];
  workExperience: WorkExperienceDto[];
};

export type UploadUrlRequest = {
  kind: 'Document' | 'Audio' | string;
  mimeType: string;
  sizeBytes: number;
};

export type UploadTargetDto = {
  assetId: string;
  uploadUrl: string;
  headers?: Record<string, string>;
};

export type CompleteProfileRequest = {
  fullName: string;
  dateOfBirth: string;
  preferredLocale: string | null;
  timeZone: string | null;
};

// ---------------------------------------------------------------------------
// Frontend Onboarding Flow Domain Contracts (Phase 1+ Build Pack)
// ---------------------------------------------------------------------------

export type OnboardingScreenId =
  | 'verify-account'
  | 'upload-cv'
  | 'reading-cv'
  | 'enter-details'
  | 'review-details'
  | 'choose-plan'
  | 'complete-payment'
  | 'payment-success'
  | 'device-check'
  | 'interview-prep'
  | 'ai-interview'
  | 'interview-result';

export type StepperNodeId =
  | 'verify'
  | 'profile'
  | 'plans'
  | 'payment'
  | 'setup'
  | 'interview'
  | 'result'
  | 'account';

export type VerificationMethodId = 'email' | 'phone' | 'nationalId';

export type VerificationState = {
  emailVerified: boolean;
  phoneVerified: boolean;
  nationalIdVerified: boolean;
  emailMasked: string;
  phoneMasked: string;
  derivedFromId?: {
    age: string;
    genderKey: 'female' | 'male';
    governorate: string;
  };
};

export type CvUploadMetadata = {
  id: string;
  fileName: string;
  fileSizeBytes: number;
  fileSizeLabel: string;
  fileType: 'pdf' | 'docx';
  uploadedAt: string;
};

export type ProfileFieldOrigin = 'id' | 'cv' | 'manual' | 'readonly';

export type ProfileEducationItem = {
  id: string;
  university: string;
  faculty: string;
  graduationYear: string;
};

export type ProfileExperienceItem = {
  id: string;
  role: string;
  company: string;
  duration: string;
};

export type OnboardingProfileDraft = {
  fullName: string;
  emailMasked: string;
  phoneMasked: string;
  age: string;
  gender: string;
  governorate: string;
  university: string;
  faculty: string;
  graduationYear: string;
  skills: string[];
  additionalEducation: ProfileEducationItem[];
  experiences: ProfileExperienceItem[];
  currentStatus: string;
  englishLevel: string;
  origins: Partial<Record<keyof Omit<OnboardingProfileDraft, 'skills' | 'additionalEducation' | 'experiences' | 'origins'>, ProfileFieldOrigin>>;
};

export type OnboardingTrackId = 'frontend' | 'backend' | 'mobile' | 'uiux' | 'data';

export type TrackOption = {
  id: OnboardingTrackId;
  code: string;
  stackLabel: string;
  nameKey: string;
  descriptionKey: string;
};

export type CurriculumCourse = {
  id: string;
  titleKey: string;
  defaultTitle: string;
  hoursLabel: string;
  statusKey: 'notStarted' | 'ready';
};

export type ScholarshipCurriculum = {
  id: string;
  durationMonths: 6 | 12;
  coursesByTrack: Record<OnboardingTrackId, ReadonlyArray<CurriculumCourse>>;
};

export type ScholarshipPackage = {
  id: PackageId;
  durationMonths: 3 | 6 | 12;
  pricePerMonthEgp: number;
  installmentMonths: number;
  includesCourses: boolean;
  curriculumId?: string;
  maxTracks: number;
  mentorshipSessions: number;
  isPopular?: boolean;
  badgeKey?: string;
  titleKey: string;
  subtitleKey: string;
  featureKeys: ReadonlyArray<string>;
};

export type PaymentOrderSummary = {
  packageId: PackageId;
  trackIds: OnboardingTrackId[];
  pricePerMonthEgp: number;
  totalDueEgp: number;
  receiptId: string;
  simulatedPaidAt: string;
};

export type DeviceReadinessState = {
  cameraReady: boolean;
  microphoneReady: boolean;
  screenShareReady: boolean;
};

export type InterviewConsents = {
  recordingAccepted: boolean;
  policyAccepted: boolean;
  soloAccepted: boolean;
};

export type InterviewScriptQuestion = {
  index: number;
  topicKey: string;
  promptKey: string;
  defaultPrompt: string;
  sampleAnswerKey: string;
  defaultSampleAnswer: string;
  timeLimitSeconds: number;
};

export type InterviewTranscriptItem = {
  questionIndex: number;
  questionText: string;
  answerText: string;
  durationSeconds: number;
  answeredAt: string;
};

export type InterviewResultVariant = '612' | '3' | 'review' | 'failed';

export type InterviewResultData = {
  variant: InterviewResultVariant;
  packageId: PackageId;
  selectedTrackId: OnboardingTrackId;
  aiSuggestedTrackId: OnboardingTrackId;
  confirmedTrackId: OnboardingTrackId;
  levelKey: 'junior' | 'mid' | 'senior' | 'notDetermined';
  defaultLevelLabel: string;
  curriculumCourses: ReadonlyArray<CurriculumCourse>;
  failedRetakeAvailable: boolean;
  reasonKey: string;
  defaultReason: string;
  appealSubmitted: boolean;
  appealText?: string;
};

export type OnboardingPersistedState = {
  screen: OnboardingScreenId;
  verification: VerificationState;
  cvConsentAgreed: boolean;
  cvMeta: CvUploadMetadata | null;
  profileEntryMode: 'cv' | 'manual' | null;
  profile: OnboardingProfileDraft;
  selectedPackageId: PackageId;
  selectedTrackIds: OnboardingTrackId[];
  paymentSummary: PaymentOrderSummary | null;
  deviceReadiness: DeviceReadinessState;
  interviewConsents: InterviewConsents;
  attemptsUsed: number;
  maxAttempts: number;
  interviewCompleted: boolean;
  transcripts: InterviewTranscriptItem[];
  resultData: InterviewResultData | null;
};
