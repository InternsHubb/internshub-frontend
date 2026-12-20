import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AlertCircle } from 'lucide-react';
import { ROUTES } from '@/app/routes';
import { isAnyBackendTransportActive } from '@/backend';
import { OnboardingFrame } from '@/features/onboarding/components/shell/OnboardingShell';
import { AIInterviewScreen } from '@/features/onboarding/screens/AIInterview/AIInterviewScreen';
import { ChoosePlanScreen } from '@/features/onboarding/screens/ChoosePlan/ChoosePlanScreen';
import { CompletePaymentScreen } from '@/features/onboarding/screens/CompletePayment/CompletePaymentScreen';
import { DeviceCheckScreen } from '@/features/onboarding/screens/DeviceCheck/DeviceCheckScreen';
import { EnterDetailsScreen } from '@/features/onboarding/screens/EnterDetails/EnterDetailsScreen';
import { InterviewPreparationScreen } from '@/features/onboarding/screens/InterviewPreparation/InterviewPreparationScreen';
import { InterviewResultScreen } from '@/features/onboarding/screens/InterviewResult/InterviewResultScreen';
import { PaymentSuccessScreen } from '@/features/onboarding/screens/PaymentSuccess/PaymentSuccessScreen';
import { ReadingCVScreen } from '@/features/onboarding/screens/ReadingCV/ReadingCVScreen';
import { ReviewDetailsScreen } from '@/features/onboarding/screens/ReviewDetails/ReviewDetailsScreen';
import { UploadCVScreen } from '@/features/onboarding/screens/UploadCV/UploadCVScreen';
import { VerifyAccountScreen } from '@/features/onboarding/screens/VerifyAccount/VerifyAccountScreen';
import { isOnboardingPreviewMockEnabled } from '@/features/onboarding/services/onboarding.flow.service';
import {
  OnboardingFlowProvider,
  useOnboarding,
} from '@/features/onboarding/store/onboarding.store';
import '@/features/onboarding/styles/onboarding.css';

function OnboardingScreenSwitch() {
  const { state } = useOnboarding();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [state.screen]);

  switch (state.screen) {
    case 'verify-account':
      return <VerifyAccountScreen />;
    case 'upload-cv':
      return <UploadCVScreen />;
    case 'reading-cv':
      return <ReadingCVScreen />;
    case 'enter-details':
      return <EnterDetailsScreen />;
    case 'review-details':
      return <ReviewDetailsScreen />;
    case 'choose-plan':
      return <ChoosePlanScreen />;
    case 'complete-payment':
      return <CompletePaymentScreen />;
    case 'payment-success':
      return <PaymentSuccessScreen />;
    case 'device-check':
      return <DeviceCheckScreen />;
    case 'interview-prep':
      return <InterviewPreparationScreen />;
    case 'ai-interview':
      return <AIInterviewScreen />;
    case 'interview-result':
      return <InterviewResultScreen />;
  }
}

function OnboardingBackendUnavailable() {
  const { t } = useTranslation();

  return (
    <div className="onboarding-app flex min-h-screen flex-col items-center justify-center bg-[var(--ob-page)] px-4 py-12 text-center text-[var(--ob-navy)]">
      <div className="max-w-md rounded-2xl border border-[var(--ob-border)] bg-white p-8 shadow-[var(--ob-shadow-card)]">
        <div className="mx-auto grid size-12 place-items-center rounded-full bg-[var(--ob-amber-100)] text-[var(--ob-amber-800)]">
          <AlertCircle className="size-6" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-xl font-extrabold text-[var(--ob-navy)]">
          {t('onboarding.unavailable.title')}
        </h1>
        <p className="mt-2 text-sm leading-6 text-[var(--ob-slate-500)]">
          {t('onboarding.unavailable.body')}
        </p>
        <Link
          to={ROUTES.home}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-xl bg-[var(--ob-blue-700)] px-6 text-sm font-semibold text-white hover:bg-[#173B85]"
        >
          {t('common.notFound.goHome', 'Back to Home')}
        </Link>
      </div>
    </div>
  );
}

export default function OnboardingFlowPage() {
  const [searchParams] = useSearchParams();
  const initialScreen = searchParams.get('screen');
  const previewEnabled = isOnboardingPreviewMockEnabled();
  const backendConnected = isAnyBackendTransportActive();

  // Production / disconnected builds without a connected backend must never silently run mock flows
  if (!previewEnabled && !backendConnected) {
    return (
      <OnboardingFlowProvider initialScreenFromQuery={null}>
        <OnboardingBackendUnavailable />
      </OnboardingFlowProvider>
    );
  }

  return (
    <OnboardingFlowProvider initialScreenFromQuery={initialScreen}>
      <OnboardingScreenSwitch />
    </OnboardingFlowProvider>
  );
}

export { OnboardingFrame };
