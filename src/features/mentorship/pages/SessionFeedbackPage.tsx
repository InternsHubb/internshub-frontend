import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Info,
  Quote,
  ShieldCheck,
  Star,
} from 'lucide-react';

import { ROUTES } from '@/app/routes';
import { getBackendErrorKey } from '@/backend';
import { Badge, Card } from '@/shared/components/ui';
import {
  ActionError,
  MentorAvatar,
  MentorshipNotice,
  MentorshipPrimaryButton,
} from '@/features/mentorship/components/MentorshipParts';
import { useMentorship } from '@/features/mentorship/context/MentorshipContext';

export const SessionFeedbackPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { getSessionById, submitFeedback, trackName } = useMentorship();

  const session = getSessionById(id ?? '');
  const [hoveredStar, setHoveredStar] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorKey, setErrorKey] = useState<string | null>(null);

  const schema = useMemo(
    () =>
      z.object({
        rating: z
          .number()
          .min(1, t('mentorship.feedback.ratingRequired'))
          .max(5),
        comment: z.string().optional(),
      }),
    [t],
  );

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<{ rating: number; comment?: string }>({
    resolver: zodResolver(schema),
    defaultValues: { rating: 0, comment: '' },
  });

  if (!session || session.status !== 'Completed') {
    return (
      <MentorshipNotice title={t('mentorship.live.sessionNotFound')}>
        <Link
          to={ROUTES.mentorship}
          className="text-sm font-semibold text-[var(--ms-primary)] hover:underline"
        >
          {t('mentorship.common.backToMentorship')}
        </Link>
      </MentorshipNotice>
    );
  }

  const selectedRating = watch('rating');
  const activeRating = hoveredStar || selectedRating;
  const resolvedTrack = session.trackName || trackName || 'Frontend Development';
  const isDone = submitted || session.feedbackSubmitted;

  const onSubmit = async (values: { rating: number; comment?: string }) => {
    setIsSubmitting(true);
    setErrorKey(null);
    try {
      // PREVIEW: Local state submission; service stub records preview state when backend is disconnected.
      await submitFeedback({
        sessionId: session.id,
        rating: values.rating,
        comment: values.comment?.trim() || undefined,
      });
      setSubmitted(true);
    } catch (error) {
      setErrorKey(getBackendErrorKey(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-7 pb-8">
      {/* Centered Completed Header */}
      <div className="flex flex-col items-center space-y-3 pt-2 text-center">
        <div className="relative flex size-14 items-center justify-center rounded-2xl bg-[var(--ms-primary)] text-white shadow-[var(--ms-shadow-elevated)]">
          <CheckCircle2 className="size-6" aria-hidden="true" />
          <span
            aria-hidden="true"
            className="absolute -bottom-1 -end-1 flex size-5 items-center justify-center rounded-full border-2 border-white bg-success text-white"
          >
            <Check className="size-3 stroke-[3]" />
          </span>
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ms-ink)] sm:text-[32px]">
          {t('mentorship.feedback.title')}
        </h1>
        <p className="text-xs text-[var(--ms-muted)] sm:text-sm">
          {t('mentorship.feedback.subtitle')}
        </p>
      </div>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Feedback Form / Submitted Thank You */}
        <Card
          padded={false}
          className="rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-6 shadow-[var(--ms-shadow-card)] lg:col-span-8"
        >
          {isDone ? (
            <div className="flex flex-col items-center space-y-4 py-8 text-center">
              <div className="ms-glow-tile-success flex size-12 items-center justify-center rounded-2xl bg-success text-white">
                <Check className="size-6 stroke-[3]" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-extrabold text-[var(--ms-ink)]">
                {t('mentorship.feedback.submittedTitle')}
              </h2>
              <p className="max-w-md text-xs text-[var(--ms-muted)]">
                {t('mentorship.feedback.submittedBody')}
              </p>
              <MentorshipPrimaryButton onClick={() => navigate(ROUTES.mentorship)}>
                {t('mentorship.feedback.backToMentorship')}
              </MentorshipPrimaryButton>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <h2 className="text-lg font-extrabold text-[var(--ms-ink)]">
                  {t('mentorship.feedback.cardTitle')}
                </h2>
                <p className="mt-0.5 text-xs text-[var(--ms-muted)]">
                  {t('mentorship.feedback.cardSubtitle')}
                </p>
              </div>

              {/* Star Rating */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-[var(--ms-ink)]">
                  {t('mentorship.feedback.ratingLabel')}
                </p>
                <div className="flex items-center gap-2" role="radiogroup" aria-label={t('mentorship.feedback.ratingLabel')}>
                  {[1, 2, 3, 4, 5].map((star) => {
                    const filled = star <= activeRating;
                    const checked = selectedRating === star;
                    return (
                      <button
                        key={star}
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        aria-label={t('mentorship.feedback.starLabel', { star })}
                        onMouseEnter={() => setHoveredStar(star)}
                        onMouseLeave={() => setHoveredStar(0)}
                        onClick={() => setValue('rating', star, { shouldValidate: true })}
                        className="rounded-lg p-1 transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)]"
                      >
                        <Star
                          className={`size-7 transition-colors ${
                            filled
                              ? 'fill-warning text-warning'
                              : 'text-[var(--ms-subtle)] hover:text-[var(--ms-primary)]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-[var(--ms-muted)]">
                  {t('mentorship.feedback.ratingCaption')}
                </p>
                {errors.rating?.message && (
                  <p role="alert" className="text-xs font-medium text-danger">
                    {errors.rating.message}
                  </p>
                )}
              </div>

              {/* Thoughts Textarea */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="feedback-thoughts"
                    className="text-xs font-bold text-[var(--ms-ink)]"
                  >
                    {t('mentorship.feedback.thoughtsLabel')}
                  </label>
                  <Badge tone="neutral">{t('mentorship.feedback.optionalPill')}</Badge>
                </div>

                <textarea
                  id="feedback-thoughts"
                  rows={4}
                  placeholder={t('mentorship.feedback.thoughtsPlaceholder')}
                  className="w-full rounded-xl border border-[var(--ms-border)] bg-[var(--ms-surface-muted)] p-3.5 text-xs text-[var(--ms-ink)] placeholder:text-[var(--ms-subtle)] outline-none transition focus:border-[var(--ms-primary)] focus:bg-[var(--ms-surface)] focus:ring-2 focus:ring-[var(--ms-primary)]/15"
                  {...register('comment')}
                />

                <p className="flex items-center gap-1.5 text-[11px] text-[var(--ms-muted)]">
                  <Info className="size-3.5 text-[var(--ms-subtle)]" aria-hidden="true" />
                  <span>{t('mentorship.feedback.helpNote', { mentor: session.mentorName })}</span>
                </p>
              </div>

              <ActionError messageKey={errorKey} />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MentorshipPrimaryButton
                  type="submit"
                  isLoading={isSubmitting}
                  rightIcon={<ArrowRight className="size-4 rtl:rotate-180" />}
                  className="!h-11 !px-6 !text-xs"
                >
                  {isSubmitting
                    ? t('mentorship.feedback.submitting')
                    : t('mentorship.feedback.submit')}
                </MentorshipPrimaryButton>

                <Link
                  to={ROUTES.mentorship}
                  className="inline-flex h-11 items-center rounded-[10px] border border-[var(--ms-border)] bg-[var(--ms-surface)] px-5 text-xs font-semibold text-[var(--ms-ink)] transition hover:bg-[var(--ms-surface-muted)]"
                >
                  {t('mentorship.feedback.skip')}
                </Link>
              </div>
            </form>
          )}
        </Card>

        {/* Right Session Summary Card */}
        <aside className="lg:col-span-4">
          <Card
            padded={false}
            className="space-y-4 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--ms-border-soft)] pb-3.5">
              <span className="text-xs font-bold text-[var(--ms-ink)]">
                {t('mentorship.feedback.detailsTitle')}
              </span>
              <Badge tone="success">{t('mentorship.dashboard.statusCompleted')}</Badge>
            </div>

            <div className="flex items-center gap-3">
              <MentorAvatar
                name={session.mentorName}
                avatarUrl={session.mentorAvatarUrl}
                className="size-11 rounded-xl text-sm"
              />
              <div className="min-w-0 space-y-0.5">
                <h2 className="truncate text-sm font-bold text-[var(--ms-ink)]">
                  <bdi>{session.mentorName}</bdi>
                </h2>
                {session.mentorTitle && (
                  <p className="truncate text-[11px] text-[var(--ms-muted)]">
                    <bdi>{session.mentorTitle}</bdi>
                  </p>
                )}
                <Badge tone="brand">{resolvedTrack}</Badge>
              </div>
            </div>

            <div className="space-y-3 border-t border-[var(--ms-border-soft)] pt-3.5 text-xs">
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 size-3.5 shrink-0 text-[var(--ms-muted)]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-bold uppercase text-[var(--ms-subtle)]">
                    {t('mentorship.success.dateLabel')}
                  </p>
                  <p className="font-semibold text-[var(--ms-ink)]">{session.fullDate}</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-3.5 shrink-0 text-[var(--ms-muted)]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-bold uppercase text-[var(--ms-subtle)]">
                    {t('mentorship.confirm.timeLabel')} & {t('mentorship.confirm.durationLabel')}
                  </p>
                  <p className="font-semibold text-[var(--ms-ink)]">
                    {session.time} ({session.duration})
                  </p>
                </div>
              </div>
            </div>

            {session.topic && (
              <div className="flex items-start gap-2.5 rounded-xl bg-[var(--ms-surface-muted)] p-3.5 text-xs">
                <Quote className="mt-0.5 size-3.5 shrink-0 text-[var(--ms-primary)]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-bold uppercase text-[var(--ms-subtle)]">
                    {t('mentorship.common.discussionTopicLabel')}
                  </p>
                  <p className="mt-0.5 font-semibold text-[var(--ms-ink)]">
                    <bdi>“{session.topic}”</bdi>
                  </p>
                </div>
              </div>
            )}

            <p className="flex items-center gap-2 border-t border-[var(--ms-border-soft)] pt-3 text-[11px] text-[var(--ms-muted)]">
              <ShieldCheck className="size-3.5 shrink-0 text-[var(--ms-subtle)]" aria-hidden="true" />
              <span>{t('mentorship.feedback.completedNote')}</span>
            </p>
          </Card>
        </aside>
      </div>
    </div>
  );
};

export default SessionFeedbackPage;
