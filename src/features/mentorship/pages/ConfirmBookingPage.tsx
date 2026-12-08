import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Calendar,
  CalendarCheck2,
  Check,
  Clock,
  Globe,
  Hourglass,
  Info,
  Lock,
  Quote,
} from 'lucide-react';

import { ROUTES } from '@/app/routes';
import { BackendError, getBackendErrorKey } from '@/backend';
import { Badge, Card } from '@/shared/components/ui';
import {
  ActionError,
  getShortTimezoneLabel,
  MentorAvatar,
  MentorshipNotice,
  MentorshipPrimaryButton,
} from '@/features/mentorship/components/MentorshipParts';
import { useMentorship } from '@/features/mentorship/context/MentorshipContext';
import type { BookingDraft } from '@/features/mentorship/types/mentorship';

function bookingErrorKey(error: unknown): string {
  if (error instanceof BackendError && error.status === 409) return 'mentorship.live.slotTaken';
  return getBackendErrorKey(error);
}

export const ConfirmBookingPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { draft, balance, trackName, confirmBooking } = useMentorship();

  const [isBooking, setIsBooking] = useState(false);
  const [errorKey, setErrorKey] = useState<string | null>(null);

  const activeDraft =
    draft ?? (location.state as { draft?: BookingDraft } | null)?.draft ?? null;

  if (!activeDraft) {
    return (
      <MentorshipNotice
        title={t('mentorship.confirm.noDraftTitle')}
        description={t('mentorship.confirm.noDraftBody')}
      >
        <Link
          to={ROUTES.mentorshipMentors}
          className="inline-flex h-10 items-center rounded-[10px] bg-[var(--ms-primary)] px-5 text-xs font-bold text-white"
        >
          {t('mentorship.confirm.returnToMentors')}
        </Link>
      </MentorshipNotice>
    );
  }

  const handleConfirm = async () => {
    setIsBooking(true);
    setErrorKey(null);
    try {
      const session = await confirmBooking(activeDraft);
      navigate(ROUTES.mentorshipBookingSuccess, {
        state: { sessionId: session.id, session },
      });
    } catch (error) {
      setErrorKey(bookingErrorKey(error));
      setIsBooking(false);
    }
  };

  const total = balance?.total ?? 6;
  const remainingNow = balance?.remaining ?? 4;
  const remainingAfter = Math.max(0, remainingNow - 1);
  const usedAfter = Math.min(total, total - remainingAfter);
  const usedPct = total ? Math.round((usedAfter / total) * 100) : 0;
  const hasNoSessionsLeft = balance !== null && balance.remaining === 0;
  const resolvedTrack = activeDraft.mentor.trackNames[0] ?? trackName ?? 'Frontend Development';
  const shortTimezone = getShortTimezoneLabel();

  return (
    <div className="mentorship-confirmation space-y-6 pb-8">
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ms-ink)] sm:text-[32px]">
            {t('mentorship.confirm.title')}
          </h1>
          <p className="text-xs text-[var(--ms-muted)] sm:text-sm">
            {t('mentorship.confirm.subtitle')}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="hidden size-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--ms-primary)] text-white shadow-[var(--ms-shadow-card)] sm:flex"
        >
          <CalendarCheck2 className="size-5" />
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Summary Card */}
        <Card
          padded={false}
          className="space-y-6 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-6 shadow-[var(--ms-shadow-card)] lg:col-span-8"
        >
          {/* Mentor Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--ms-border-soft)] pb-5">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-[var(--ms-surface-tint)] p-1 ring-2 ring-[var(--ms-primary)]/20">
                <MentorAvatar
                  name={activeDraft.mentor.name}
                  avatarUrl={activeDraft.mentor.avatarUrl}
                  online
                  className="size-12 rounded-full text-sm"
                />
              </div>
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-bold text-[var(--ms-ink)]">
                    <bdi>{activeDraft.mentor.name}</bdi>
                  </h2>
                  <Badge tone="success">{t('mentorship.booking.available')}</Badge>
                </div>
                {activeDraft.mentor.title && (
                  <p className="text-xs text-[var(--ms-muted)]">
                    <bdi>{activeDraft.mentor.title}</bdi>
                  </p>
                )}
              </div>
            </div>

            <Badge tone="brand">{resolvedTrack}</Badge>
          </div>

          {/* Section Title */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ms-subtle)]">
              {t('mentorship.confirm.sessionDetails')}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-success">
              <Check className="size-3.5" aria-hidden="true" />
              <span>{t('mentorship.confirm.instantConfirmation')}</span>
            </span>
          </div>

          {/* 2x2 Detail Tiles */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-3.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--ms-surface)] text-[var(--ms-primary)] shadow-2xs">
                <Calendar className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                  {t('mentorship.confirm.dateLabel')}
                </p>
                <p className="truncate text-xs font-bold text-[var(--ms-ink)]">
                  {activeDraft.slot.date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-3.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--ms-surface)] text-[var(--ms-primary)] shadow-2xs">
                <Clock className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                  {t('mentorship.confirm.timeLabel')}
                </p>
                <p className="truncate text-xs font-bold text-[var(--ms-ink)]">
                  {activeDraft.slot.time}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-3.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--ms-surface)] text-[var(--ms-primary)] shadow-2xs">
                <Hourglass className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                  {t('mentorship.confirm.durationLabel')}
                </p>
                <p className="truncate text-xs font-bold text-[var(--ms-ink)]">
                  {t('mentorship.common.minutesFull', { count: activeDraft.durationMinutes })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-3.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--ms-surface)] text-[var(--ms-primary)] shadow-2xs">
                <Globe className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                  {t('mentorship.confirm.timezoneLabel')}
                </p>
                <p className="truncate text-xs font-bold text-[var(--ms-ink)]">{shortTimezone}</p>
              </div>
            </div>
          </div>

          {/* Read-Only Discussion Topic */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ms-subtle)]">
                {t('mentorship.common.discussionTopicLabel')}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ms-muted)]">
                <Lock className="size-3" aria-hidden="true" />
                <span>{t('mentorship.confirm.readOnlyHint')}</span>
              </span>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-4">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[var(--ms-surface)] text-[var(--ms-primary)] shadow-2xs">
                <Quote className="size-3.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold text-[var(--ms-ink)]">
                  <bdi>“{activeDraft.topic}”</bdi>
                </p>
                <p className="mt-1 text-[11px] text-[var(--ms-muted)]">
                  {t('mentorship.confirm.topicSharedNote')}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Right Balance + Confirm Actions */}
        <aside className="space-y-4 lg:col-span-4">
          <Card
            padded={false}
            className="space-y-4 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)]"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[var(--ms-ink)]">
                {t('mentorship.common.mentorshipBalance')}
              </span>
              <Calendar className="size-4 text-[var(--ms-muted)]" aria-hidden="true" />
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--ms-border-tint)] bg-[var(--ms-surface-tint)] p-3.5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--ms-surface)] text-base font-extrabold text-[var(--ms-primary)] shadow-2xs">
                {remainingAfter}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[var(--ms-ink)]">
                  {t('mentorship.common.sessionsRemainingCount', { remaining: remainingAfter })}
                </p>
                <p className="text-[11px] text-[var(--ms-muted)]">
                  {t('mentorship.confirm.afterBooking')}
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--ms-border-soft)]">
                <div
                  className="h-full rounded-full bg-[var(--ms-primary)] transition-all"
                  style={{ width: `${usedPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[var(--ms-muted)]">
                <span>
                  {t('mentorship.confirm.usedOfTotal', { used: usedAfter, total })}
                </span>
                <span className="font-semibold text-[var(--ms-ink-body)]">
                  {t('mentorship.confirm.percent', { percent: usedPct })}
                </span>
              </div>
            </div>

            {hasNoSessionsLeft && <ActionError messageKey="mentorship.live.noSessionsLeft" />}
            <ActionError messageKey={errorKey} />

            <div className="space-y-2.5 pt-1">
              <MentorshipPrimaryButton
                isLoading={isBooking}
                disabled={hasNoSessionsLeft}
                onClick={() => void handleConfirm()}
                rightIcon={<ArrowRight className="size-4 rtl:rotate-180" />}
                className="w-full !h-11 !text-xs"
              >
                {isBooking
                  ? t('mentorship.confirm.confirmingButton')
                  : t('mentorship.confirm.confirmButton')}
              </MentorshipPrimaryButton>

              <Link
                to={ROUTES.mentorshipBookSession.replace(':id', activeDraft.mentorId)}
                className="flex h-9 w-full items-center justify-center text-xs font-semibold text-[var(--ms-muted)] transition hover:text-[var(--ms-primary)]"
              >
                {t('mentorship.confirm.changeDateTime')}
              </Link>
            </div>
          </Card>
        </aside>
      </div>

      {/* Bottom Policy Note */}
      <div className="flex items-center gap-2.5 rounded-xl border border-[var(--ms-border)] bg-[var(--ms-surface-muted)] px-4 py-3 text-xs text-[var(--ms-muted)]">
        <Info className="size-4 shrink-0 text-[var(--ms-subtle)]" aria-hidden="true" />
        <p>{t('mentorship.common.cancellationPolicyNote')}</p>
      </div>
    </div>
  );
};

export default ConfirmBookingPage;
