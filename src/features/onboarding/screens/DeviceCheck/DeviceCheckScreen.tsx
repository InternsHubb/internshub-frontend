import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Camera,
  Check,
  ClipboardList,
  Mic,
  Monitor,
  Play,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import {
  CameraPreview,
  DeviceSelect,
  MicMeter,
} from '@/features/onboarding/components/interview/devicePreview';
import {
  canShareScreen,
  isScreenAccepted,
  useDeviceCheck,
} from '@/features/onboarding/components/interview/useDeviceCheck';
import {
  OnboardingCard,
  OnboardingChip,
  OnboardingFrame,
  OnboardingHeading,
  OnboardingSubheading,
  StepChip,
} from '@/features/onboarding/components/shell/OnboardingShell';
import { useOnboarding } from '@/features/onboarding/store/onboarding.store';

export function DeviceCheckScreen() {
  const { t } = useTranslation();
  const { state, isPreviewMode, setDeviceReadiness, goToScreen } = useOnboarding();

  const {
    camera,
    microphone,
    screen,
    cameraStream,
    cameras,
    microphones,
    micLevel,
    checkCamera,
    checkMicrophone,
    shareScreen,
    stopAll,
  } = useDeviceCheck();

  const [selectedCameraId, setSelectedCameraId] = useState('');
  const [selectedMicrophoneId, setSelectedMicrophoneId] = useState('');

  useEffect(() => {
    return () => {
      stopAll();
    };
  }, [stopAll]);

  const cameraHardwareReady = camera.status === 'ready';
  const micHardwareReady = microphone.status === 'ready';
  const screenHardwareReady = isScreenAccepted(screen);

  const cameraReady = cameraHardwareReady || state.deviceReadiness.cameraReady;
  const microphoneReady = micHardwareReady || state.deviceReadiness.microphoneReady;
  const screenReady = screenHardwareReady || state.deviceReadiness.screenShareReady;
  const allReady = cameraReady && microphoneReady && screenReady;

  useEffect(() => {
    if (
      cameraReady !== state.deviceReadiness.cameraReady ||
      microphoneReady !== state.deviceReadiness.microphoneReady ||
      screenReady !== state.deviceReadiness.screenShareReady
    ) {
      setDeviceReadiness({
        cameraReady,
        microphoneReady,
        screenShareReady: screenReady,
      });
    }
  }, [
    cameraReady,
    microphoneReady,
    screenReady,
    setDeviceReadiness,
    state.deviceReadiness.cameraReady,
    state.deviceReadiness.microphoneReady,
    state.deviceReadiness.screenShareReady,
  ]);

  const screenSupported = canShareScreen();

  return (
    <OnboardingFrame>
      <StepChip>{t('onboarding.deviceCheck.stepChip')}</StepChip>
      <OnboardingHeading
        lead={t('onboarding.deviceCheck.titleLead')}
        accent={t('onboarding.deviceCheck.titleAccent')}
      />
      <OnboardingSubheading>{t('onboarding.deviceCheck.subtitle')}</OnboardingSubheading>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left Card: Camera */}
        <OnboardingCard className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-[15px] font-bold text-[var(--ob-navy)]">
              <Camera className="size-4 text-[var(--ob-blue-700)]" aria-hidden="true" />
              <span>{t('onboarding.deviceCheck.cameraTitle')}</span>
            </h2>
            <OnboardingChip tone={cameraReady ? 'green' : camera.status === 'failed' ? 'red' : 'grey'}>
              ●{' '}
              {cameraReady
                ? t('onboarding.deviceCheck.cameraReady')
                : camera.status === 'failed'
                  ? t(`onboarding.interview.deviceCheck.errors.${camera.reason}`)
                  : t('onboarding.deviceCheck.notTested')}
            </OnboardingChip>
          </div>

          <div className="mt-3">
            <CameraPreview
              stream={cameraStream}
              label={
                cameraHardwareReady
                  ? t('onboarding.deviceCheck.livePreview')
                  : cameraReady
                    ? t('onboarding.deviceCheck.previewSimulatedBadge')
                    : undefined
              }
            />
          </div>

          {cameras.length > 0 && (
            <div className="mt-3">
              <DeviceSelect
                label={t('onboarding.deviceCheck.cameraSelectLabel')}
                devices={cameras}
                value={selectedCameraId || (camera.status === 'ready' ? camera.deviceId : '')}
                onChange={(id) => {
                  setSelectedCameraId(id);
                  void checkCamera(id);
                }}
              />
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void checkCamera(selectedCameraId || undefined)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--ob-blue-700)] px-3.5 text-xs font-semibold text-white hover:bg-[#173B85]"
            >
              <RefreshCw className="size-3.5" aria-hidden="true" />
              <span>
                {cameraHardwareReady
                  ? t('onboarding.deviceCheck.recheckCamera')
                  : t('onboarding.deviceCheck.checkCamera')}
              </span>
            </button>

            {isPreviewMode && !cameraReady && (
              <button
                type="button"
                onClick={() => setDeviceReadiness({ cameraReady: true })}
                className="h-9 rounded-lg border border-[var(--ob-border)] bg-white px-3 text-xs font-semibold text-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
              >
                {t('onboarding.deviceCheck.previewSimulateReady')}
              </button>
            )}
          </div>
        </OnboardingCard>

        {/* Right Column: Microphone + Full-Screen Sharing */}
        <div className="space-y-5">
          {/* Microphone Card */}
          <OnboardingCard className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-[15px] font-bold text-[var(--ob-navy)]">
                <Mic className="size-4 text-[var(--ob-blue-700)]" aria-hidden="true" />
                <span>{t('onboarding.deviceCheck.micTitle')}</span>
              </h2>
              <OnboardingChip
                tone={microphoneReady ? 'green' : microphone.status === 'failed' ? 'red' : 'grey'}
              >
                ●{' '}
                {microphoneReady
                  ? t('onboarding.deviceCheck.micReady')
                  : microphone.status === 'failed'
                    ? t(`onboarding.interview.deviceCheck.errors.${microphone.reason}`)
                    : t('onboarding.deviceCheck.notTested')}
              </OnboardingChip>
            </div>

            <div className="mt-3">
              <DeviceSelect
                label={t('onboarding.deviceCheck.micSelectLabel')}
                devices={microphones}
                value={selectedMicrophoneId || (microphone.status === 'ready' ? microphone.deviceId : '')}
                onChange={(id) => {
                  setSelectedMicrophoneId(id);
                  void checkMicrophone(id);
                }}
              />
            </div>

            <p className="mt-3 text-[11px] font-medium text-[var(--ob-slate-500)]">
              {t('onboarding.deviceCheck.inputVolume')}
            </p>
            <div className="mt-1.5">
              <MicMeter level={micHardwareReady ? Math.max(0.35, micLevel) : microphoneReady ? 0.45 : 0} />
            </div>
            <p className="mt-2 text-[11px] text-[var(--ob-slate-400)]">
              {t('onboarding.deviceCheck.micHint')}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void checkMicrophone(selectedMicrophoneId || undefined)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--ob-blue-700)] px-3.5 text-xs font-semibold text-white hover:bg-[#173B85]"
              >
                <Mic className="size-3.5" aria-hidden="true" />
                <span>
                  {micHardwareReady
                    ? t('onboarding.deviceCheck.recheckMic')
                    : t('onboarding.deviceCheck.checkMic')}
                </span>
              </button>
              {isPreviewMode && !microphoneReady && (
                <button
                  type="button"
                  onClick={() => setDeviceReadiness({ microphoneReady: true })}
                  className="h-9 rounded-lg border border-[var(--ob-border)] bg-white px-3 text-xs font-semibold text-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
                >
                  {t('onboarding.deviceCheck.previewSimulateReady')}
                </button>
              )}
            </div>
          </OnboardingCard>

          {/* Full-Screen Sharing Card */}
          <OnboardingCard className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-[15px] font-bold text-[var(--ob-navy)]">
                <Monitor className="size-4 text-[var(--ob-blue-700)]" aria-hidden="true" />
                <span>{t('onboarding.deviceCheck.screenTitle')}</span>
              </h2>
              <OnboardingChip
                tone={screenReady ? 'green' : !screenSupported || screen.status === 'failed' ? 'amber' : 'grey'}
              >
                ●{' '}
                {screenReady
                  ? t('onboarding.deviceCheck.screenReady')
                  : !screenSupported
                    ? t('onboarding.deviceCheck.screenUnsupported')
                    : t('onboarding.deviceCheck.notTested')}
              </OnboardingChip>
            </div>

            <p className="mt-2 text-[12px] text-[var(--ob-slate-500)]">
              {screenSupported
                ? t('onboarding.deviceCheck.screenHint')
                : t('onboarding.deviceCheck.screenUnsupportedHint')}
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[var(--ob-chip-blue)] px-3 py-2.5">
              <span className="flex items-center gap-2 text-[12px] font-semibold text-[var(--ob-navy)]">
                <Monitor className="size-4 text-[var(--ob-blue-700)]" aria-hidden="true" />
                <span>
                  {screenReady
                    ? t('onboarding.deviceCheck.displayReadyLabel')
                    : t('onboarding.deviceCheck.noScreenShared')}
                </span>
              </span>

              <div className="flex items-center gap-2">
                {screenSupported && (
                  <button
                    type="button"
                    onClick={() => void shareScreen()}
                    className="rounded-lg bg-white px-3 py-1.5 text-[11px] font-semibold text-[var(--ob-blue-700)] shadow-xs hover:bg-[var(--ob-page)]"
                  >
                    {screenHardwareReady
                      ? t('onboarding.deviceCheck.changeScreen')
                      : t('onboarding.deviceCheck.shareScreenBtn')}
                  </button>
                )}
                {isPreviewMode && !screenReady && (
                  <button
                    type="button"
                    onClick={() => setDeviceReadiness({ screenShareReady: true })}
                    className="rounded-lg border border-[var(--ob-border)] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[var(--ob-blue-700)]"
                  >
                    {t('onboarding.deviceCheck.previewSimulateReady')}
                  </button>
                )}
              </div>
            </div>
          </OnboardingCard>
        </div>
      </div>

      {/* Requirements Strip */}
      <OnboardingCard className="mt-5 px-5 py-3.5">
        <p className="flex items-center gap-2 text-[12.5px] font-bold text-[var(--ob-navy)]">
          <ClipboardList className="size-4 text-[var(--ob-blue-700)]" aria-hidden="true" />
          <span>{t('onboarding.deviceCheck.requirementsTitle')}</span>
        </p>
        <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-[12px]">
          {[
            { ready: cameraReady, key: 'onboarding.deviceCheck.cameraReady' },
            { ready: microphoneReady, key: 'onboarding.deviceCheck.micReady' },
            { ready: screenReady, key: 'onboarding.deviceCheck.screenActive' },
          ].map((req) => (
            <span
              key={req.key}
              className={cn(
                'flex items-center gap-1.5 font-medium',
                req.ready ? 'text-[var(--ob-green-700)]' : 'text-[var(--ob-slate-400)]',
              )}
            >
              <Check className="size-3.5 stroke-[2.6]" aria-hidden="true" />
              <span>{t(req.key)}</span>
            </span>
          ))}
        </div>
      </OnboardingCard>

      {/* Stacked Action Buttons */}
      <div className="mt-5 space-y-3">
        <button
          type="button"
          disabled={!allReady}
          onClick={() => goToScreen('interview-prep')}
          className={cn(
            'flex h-12 w-full items-center justify-center gap-2.5 rounded-[12px] text-[14px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ob-blue-700)]',
            allReady
              ? 'bg-[var(--ob-blue-700)] text-white hover:bg-[#173B85]'
              : 'cursor-not-allowed bg-[var(--ob-border)] text-[var(--ob-slate-400)]',
          )}
        >
          <span>{t('onboarding.deviceCheck.continueToPrep')}</span>
          <span
            aria-hidden="true"
            className={cn(
              'grid size-5 place-items-center rounded-full',
              allReady ? 'bg-white/20 text-white' : 'bg-[var(--ob-slate-400)]/20 text-[var(--ob-slate-400)]',
            )}
          >
            <Play className="size-2.5 fill-current" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => goToScreen('payment-success')}
          className="h-12 w-full rounded-[12px] border border-[var(--ob-border)] bg-white text-[14px] font-semibold text-[var(--ob-navy)] transition hover:bg-[#F8FAFC]"
        >
          {t('onboarding.common.back')}
        </button>
      </div>
    </OnboardingFrame>
  );
}
