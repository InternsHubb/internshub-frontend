import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Mic, RotateCcw, Video } from 'lucide-react';
import { Modal } from '@/shared/components/ui';
import { cn } from '@/shared/utils/cn';
import { InterviewerAvatar3D } from '@/features/onboarding/ai-interviewer';
import { OnboardingLogo } from '@/features/onboarding/components/shell/OnboardingShell';
import { INTERVIEW_SCRIPTS_BY_TRACK } from '@/features/onboarding/data/interview.mock';
import { useOnboarding } from '@/features/onboarding/store/onboarding.store';
import type { InterviewTranscriptItem } from '@/features/onboarding/types/onboarding.types';

const ANSWER_SECONDS = 120;

function formatClock(totalSeconds: number): string {
  const m = Math.floor(Math.max(0, totalSeconds) / 60);
  const s = Math.max(0, totalSeconds) % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function AIInterviewScreen() {
  const { t } = useTranslation();
  const { state, service, tracks, recordInterviewCompletion, goToScreen } = useOnboarding();

  const primaryTrack = tracks.find((tr) => tr.id === state.selectedTrackIds[0]) ?? tracks[0];
  const questions = useMemo(
    () => INTERVIEW_SCRIPTS_BY_TRACK[primaryTrack.id] ?? INTERVIEW_SCRIPTS_BY_TRACK.frontend,
    [primaryTrack.id],
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answerText, setAnswerText] = useState('');
  const [transcripts, setTranscripts] = useState<InterviewTranscriptItem[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(ANSWER_SECONDS);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [interviewerSpeaking, setInterviewerSpeaking] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [endDialogOpen, setEndDialogOpen] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [pulseSeed, setPulseSeed] = useState(0);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeQuestion = questions[currentIdx] ?? questions[0];

  // Try attaching camera preview safely without breaking headless/denied browsers
  useEffect(() => {
    let active = true;
    let streamRef: MediaStream | null = null;
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      void navigator.mediaDevices
        .getUserMedia({ video: true, audio: false })
        .then((stream) => {
          if (!active) {
            stream.getTracks().forEach((tr) => tr.stop());
            return;
          }
          streamRef = stream;
          setCameraStream(stream);
        })
        .catch(() => {
          // Graceful fallback card shown when camera is unavailable
        });
    }
    return () => {
      active = false;
      streamRef?.getTracks().forEach((tr) => tr.stop());
    };
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [cameraStream]);

  // Set default preview transcript hint cleanly per question
  useEffect(() => {
    setAnswerText(t(activeQuestion.sampleAnswerKey, activeQuestion.defaultSampleAnswer));
    setSecondsLeft(ANSWER_SECONDS);
    setInterviewerSpeaking(true);
    const speakTimer = window.setTimeout(() => setInterviewerSpeaking(false), 3000);
    return () => window.clearTimeout(speakTimer);
  }, [activeQuestion, t]);

  // Countdown + elapsed clock + bar pulse animation
  useEffect(() => {
    const interval = window.setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      setSecondsLeft((s) => Math.max(0, s - 1));
      setPulseSeed((p) => (p + 1) % 100);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const submitAllAndFinish = useCallback(
    async (items: InterviewTranscriptItem[]) => {
      if (submitting) return;
      setSubmitting(true);
      setSubmitError(null);
      try {
        const result = await service.submitInterviewSession({
          packageId: state.selectedPackageId,
          trackId: primaryTrack.id,
          transcripts: items,
        });
        recordInterviewCompletion(items, result);
      } catch {
        setSubmitError(t('onboarding.aiInterview.submitError'));
        setSubmitting(false);
      }
    },
    [
      primaryTrack.id,
      recordInterviewCompletion,
      service,
      state.selectedPackageId,
      submitting,
      t,
    ],
  );

  const handleDoneQuestion = useCallback(() => {
    const recorded: InterviewTranscriptItem = {
      questionIndex: activeQuestion.index,
      questionText: t(activeQuestion.promptKey, activeQuestion.defaultPrompt),
      answerText: answerText.trim() || t('onboarding.aiInterview.noTypedResponse'),
      durationSeconds: ANSWER_SECONDS - secondsLeft,
      answeredAt: new Date().toISOString(),
    };
    const nextList = [...transcripts, recorded];
    setTranscripts(nextList);

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((idx) => idx + 1);
    } else {
      void submitAllAndFinish(nextList);
    }
  }, [
    activeQuestion,
    answerText,
    currentIdx,
    questions.length,
    secondsLeft,
    submitAllAndFinish,
    t,
    transcripts,
  ]);

  // Auto-advance when per-question timer reaches 0
  useEffect(() => {
    if (secondsLeft === 0 && !submitting) {
      handleDoneQuestion();
    }
  }, [handleDoneQuestion, secondsLeft, submitting]);

  const headerProgressPct = Math.round(((currentIdx + 1) / questions.length) * 100);
  const timerPct = Math.round((secondsLeft / ANSWER_SECONDS) * 100);

  return (
    <div className="onboarding-app onboarding-interview-stage flex min-h-screen flex-col px-4 py-5 text-white sm:px-8 lg:px-10">
      {/* Top Bar */}
      <header className="mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <OnboardingLogo inverse />
          <span dir="ltr" className="text-[16px] font-extrabold">
            Interns HUB
          </span>
        </div>

        <div className="order-last w-full max-w-[420px] text-center lg:order-none">
          <p className="text-[13px] font-semibold text-white/90">
            {t('onboarding.aiInterview.questionProgressHeader', {
              index: currentIdx + 1,
              total: questions.length,
              track: t(primaryTrack.nameKey),
            })}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-[var(--ob-mint-300)] transition-[width] duration-300"
              style={{ width: `${headerProgressPct}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold">
            <span className="size-2 rounded-full bg-[var(--ob-red-500)]" aria-hidden="true" />
            <span>{t('onboarding.aiInterview.recBadge')}</span>
          </span>
          <span
            dir="ltr"
            className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold"
          >
            {formatClock(elapsedSeconds)}
          </span>
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold">
            {t('onboarding.aiInterview.attemptBadge', {
              current: Math.min(state.attemptsUsed + 1, state.maxAttempts),
              max: state.maxAttempts,
            })}
          </span>
        </div>
      </header>

      {/* Preview Mode Simulation Banner */}
      <div className="mx-auto mt-3 w-full max-w-[1360px] rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-center text-xs text-white/85">
        {t('onboarding.aiInterview.previewSimulationBanner')}
      </div>

      {/* Main 2-Column Stage */}
      <main className="mx-auto mt-5 grid w-full max-w-[1360px] flex-1 grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        {/* Left: Interviewer + Question + Answer */}
        <div className="flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-b from-[#EAF3FB] to-[#D8E9F5] px-6 pt-4 text-[var(--ob-blue-700)]">
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-2 text-[11px] font-semibold">
                <span className="flex items-end gap-0.5" aria-hidden="true">
                  {[6, 10, 14, 10, 6].map((h, i) => (
                    <span
                      key={i}
                      className="w-0.5 rounded-sm bg-[var(--ob-blue-700)] transition-all"
                      style={{
                        height: interviewerSpeaking ? h + ((pulseSeed + i) % 5) : 5,
                      }}
                    />
                  ))}
                </span>
                <span>
                  {interviewerSpeaking
                    ? t('onboarding.aiInterview.interviewerSpeaking')
                    : t('onboarding.aiInterview.interviewerListening')}
                </span>
              </p>
              <span className="text-[11px] font-semibold text-[var(--ob-slate-500)]">
                {activeQuestion.topicKey}
              </span>
            </div>

            <div className="relative mx-auto mt-2 flex h-[260px] w-full max-w-[380px] items-center justify-center sm:h-[310px]">
              <Suspense
                fallback={
                  <img
                    src="/models/interviewer_poster.webp"
                    alt={t('onboarding.aiInterview.interviewerAlt')}
                    className="h-full w-auto object-contain"
                  />
                }
              >
                <InterviewerAvatar3D
                  state={interviewerSpeaking ? 'SPEAKING' : 'LISTENING'}
                  speakingWithoutAudio={interviewerSpeaking}
                  fallback={
                    <img
                      src="/models/interviewer_poster.webp"
                      alt={t('onboarding.aiInterview.interviewerAlt')}
                      className="h-full w-auto object-contain"
                    />
                  }
                />
              </Suspense>
            </div>
          </div>

          {/* Question Card */}
          <div className="rounded-[16px] bg-[var(--ob-navy)]/90 px-5 py-4 shadow-md">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--ob-mint-300)]">
              {t('onboarding.aiInterview.questionLabel', { index: currentIdx + 1 })}
            </p>
            <p className="mt-1.5 text-[16px] font-semibold leading-7 text-white sm:text-[18px]">
              {t(activeQuestion.promptKey, activeQuestion.defaultPrompt)}
            </p>
          </div>

          {/* Answer / Fallback Notes Box */}
          <div className="rounded-[16px] bg-[#12244F]/85 px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="ai-interview-answer"
                className="flex items-center gap-2 text-[11px] font-bold text-[var(--ob-mint-300)]"
              >
                <Mic className="size-3.5" aria-hidden="true" />
                <span>{t('onboarding.aiInterview.yourAnswerLabel')}</span>
              </label>
              <span className="text-[10.5px] text-white/60">
                {t('onboarding.aiInterview.speechFallbackNote')}
              </span>
            </div>
            <textarea
              id="ai-interview-answer"
              rows={3}
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              placeholder={t('onboarding.aiInterview.answerPlaceholder')}
              className="mt-2 w-full resize-none rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-[14px] leading-6 text-white outline-none placeholder:text-white/45 focus:border-[var(--ob-mint-300)]"
            />
          </div>
        </div>

        {/* Right Column: Camera Preview + Timing + Controls */}
        <div className="flex flex-col gap-4">
          <div className="rounded-[16px] bg-white p-3 text-[var(--ob-navy)] shadow-md">
            <div className="relative h-[180px] w-full overflow-hidden rounded-xl bg-[var(--ob-navy)]">
              {cameraStream ? (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className="h-full w-full -scale-x-100 object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 px-4 text-center text-white/75">
                  <Video className="size-6 text-white/60" aria-hidden="true" />
                  <span className="text-xs font-medium">
                    {t('onboarding.aiInterview.cameraFallbackLabel')}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[10px] font-semibold text-[#475569]">
                <span
                  className={cn(
                    'size-1.5 rounded-full',
                    cameraStream ? 'bg-[var(--ob-green-600)]' : 'bg-[var(--ob-slate-400)]',
                  )}
                  aria-hidden="true"
                />
                <span>
                  {cameraStream
                    ? t('onboarding.aiInterview.cameraOn')
                    : t('onboarding.aiInterview.cameraPreviewMode')}
                </span>
              </span>
              <span className="flex items-end gap-0.5" aria-hidden="true">
                {[4, 8, 12, 8, 4].map((h, i) => (
                  <span
                    key={i}
                    className="w-0.5 rounded-sm bg-[var(--ob-green-600)]"
                    style={{ height: h + ((pulseSeed + i) % 4) }}
                  />
                ))}
              </span>
            </div>
          </div>

          {/* Timing Card */}
          <div className="rounded-[16px] bg-white px-5 py-4 text-[var(--ob-navy)] shadow-md">
            <p className="text-[11px] font-semibold text-[var(--ob-slate-500)]">
              {t('onboarding.aiInterview.timeLeftLabel')}
            </p>
            <p dir="ltr" className="mt-1 text-[28px] font-extrabold leading-none">
              {formatClock(secondsLeft)}{' '}
              <span className="text-[12px] font-semibold text-[var(--ob-slate-400)]">
                {t('onboarding.aiInterview.ofTotalTime', { total: formatClock(ANSWER_SECONDS) })}
              </span>
            </p>

            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--ob-border)]">
              <div
                className="h-full rounded-full bg-[var(--ob-blue-700)] transition-[width] duration-500"
                style={{ width: `${timerPct}%` }}
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setInterviewerSpeaking(true)}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[var(--ob-blue-700)] bg-white text-[12px] font-semibold text-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                <span>{t('onboarding.aiInterview.repeatQuestion')}</span>
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={handleDoneQuestion}
                className="h-10 rounded-lg bg-[var(--ob-blue-700)] text-[12px] font-semibold text-white transition hover:bg-[#173B85] disabled:opacity-60"
              >
                {submitting
                  ? t('onboarding.aiInterview.submitting')
                  : currentIdx + 1 < questions.length
                    ? t('onboarding.aiInterview.doneNext')
                    : t('onboarding.aiInterview.finishSubmit')}
              </button>
            </div>
          </div>

          {/* Progress Dots */}
          <div>
            <div className="flex items-center gap-1.5">
              {questions.map((q, idx) => (
                <span
                  key={q.index}
                  className={cn(
                    'h-1.5 flex-1 rounded-full',
                    idx <= currentIdx ? 'bg-[var(--ob-mint-300)]' : 'bg-white/25',
                  )}
                />
              ))}
            </div>
            <p className="mt-2 text-center text-[11px] text-white/75">
              {t('onboarding.aiInterview.autoSaveFootnote', {
                current: currentIdx + 1,
                total: questions.length,
              })}
            </p>
          </div>

          {submitError && (
            <p role="alert" className="rounded-xl bg-[var(--ob-red-100)] px-3 py-2 text-xs font-semibold text-[var(--ob-red-700)]">
              {submitError}
            </p>
          )}
        </div>
      </main>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => setEndDialogOpen(true)}
          className="h-10 rounded-full bg-[var(--ob-red-500)] px-7 text-[13px] font-semibold text-white shadow-lg transition hover:bg-[#DC2626]"
        >
          {t('onboarding.aiInterview.endInterview')}
        </button>
      </div>

      {/* End Interview Confirmation Dialog */}
      <Modal
        open={endDialogOpen}
        onOpenChange={setEndDialogOpen}
        title={t('onboarding.aiInterview.endDialog.title')}
        description={t('onboarding.aiInterview.endDialog.body')}
        closeLabel={t('onboarding.common.close')}
        className="max-w-[420px]"
        footer={
          <>
            <button
              type="button"
              onClick={() => setEndDialogOpen(false)}
              className="h-10 rounded-[10px] border border-[var(--ob-border)] bg-white px-4 text-xs font-semibold text-[var(--ob-navy)]"
            >
              {t('onboarding.aiInterview.endDialog.keepGoing')}
            </button>
            <button
              type="button"
              onClick={() => {
                setEndDialogOpen(false);
                goToScreen('interview-prep');
              }}
              className="h-10 rounded-[10px] bg-[var(--ob-red-500)] px-4 text-xs font-semibold text-white"
            >
              {t('onboarding.aiInterview.endInterview')}
            </button>
          </>
        }
      >
        <p className="text-xs text-[var(--ob-slate-500)]">
          {t('onboarding.aiInterview.endDialog.hint')}
        </p>
      </Modal>
    </div>
  );
}
