import type { PackageId } from '@/shared/constants/packages';
import { INTERVIEW_SCRIPTS_BY_TRACK } from '@/features/onboarding/data/interview.mock';
import { PREVIEW_CV_EXTRACTED_PROFILE } from '@/features/onboarding/data/onboarding.fixtures';
import {
  getCurriculumForPackage,
  getPackageById,
  ONBOARDING_TRACK_OPTIONS,
  SCHOLARSHIP_PACKAGES,
} from '@/features/onboarding/data/packages.mock';
import type { IOnboardingFlowService } from '@/features/onboarding/services/onboarding.service.types';
import type {
  CvUploadMetadata,
  DeviceReadinessState,
  InterviewConsents,
  InterviewResultData,
  InterviewResultVariant,
  OnboardingPersistedState,
  OnboardingProfileDraft,
  OnboardingTrackId,
  PaymentOrderSummary,
} from '@/features/onboarding/types/onboarding.types';
import {
  computeProfileCompletion,
  formatFileSizeLabel,
  validateCvFile,
  validateEgyptianNationalId,
  validateEmailAddress,
  validateOtpCode,
  validatePhoneNumber,
} from '@/features/onboarding/utils/validation';

const PREVIEW_STORAGE_KEY = 'internshub_onboarding_preview_v2';

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function maskEmail(email: string): string {
  const [name, domain] = email.trim().split('@');
  return domain ? `${name.slice(0, 1)}***@${domain}` : email;
}

function maskPhone(phone: string): string {
  const clean = phone.replace(/\s+/g, '');
  return clean.length > 4 ? `+20 ••••${clean.slice(-4)}` : clean;
}

export class OnboardingPreviewServiceError extends Error {
  readonly code: string;
  constructor(code: string) {
    super(code);
    this.code = code;
  }
}

/**
 * Isolated development-only mock implementation of IOnboardingFlowService.
 * Strictly deterministic; never stores passwords, OTP codes, full NIDs, card numbers, or file bytes.
 */
export const mockOnboardingFlowService: IOnboardingFlowService = {
  isPreviewMock: true,

  async sendEmailOtp(email: string) {
    await wait(350);
    if (!validateEmailAddress(email)) {
      throw new OnboardingPreviewServiceError('onboarding.verify.errors.invalidEmail');
    }
    return { maskedEmail: maskEmail(email) };
  },

  async verifyEmailOtp(code: string) {
    await wait(450);
    if (!validateOtpCode(code) || code.trim() === '000000') {
      throw new OnboardingPreviewServiceError('onboarding.verify.errors.invalidCode');
    }
    return { verified: true };
  },

  async sendPhoneOtp(phoneNumber: string) {
    await wait(350);
    if (!validatePhoneNumber(phoneNumber)) {
      throw new OnboardingPreviewServiceError('onboarding.verify.errors.invalidPhone');
    }
    return { maskedPhone: maskPhone(phoneNumber) };
  },

  async verifyPhoneOtp(code: string) {
    await wait(450);
    if (!validateOtpCode(code) || code.trim() === '000000') {
      throw new OnboardingPreviewServiceError('onboarding.verify.errors.invalidCode');
    }
    return { verified: true };
  },

  async verifyNationalId(nationalId: string) {
    await wait(500);
    const check = validateEgyptianNationalId(nationalId);
    if (!check.valid || !check.derived) {
      throw new OnboardingPreviewServiceError('onboarding.verify.errors.invalidNationalId');
    }
    return { verified: true, derived: check.derived };
  },

  async simulateCvUpload(file: File): Promise<CvUploadMetadata> {
    await wait(400);
    const check = validateCvFile(file);
    if (!check.valid || !check.fileType) {
      throw new OnboardingPreviewServiceError(check.errorKey ?? 'onboarding.uploadCv.errors.type');
    }
    return {
      id: `preview-cv-${Date.now()}`,
      fileName: file.name,
      fileSizeBytes: file.size,
      fileSizeLabel: formatFileSizeLabel(file.size),
      fileType: check.fileType,
      uploadedAt: new Date().toISOString(),
    };
  },

  async simulateCvParse(_meta: CvUploadMetadata, simulateError = false): Promise<OnboardingProfileDraft> {
    await wait(450);
    if (simulateError) {
      throw new OnboardingPreviewServiceError('onboarding.readingCv.parseFailed');
    }
    return {
      ...PREVIEW_CV_EXTRACTED_PROFILE,
      skills: [...PREVIEW_CV_EXTRACTED_PROFILE.skills],
      additionalEducation: [],
      experiences: [],
      origins: { ...PREVIEW_CV_EXTRACTED_PROFILE.origins },
    };
  },

  async saveManualProfile(profile: OnboardingProfileDraft): Promise<OnboardingProfileDraft> {
    await wait(350);
    const stats = computeProfileCompletion(profile);
    if (!stats.isComplete) {
      throw new OnboardingPreviewServiceError('onboarding.profileForm.errors.incomplete');
    }
    return profile;
  },

  async saveReviewedProfile(profile: OnboardingProfileDraft): Promise<OnboardingProfileDraft> {
    await wait(350);
    const stats = computeProfileCompletion(profile);
    if (!stats.isComplete) {
      throw new OnboardingPreviewServiceError('onboarding.profileForm.errors.incomplete');
    }
    return profile;
  },

  async listPackagesAndTracks() {
    await wait(150);
    return {
      packages: SCHOLARSHIP_PACKAGES,
      tracks: ONBOARDING_TRACK_OPTIONS,
    };
  },

  async simulatePaymentCheckout({
    packageId,
    trackIds,
    cardLast4,
    simulateError = false,
  }): Promise<PaymentOrderSummary> {
    await wait(1200);
    if (simulateError || cardLast4 === '0002') {
      throw new OnboardingPreviewServiceError('onboarding.payment.errors.simulatedDecline');
    }
    const pkg = getPackageById(packageId);
    return {
      packageId: pkg.id,
      trackIds: [...trackIds],
      pricePerMonthEgp: pkg.pricePerMonthEgp,
      totalDueEgp: pkg.pricePerMonthEgp * pkg.installmentMonths,
      receiptId: `PREVIEW-${pkg.id.toUpperCase()}-1049`,
      simulatedPaidAt: new Date().toISOString(),
    };
  },

  async confirmDeviceReadiness(readiness: DeviceReadinessState) {
    await wait(150);
    if (!readiness.cameraReady || !readiness.microphoneReady || !readiness.screenShareReady) {
      throw new OnboardingPreviewServiceError('onboarding.deviceCheck.errors.incomplete');
    }
    return { ready: true };
  },

  async prepareInterviewAttempt(consents: InterviewConsents) {
    await wait(200);
    if (!consents.recordingAccepted || !consents.policyAccepted || !consents.soloAccepted) {
      throw new OnboardingPreviewServiceError('onboarding.interviewPrep.errors.consentsRequired');
    }
    return {
      questions: INTERVIEW_SCRIPTS_BY_TRACK.frontend,
      attemptsRemaining: 2,
    };
  },

  async submitInterviewSession({
    packageId,
    trackId,
    preferredVariant,
  }): Promise<InterviewResultData> {
    await wait(650);
    const resolvedVariant: InterviewResultVariant =
      preferredVariant ?? (packageId === '3m' ? '3' : '612');
    const courses =
      resolvedVariant === '612' ? getCurriculumForPackage(packageId as PackageId, trackId) : [];

    const aiSuggestedTrackId: OnboardingTrackId = trackId === 'frontend' ? 'uiux' : 'frontend';

    if (resolvedVariant === 'failed') {
      return {
        variant: 'failed',
        packageId,
        selectedTrackId: trackId,
        aiSuggestedTrackId,
        confirmedTrackId: trackId,
        levelKey: 'notDetermined',
        defaultLevelLabel: 'Not Determined - Preview',
        curriculumCourses: [],
        failedRetakeAvailable: true,
        reasonKey: 'onboarding.result.previewReasonFailed',
        defaultReason:
          'Simulated preview: recorded responses did not meet the required track baseline in this preview scenario.',
        appealSubmitted: false,
      };
    }

    if (resolvedVariant === 'review') {
      return {
        variant: 'review',
        packageId,
        selectedTrackId: trackId,
        aiSuggestedTrackId,
        confirmedTrackId: trackId,
        levelKey: 'junior',
        defaultLevelLabel: 'Pending Review',
        curriculumCourses: courses,
        failedRetakeAvailable: false,
        reasonKey: 'onboarding.result.previewReviewSub',
        defaultReason: 'Simulated preview: waiting for human assessment confirmation.',
        appealSubmitted: false,
      };
    }

    return {
      variant: resolvedVariant,
      packageId,
      selectedTrackId: trackId,
      aiSuggestedTrackId,
      confirmedTrackId: trackId,
      levelKey: 'junior',
      defaultLevelLabel: 'Junior (Preview)',
      curriculumCourses: courses,
      failedRetakeAvailable: false,
      reasonKey: '',
      defaultReason: '',
      appealSubmitted: false,
    };
  },

  async submitResultAppeal(reason: string) {
    await wait(350);
    if (!reason.trim()) {
      throw new OnboardingPreviewServiceError('onboarding.result.errors.appealRequired');
    }
    return { submittedAt: new Date().toISOString() };
  },

  loadProgress(): OnboardingPersistedState | null {
    try {
      const raw = window.sessionStorage.getItem(PREVIEW_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as OnboardingPersistedState;
    } catch {
      return null;
    }
  },

  saveProgress(state: OnboardingPersistedState): void {
    try {
      // Save only non-sensitive preview flow state
      const safeState: OnboardingPersistedState = {
        ...state,
        cvMeta: state.cvMeta ? { ...state.cvMeta } : null,
      };
      window.sessionStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify(safeState));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  },

  resetProgress(): void {
    try {
      window.sessionStorage.removeItem(PREVIEW_STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  },
};
