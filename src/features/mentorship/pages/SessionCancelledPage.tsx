import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CalendarPlus,
  CalendarX2,
  Check,
  Clock,
  Info,
  Quote,
  RotateCcw,
} from 'lucide-react';

import { ROUTES } from '@/app/routes';
import { Badge, Card } from '@/shared/components/ui';
import {
  MentorAvatar,
  MentorshipNotice,
  MentorshipPrimaryButton,
} from '@/features/mentorship/components/MentorshipParts';
import { useMentorship } from '@/features/mentorship/context/MentorshipContext';

export const SessionCancelledPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { getSessionById, balance, trackName } = useMentorship();

  const session = getSessionById(id ?? '');

  if (!session || session.status !== 'Cancelled') {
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

  const isLate = session.isLateCancellation;
  const resolvedTrack = session.trackName || trackName || 'Frontend Development';
  const total = balance?.total ?? 6;
  const remaining = balance?.remaining ?? (isLate ? 3 : 4);
  const pct = total ? Math.min(100, (remaining / total) * 100) : 0;

  return (
    <div className="space-y-7 pb-8">
      {/* Centered Header Block */}
      <div className="flex flex-col items-center space-y-3 pt-2 text-center">
        <div className="relative flex size-14 items-center justify-center rounded-2xl bg-[var(--ms-primary)] text-white shadow-[var(--ms-shadow-elevated)]">
          <CalendarX2 className="size-6" aria-hidden="true" />
          {isLate ? (
            <span
              aria-hidden="true"
              className="absolute -bottom-1 -end-1 flex size-5 items-center justify-center rounded-full border-2 border-white bg-warning text-white"
            >
              <Clock className="size-3" />
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="absolute -bottom-1 -end-1 flex size-5 items-center justify-center rounded-full border-2 border-white bg-success text-white"
            >
              <Check className="size-3 stroke-[3]" />
            </span>
          )}
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ms-ink)] sm:text-[32px]">
          {t('mentorship.cancelled.title')}
        </h1>

        <p className="max-w-md text-xs text-[var(--ms-muted)] sm:text-sm">
          {t(isLate ? 'mentorship.cancelled.lateSub' : 'mentorship.cancelled.standardSub')}
        </p>

        {isLate ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-warning/25 bg-warning-soft px-4 py-1.5 text-xs font-semibold text-warning">
            <AlertTriangle className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{t('mentorship.cancelled.latePill')}</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-full border border-success/25 bg-success-soft px-4 py-1.5 text-xs font-semibold text-success">
            <Check className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{t('mentorship.cancelled.standardPill')}</span>
          </div>
        )}
      </div>

      {/* 2-Column Details + Balance */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <Card
          padded={false}
          className="space-y-5 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-6 shadow-[var(--ms-shadow-card)] lg:col-span-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ms-border-soft)] pb-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--ms-ink)]">
              <Calendar className="size-4 text-[var(--ms-primary)]" aria-hidden="true" />
              <span>{t('mentorship.cancelled.cardTitle')}</span>
            </div>
            <Badge tone={isLate ? 'warning' : 'neutral'}>
              {t(isLate ? 'mentorship.cancelled.lateBadge' : 'mentorship.cancelled.standardBadge')}
            </Badge>
          </div>

          <div className="flex items-center gap-3.5 border-b border-[var(--ms-border-soft)] pb-4">
            <MentorAvatar
              name={session.mentorName}
              avatarUrl={session.mentorAvatarUrl}
              className="size-12 rounded-xl text-sm"
            />
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-bold text-[var(--ms-ink)]">
                  <bdi>{session.mentorName}</bdi>
                </h2>
                <Badge tone="brand">{resolvedTrack}</Badge>
              </div>
              {session.mentorTitle && (
                <p className="text-xs text-[var(--ms-muted)]">
                  <bdi>{session.mentorTitle}</bdi>
                </p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--ms-surface-muted)] text-[var(--ms-primary)]">
              <Calendar className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                {t('mentorship.cancelled.originalSchedule')}
              </p>
              <p className="mt-1 text-xs font-bold text-[var(--ms-ink)]">
                {session.fullDate} • {session.time} ({session.duration})
              </p>
            </div>
          </div>

          {session.topic && (
            <div className="flex items-start gap-3 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-4">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[var(--ms-surface)] text-[var(--ms-primary)] shadow-2xs">
                <Quote className="size-3.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                  {t('mentorship.common.discussionTopicLabel')}
                </p>
                <p className="mt-1 text-xs font-bold text-[var(--ms-ink)]">
                  <bdi>“{session.topic}”</bdi>
                </p>
              </div>
            </div>
          )}
        </Card>

        {/* Right Balance Column */}
        <aside className="lg:col-span-4">
          <Card
            padded={false}
            className="space-y-4 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)]"
          >
            <div className="flex items-center justify-between text-xs font-bold text-[var(--ms-ink)]">
              <span className="inline-flex items-center gap-2">
                <Calendar className="size-4 text-[var(--ms-muted)]" aria-hidden="true" />
                <span>{t('mentorship.common.mentorshipBalance')}</span>
              </span>
              <Info className="size-3.5 text-[var(--ms-subtle)]" aria-hidden="true" />
            </div>

            <p className="text-xl font-extrabold text-[var(--ms-ink)]">
              {t('mentorship.common.sessionsRemainingCount', { remaining })}
            </p>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--ms-border-soft)]">
              <div
                className="h-full rounded-full bg-[var(--ms-primary)]"
                style={{ width: `${pct}%` }}
              />
            </div>

            {isLate ? (
              <div className="flex items-center gap-2 rounded-xl border border-warning/25 bg-warning-soft px-3.5 py-2.5 text-xs font-semibold text-warning">
                <AlertTriangle className="size-4 shrink-0" aria-hidden="true" />
                <span>{t('mentorship.cancelled.lateRow')}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-success/25 bg-success-soft px-3.5 py-2.5 text-xs font-semibold text-success">
                <RotateCcw className="size-4 shrink-0" aria-hidden="true" />
                <span>{t('mentorship.cancelled.standardRow')}</span>
              </div>
            )}

            <p className="text-[11px] leading-relaxed text-[var(--ms-muted)]">
              {t(isLate ? 'mentorship.cancelled.lateNote' : 'mentorship.cancelled.standardNote')}
            </p>

            <div className="space-y-2 pt-1">
              <MentorshipPrimaryButton
                onClick={() => navigate(ROUTES.mentorship)}
                leftIcon={<ArrowLeft className="size-4 rtl:rotate-180" />}
                className="w-full !h-11 !text-xs"
              >
                {t('mentorship.cancelled.backToMentorship')}
              </MentorshipPrimaryButton>

              <Link
                to={ROUTES.mentorshipMentors}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-[10px] border border-[var(--ms-border)] bg-[var(--ms-surface)] text-xs font-semibold text-[var(--ms-ink)] transition hover:bg-[var(--ms-surface-muted)]"
              >
                <CalendarPlus className="size-3.5" aria-hidden="true" />
                <span>{t('mentorship.cancelled.bookAnother')}</span>
              </Link>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
};

export default SessionCancelledPage;
