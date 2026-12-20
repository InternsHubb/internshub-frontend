import type { PackageId } from '@/shared/constants/packages';
import type {
  CvUploadMetadata,
  DeviceReadinessState,
  InterviewConsents,
  InterviewResultData,
  InterviewResultVariant,
  InterviewScriptQuestion,
  InterviewTranscriptItem,
  OnboardingPersistedState,
  OnboardingProfileDraft,
  OnboardingTrackId,
  PaymentOrderSummary,
  ScholarshipPackage,
  TrackOption,
} from '@/features/onboarding/types/onboarding.types';

/**
 * Frontend-only service contracts for all onboarding flow use cases.
 * Future real backend adapters implement this interface without modifying screens.
 */
export interface IOnboardingFlowService {
  readonly isPreviewMock: boolean;

  sendEmailOtp(email: string): Promise<{ maskedEmail: string }>;
  verifyEmailOtp(code: string): Promise<{ verified: boolean }>;

  sendPhoneOtp(phoneNumber: string): Promise<{ maskedPhone: string }>;
  verifyPhoneOtp(code: string): Promise<{ verified: boolean }>;

  verifyNationalId(nationalId: string): Promise<{
    verified: boolean;
    derived: { age: string; genderKey: 'female' | 'male'; governorate: string };
  }>;

  simulateCvUpload(file: File): Promise<CvUploadMetadata>;
  simulateCvParse(meta: CvUploadMetadata, simulateError?: boolean): Promise<OnboardingProfileDraft>;

  saveManualProfile(profile: OnboardingProfileDraft): Promise<OnboardingProfileDraft>;
  saveReviewedProfile(profile: OnboardingProfileDraft): Promise<OnboardingProfileDraft>;

  listPackagesAndTracks(): Promise<{
    packages: ReadonlyArray<ScholarshipPackage>;
    tracks: ReadonlyArray<TrackOption>;
  }>;

  simulatePaymentCheckout(input: {
    packageId: PackageId;
    trackIds: OnboardingTrackId[];
    cardLast4: string;
    simulateError?: boolean;
  }): Promise<PaymentOrderSummary>;

  confirmDeviceReadiness(readiness: DeviceReadinessState): Promise<{ ready: boolean }>;

  prepareInterviewAttempt(consents: InterviewConsents): Promise<{
    questions: ReadonlyArray<InterviewScriptQuestion>;
    attemptsRemaining: number;
  }>;

  submitInterviewSession(input: {
    packageId: PackageId;
    trackId: OnboardingTrackId;
    transcripts: InterviewTranscriptItem[];
    preferredVariant?: InterviewResultVariant;
  }): Promise<InterviewResultData>;

  submitResultAppeal(reason: string): Promise<{ submittedAt: string }>;

  loadProgress(): OnboardingPersistedState | null;
  saveProgress(state: OnboardingPersistedState): void;
  resetProgress(): void;
}
