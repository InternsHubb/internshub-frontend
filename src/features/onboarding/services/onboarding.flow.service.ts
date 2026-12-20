import { isAnyBackendTransportActive, notConnected } from '@/backend';
import { mockOnboardingFlowService } from '@/features/onboarding/services/onboarding.mock.service';
import type { IOnboardingFlowService } from '@/features/onboarding/services/onboarding.service.types';

/**
 * Onboarding local preview mock service is strictly restricted to development
 * when no real backend transport is active (`!isAnyBackendTransportActive()`).
 * In production builds, Vite strips `import.meta.env.DEV` dead branches cleanly.
 */
export function isOnboardingPreviewMockEnabled(): boolean {
  return import.meta.env.DEV && !isAnyBackendTransportActive();
}

const unavailableOnboardingFlowService: IOnboardingFlowService = {
  isPreviewMock: false,
  sendEmailOtp: () => notConnected('onboarding', 'sendEmailOtp'),
  verifyEmailOtp: () => notConnected('onboarding', 'verifyEmailOtp'),
  sendPhoneOtp: () => notConnected('onboarding', 'sendPhoneOtp'),
  verifyPhoneOtp: () => notConnected('onboarding', 'verifyPhoneOtp'),
  verifyNationalId: () => notConnected('onboarding', 'verifyNationalId'),
  simulateCvUpload: () => notConnected('onboarding', 'simulateCvUpload'),
  simulateCvParse: () => notConnected('onboarding', 'simulateCvParse'),
  saveManualProfile: () => notConnected('onboarding', 'saveManualProfile'),
  saveReviewedProfile: () => notConnected('onboarding', 'saveReviewedProfile'),
  listPackagesAndTracks: () => notConnected('onboarding', 'listPackagesAndTracks'),
  simulatePaymentCheckout: () => notConnected('onboarding', 'simulatePaymentCheckout'),
  confirmDeviceReadiness: () => notConnected('onboarding', 'confirmDeviceReadiness'),
  prepareInterviewAttempt: () => notConnected('onboarding', 'prepareInterviewAttempt'),
  submitInterviewSession: () => notConnected('onboarding', 'submitInterviewSession'),
  submitResultAppeal: () => notConnected('onboarding', 'submitResultAppeal'),
  loadProgress: () => null,
  saveProgress: () => {},
  resetProgress: () => {},
};

export function getOnboardingFlowService(): IOnboardingFlowService {
  if (isOnboardingPreviewMockEnabled()) {
    return mockOnboardingFlowService;
  }
  return unavailableOnboardingFlowService;
}
