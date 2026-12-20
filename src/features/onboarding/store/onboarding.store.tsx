import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { PackageId } from '@/shared/constants/packages';
import { INITIAL_ONBOARDING_STATE } from '@/features/onboarding/data/onboarding.fixtures';
import {
  getPackageById,
  SCHOLARSHIP_PACKAGES,
  ONBOARDING_TRACK_OPTIONS,
} from '@/features/onboarding/data/packages.mock';
import {
  getOnboardingFlowService,
  isOnboardingPreviewMockEnabled,
} from '@/features/onboarding/services/onboarding.flow.service';
import type {
  CvUploadMetadata,
  DeviceReadinessState,
  InterviewConsents,
  InterviewResultData,
  InterviewResultVariant,
  InterviewTranscriptItem,
  OnboardingPersistedState,
  OnboardingProfileDraft,
  OnboardingScreenId,
  OnboardingTrackId,
  PaymentOrderSummary,
  StepperNodeId,
  VerificationState,
} from '@/features/onboarding/types/onboarding.types';
import { computeProfileCompletion } from '@/features/onboarding/utils/validation';

export const STEPPER_NODES: ReadonlyArray<{ id: StepperNodeId; labelKey: string }> = [
  { id: 'verify', labelKey: 'onboarding.stepper.verify' },
  { id: 'profile', labelKey: 'onboarding.stepper.profile' },
  { id: 'plans', labelKey: 'onboarding.stepper.plans' },
  { id: 'payment', labelKey: 'onboarding.stepper.payment' },
  { id: 'setup', labelKey: 'onboarding.stepper.setup' },
  { id: 'interview', labelKey: 'onboarding.stepper.interview' },
  { id: 'result', labelKey: 'onboarding.stepper.result' },
  { id: 'account', labelKey: 'onboarding.stepper.account' },
];

export const SCREEN_ORDER: ReadonlyArray<OnboardingScreenId> = [
  'verify-account',
  'upload-cv',
  'reading-cv',
  'enter-details',
  'review-details',
  'choose-plan',
  'complete-payment',
  'payment-success',
  'device-check',
  'interview-prep',
  'ai-interview',
  'interview-result',
];

const SCREEN_TO_STEPPER_INDEX: Record<OnboardingScreenId, number> = {
  'verify-account': 0,
  'upload-cv': 1,
  'reading-cv': 1,
  'enter-details': 1,
  'review-details': 1,
  'choose-plan': 2,
  'complete-payment': 3,
  'payment-success': 3,
  'device-check': 4,
  'interview-prep': 4,
  'ai-interview': 5,
  'interview-result': 6,
};

export type OnboardingGates = {
  verificationComplete: boolean;
  cvOrManualEntered: boolean;
  profileComplete: boolean;
  planSelected: boolean;
  paymentComplete: boolean;
  deviceReady: boolean;
  consentsAccepted: boolean;
  interviewCompleted: boolean;
};

export function computeGates(state: OnboardingPersistedState): OnboardingGates {
  const v = state.verification;
  const verificationComplete = v.emailVerified && v.phoneVerified && v.nationalIdVerified;
  const cvOrManualEntered = state.profileEntryMode !== null;
  const profileStats = computeProfileCompletion(state.profile);
  const profileComplete = profileStats.isComplete && cvOrManualEntered;
  const planSelected = Boolean(state.selectedPackageId && state.selectedTrackIds.length > 0);
  const paymentComplete = state.paymentSummary !== null;
  const d = state.deviceReadiness;
  const deviceReady = d.cameraReady && d.microphoneReady && d.screenShareReady;
  const c = state.interviewConsents;
  const consentsAccepted = c.recordingAccepted && c.policyAccepted && c.soloAccepted;
  const interviewCompleted = state.interviewCompleted && state.resultData !== null;

  return {
    verificationComplete,
    cvOrManualEntered,
    profileComplete,
    planSelected,
    paymentComplete,
    deviceReady,
    consentsAccepted,
    interviewCompleted,
  };
}

export function canAccessScreen(
  target: OnboardingScreenId,
  gates: OnboardingGates,
): boolean {
  switch (target) {
    case 'verify-account':
      return true;
    case 'upload-cv':
    case 'enter-details':
      return gates.verificationComplete;
    case 'reading-cv':
    case 'review-details':
      return gates.verificationComplete && gates.cvOrManualEntered;
    case 'choose-plan':
      return gates.verificationComplete && gates.profileComplete;
    case 'complete-payment':
      return gates.verificationComplete && gates.profileComplete && gates.planSelected;
    case 'payment-success':
      return gates.verificationComplete && gates.profileComplete && gates.planSelected && gates.paymentComplete;
    case 'device-check':
      return gates.verificationComplete && gates.profileComplete && gates.planSelected && gates.paymentComplete;
    case 'interview-prep':
      return gates.verificationComplete && gates.profileComplete && gates.planSelected && gates.paymentComplete && gates.deviceReady;
    case 'ai-interview':
      return gates.verificationComplete && gates.profileComplete && gates.planSelected && gates.paymentComplete && gates.deviceReady && gates.consentsAccepted;
    case 'interview-result':
      return gates.interviewCompleted;
  }
}

export function computeCompletedStepperIndices(gates: OnboardingGates): number[] {
  const done: number[] = [];
  if (gates.verificationComplete) done.push(0);
  if (gates.profileComplete) done.push(1);
  if (gates.planSelected) done.push(2);
  if (gates.paymentComplete) done.push(3);
  if (gates.deviceReady && gates.consentsAccepted) done.push(4);
  if (gates.interviewCompleted) done.push(5);
  return done;
}

type OnboardingContextValue = {
  state: OnboardingPersistedState;
  gates: OnboardingGates;
  service: ReturnType<typeof getOnboardingFlowService>;
  isPreviewMode: boolean;
  activeStepperIndex: number;
  completedStepperIndices: number[];
  packages: typeof SCHOLARSHIP_PACKAGES;
  tracks: typeof ONBOARDING_TRACK_OPTIONS;
  goToScreen: (screen: OnboardingScreenId) => boolean;
  updateVerification: (patch: Partial<VerificationState>) => void;
  setCvConsentAgreed: (agreed: boolean) => void;
  setCvUploaded: (meta: CvUploadMetadata | null) => void;
  startReadingCv: () => void;
  applyParsedCvProfile: (profile: OnboardingProfileDraft) => void;
  startManualProfileEntry: () => void;
  updateProfile: (patch: Partial<OnboardingProfileDraft>) => void;
  selectPackage: (packageId: PackageId) => void;
  toggleTrack: (trackId: OnboardingTrackId) => 'added' | 'removed' | 'limit';
  setPaymentCompleted: (summary: PaymentOrderSummary) => void;
  setDeviceReadiness: (patch: Partial<DeviceReadinessState>) => void;
  setInterviewConsents: (patch: Partial<InterviewConsents>) => void;
  recordInterviewCompletion: (transcripts: InterviewTranscriptItem[], result: InterviewResultData) => void;
  setResultVariantPreview: (variant: InterviewResultVariant) => void;
  confirmResultTrack: (trackId: OnboardingTrackId) => void;
  submitResultAppealLocal: (reason: string) => void;
  retakeInterview: () => void;
  resetPreview: () => void;
};

const OnboardingFlowContext = createContext<OnboardingContextValue | null>(null);

function computeDoneNodes(state: OnboardingPersistedState, gates: OnboardingGates): number[] {
  const done: number[] = [];
  if (gates.verificationComplete) done.push(0);
  if (gates.profileComplete) done.push(1);
  if (gates.planSelected) done.push(2);
  if (gates.paymentComplete) done.push(3);
  if (gates.deviceReady && gates.consentsAccepted) done.push(4);
  if (state.interviewCompleted) done.push(5);
  if (state.interviewCompleted && state.resultData?.variant !== 'failed' && state.resultData?.variant !== 'review') {
    done.push(6);
  }
  return done;
}

export function OnboardingFlowProvider({
  children,
  initialScreenFromQuery,
}: {
  children: ReactNode;
  initialScreenFromQuery?: string | null;
}) {
  const isPreviewMode = isOnboardingPreviewMockEnabled();
  const service = useMemo(() => getOnboardingFlowService(), []);

  const [state, setState] = useState<OnboardingPersistedState>(() => {
    const saved = service.loadProgress();
    const base = saved ?? INITIAL_ONBOARDING_STATE;
    if (
      initialScreenFromQuery &&
      SCREEN_ORDER.includes(initialScreenFromQuery as OnboardingScreenId) &&
      canAccessScreen(initialScreenFromQuery as OnboardingScreenId, computeGates(base))
    ) {
      return { ...base, screen: initialScreenFromQuery as OnboardingScreenId };
    }
    return base;
  });

  useEffect(() => {
    if (isPreviewMode) {
      service.saveProgress(state);
    }
  }, [isPreviewMode, service, state]);

  const gates = useMemo(() => computeGates(state), [state]);
  const activeStepperIndex = SCREEN_TO_STEPPER_INDEX[state.screen];
  const completedStepperIndices = useMemo(() => computeDoneNodes(state, gates), [gates, state]);

  const goToScreen = useCallback(
    (target: OnboardingScreenId): boolean => {
      if (!canAccessScreen(target, gates)) {
        return false;
      }
      setState((prev) => ({ ...prev, screen: target }));
      return true;
    },
    [gates],
  );

  const updateVerification = useCallback((patch: Partial<VerificationState>) => {
    setState((prev) => {
      const nextVerification = { ...prev.verification, ...patch };
      const nextProfile = { ...prev.profile };
      if (patch.emailMasked) {
        nextProfile.emailMasked = patch.emailMasked;
      }
      if (patch.phoneMasked) {
        nextProfile.phoneMasked = patch.phoneMasked;
      }
      if (patch.derivedFromId) {
        nextProfile.age = patch.derivedFromId.age;
        nextProfile.gender = patch.derivedFromId.genderKey === 'female' ? 'Female' : 'Male';
        nextProfile.governorate = patch.derivedFromId.governorate;
        nextProfile.origins = {
          ...nextProfile.origins,
          age: 'id',
          gender: 'id',
          governorate: 'id',
        };
      }
      return { ...prev, verification: nextVerification, profile: nextProfile };
    });
  }, []);

  const setCvConsentAgreed = useCallback((agreed: boolean) => {
    setState((prev) => ({ ...prev, cvConsentAgreed: agreed }));
  }, []);

  const setCvUploaded = useCallback((meta: CvUploadMetadata | null) => {
    setState((prev) => ({
      ...prev,
      cvMeta: meta,
      profileEntryMode: meta ? 'cv' : prev.profileEntryMode === 'cv' ? null : prev.profileEntryMode,
    }));
  }, []);

  const startReadingCv = useCallback(() => {
    setState((prev) => ({
      ...prev,
      profileEntryMode: 'cv',
      screen: 'reading-cv',
    }));
  }, []);

  const applyParsedCvProfile = useCallback((parsed: OnboardingProfileDraft) => {
    setState((prev) => ({
      ...prev,
      profileEntryMode: 'cv',
      profile: {
        ...parsed,
        emailMasked: prev.verification.emailMasked,
        phoneMasked: prev.verification.phoneMasked,
      },
      screen: 'review-details',
    }));
  }, []);

  const startManualProfileEntry = useCallback(() => {
    setState((prev) => ({
      ...prev,
      profileEntryMode: 'manual',
      screen: 'enter-details',
    }));
  }, []);

  const updateProfile = useCallback((patch: Partial<OnboardingProfileDraft>) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  }, []);

  const selectPackage = useCallback((packageId: PackageId) => {
    const pkg = getPackageById(packageId);
    setState((prev) => ({
      ...prev,
      selectedPackageId: pkg.id,
      // Enforce max tracks limit of the newly selected package cleanly
      selectedTrackIds: prev.selectedTrackIds.slice(0, pkg.maxTracks),
      // Switching package invalidates stale payment summary until re-confirmed
      paymentSummary: null,
    }));
  }, []);

  const toggleTrack = useCallback((trackId: OnboardingTrackId): 'added' | 'removed' | 'limit' => {
    let outcome: 'added' | 'removed' | 'limit' = 'added';
    setState((prev) => {
      const pkg = getPackageById(prev.selectedPackageId);
      const exists = prev.selectedTrackIds.includes(trackId);
      if (exists) {
        if (prev.selectedTrackIds.length <= 1) {
          outcome = 'removed';
          return { ...prev, selectedTrackIds: [] };
        }
        outcome = 'removed';
        return {
          ...prev,
          selectedTrackIds: prev.selectedTrackIds.filter((id) => id !== trackId),
          paymentSummary: null,
        };
      }
      if (prev.selectedTrackIds.length >= pkg.maxTracks) {
        outcome = 'limit';
        return prev;
      }
      outcome = 'added';
      return {
        ...prev,
        selectedTrackIds: [...prev.selectedTrackIds, trackId],
        paymentSummary: null,
      };
    });
    return outcome;
  }, []);

  const setPaymentCompleted = useCallback((summary: PaymentOrderSummary) => {
    setState((prev) => ({
      ...prev,
      paymentSummary: summary,
      screen: 'payment-success',
    }));
  }, []);

  const setDeviceReadiness = useCallback((patch: Partial<DeviceReadinessState>) => {
    setState((prev) => ({
      ...prev,
      deviceReadiness: { ...prev.deviceReadiness, ...patch },
    }));
  }, []);

  const setInterviewConsents = useCallback((patch: Partial<InterviewConsents>) => {
    setState((prev) => ({
      ...prev,
      interviewConsents: { ...prev.interviewConsents, ...patch },
    }));
  }, []);

  const recordInterviewCompletion = useCallback(
    (transcripts: InterviewTranscriptItem[], result: InterviewResultData) => {
      setState((prev) => ({
        ...prev,
        attemptsUsed: Math.min(prev.maxAttempts, prev.attemptsUsed + 1),
        interviewCompleted: true,
        transcripts,
        resultData: result,
        screen: 'interview-result',
      }));
    },
    [],
  );

  const setResultVariantPreview = useCallback(
    (variant: InterviewResultVariant) => {
      const primaryTrack = state.selectedTrackIds[0] ?? 'frontend';
      void service
        .submitInterviewSession({
          packageId: state.selectedPackageId,
          trackId: primaryTrack,
          transcripts: state.transcripts,
          preferredVariant: variant,
        })
        .then((result) => {
          setState((prev) => ({ ...prev, resultData: result }));
        });
    },
    [service, state.selectedPackageId, state.selectedTrackIds, state.transcripts],
  );

  const confirmResultTrack = useCallback((trackId: OnboardingTrackId) => {
    setState((prev) => {
      if (!prev.resultData) return prev;
      return {
        ...prev,
        selectedTrackIds: [trackId, ...prev.selectedTrackIds.filter((id) => id !== trackId)],
        resultData: {
          ...prev.resultData,
          confirmedTrackId: trackId,
        },
      };
    });
  }, []);

  const submitResultAppealLocal = useCallback((reason: string) => {
    setState((prev) => {
      if (!prev.resultData) return prev;
      return {
        ...prev,
        resultData: {
          ...prev.resultData,
          appealSubmitted: true,
          appealText: reason,
        },
      };
    });
  }, []);

  const retakeInterview = useCallback(() => {
    setState((prev) => ({
      ...prev,
      interviewCompleted: false,
      resultData: null,
      screen: 'interview-prep',
    }));
  }, []);

  const resetPreview = useCallback(() => {
    service.resetProgress();
    setState(INITIAL_ONBOARDING_STATE);
  }, [service]);

  const value = useMemo<OnboardingContextValue>(
    () => ({
      state,
      gates,
      service,
      isPreviewMode,
      activeStepperIndex,
      completedStepperIndices,
      packages: SCHOLARSHIP_PACKAGES,
      tracks: ONBOARDING_TRACK_OPTIONS,
      goToScreen,
      updateVerification,
      setCvConsentAgreed,
      setCvUploaded,
      startReadingCv,
      applyParsedCvProfile,
      startManualProfileEntry,
      updateProfile,
      selectPackage,
      toggleTrack,
      setPaymentCompleted,
      setDeviceReadiness,
      setInterviewConsents,
      recordInterviewCompletion,
      setResultVariantPreview,
      confirmResultTrack,
      submitResultAppealLocal,
      retakeInterview,
      resetPreview,
    }),
    [
      activeStepperIndex,
      applyParsedCvProfile,
      completedStepperIndices,
      confirmResultTrack,
      gates,
      goToScreen,
      isPreviewMode,
      recordInterviewCompletion,
      resetPreview,
      retakeInterview,
      selectPackage,
      service,
      setCvConsentAgreed,
      setCvUploaded,
      setDeviceReadiness,
      setInterviewConsents,
      setPaymentCompleted,
      setResultVariantPreview,
      startManualProfileEntry,
      startReadingCv,
      state,
      submitResultAppealLocal,
      toggleTrack,
      updateProfile,
      updateVerification,
    ],
  );

  return (
    <OnboardingFlowContext.Provider value={value}>
      {children}
    </OnboardingFlowContext.Provider>
  );
}

export function useOnboarding(): OnboardingContextValue {
  const ctx = useContext(OnboardingFlowContext);
  if (!ctx) {
    throw new Error('useOnboarding must be used inside <OnboardingFlowProvider>');
  }
  return ctx;
}
