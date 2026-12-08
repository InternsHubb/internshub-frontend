import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCheck,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Hourglass,
  Info,
  Link2,
  Quote,
} from 'lucide-react';

import { ROUTES } from '@/app/routes';
import { Badge, Card } from '@/shared/components/ui';
import { copyTextToClipboard } from '@/shared/utils';
import {
  getShortTimezoneLabel,
  MentorAvatar,
  MentorshipNotice,
  MentorshipPrimaryButton,
} from '@/features/mentorship/components/MentorshipParts';
import { useMentorship } from '@/features/mentorship/context/MentorshipContext';
import type { MentorshipSession } from '@/features/mentorship/types/mentorship';

export const BookingSuccessPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { getSessionById, balance, trackName } = useMentorship();

  const navState = location.state as { sessionId?: string; session?: MentorshipSession } | null;
  const session =
    getSessionById(navState?.sessionId ?? '') ?? navState?.session ?? null;

  const [copied, setCopied] = useState(false);

  if (!session) {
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

  const handleCopyLink = async () => {
    if (!session.meetingUrl) return;
    if (await copyTextToClipboard(session.meetingUrl)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const total = balance?.total ?? 6;
  const remaining = balance?.remaining ?? 3;
  const pct = total ? Math.min(100, (remaining / total) * 100) : 0;
  const resolvedTrack = session.trackName || trackName || 'Frontend Development';
  const shortTimezone = getShortTimezoneLabel();

  return (
    <div className="mentorship-success space-y-7 pb-8">
      {/* Centered Success Icon & Heading */}
      <div className="flex flex-col items-center space-y-3 pt-2 text-center">
        <div className="ms-glow-tile-success flex size-14 items-center justify-center rounded-2xl bg-success text-white">
          <Check className="size-7 stroke-[3]" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ms-ink)] sm:text-[32px]">
          {t('mentorship.success.title')}
        </h1>
        <p className="text-xs text-[var(--ms-muted)] sm:text-sm">
          {t('mentorship.success.subtitle')}
        </p>
      </div>

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Card with Green Top Rule */}
        <Card
          padded={false}
          className="space-y-5 overflow-hidden rounded-[18px] border border-[var(--ms-border)] border-t-4 border-t-success bg-[var(--ms-surface)] p-6 shadow-[var(--ms-shadow-card)] lg:col-span-8"
        >
          {/* Mentor Row */}
          <div className="flex flex-wrap items-center gap-3.5 border-b border-[var(--ms-border-soft)] pb-5">
            <MentorAvatar
              name={session.mentorName}
              avatarUrl={session.mentorAvatarUrl}
              className="size-12 rounded-xl text-sm"
            />
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-[var(--ms-ink)]">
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

          {/* 4-Fact Row */}
          <div className="grid grid-cols-2 gap-4 border-b border-[var(--ms-border-soft)] pb-5 sm:grid-cols-4">
            <div className="space-y-1">
              <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                <Calendar className="size-3" aria-hidden="true" />
                <span>{t('mentorship.success.dateLabel')}</span>
              </p>
              <p className="text-xs font-bold text-[var(--ms-ink)]">{session.shortDate}</p>
            </div>

            <div className="space-y-1">
              <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                <Clock className="size-3" aria-hidden="true" />
                <span>{t('mentorship.success.timeLabel')}</span>
              </p>
              <p className="text-xs font-bold text-[var(--ms-ink)]">{session.time}</p>
            </div>

            <div className="space-y-1">
              <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                <Hourglass className="size-3" aria-hidden="true" />
                <span>{t('mentorship.success.durationLabel')}</span>
              </p>
              <p className="text-xs font-bold text-[var(--ms-ink)]">
                {t('mentorship.common.minutesFull', { count: session.durationMinutes })}
              </p>
            </div>

            <div className="space-y-1">
              <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                <Globe className="size-3" aria-hidden="true" />
                <span>{t('mentorship.success.timezoneLabel')}</span>
              </p>
              <p className="text-xs font-bold text-[var(--ms-ink)]">{shortTimezone}</p>
            </div>
          </div>

          {/* Discussion Topic */}
          {session.topic && (
            <div className="flex items-start gap-3 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-4">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[var(--ms-surface)] text-[var(--ms-primary)] shadow-2xs">
                <Quote className="size-3.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--ms-subtle)]">
                  {t('mentorship.common.discussionTopicLabel')}
                </p>
                <p className="mt-1 text-xs font-bold text-[var(--ms-ink)]">
                  <bdi>“{session.topic}”</bdi>
                </p>
              </div>
            </div>
          )}

          {/* Meeting Access Row */}
          <div className="space-y-3 border-t border-[var(--ms-border-soft)] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[var(--ms-ink)]">
                  {t('mentorship.success.meetingAccess')}
                </span>
                <Badge tone="success">{t('mentorship.success.googleMeet')}</Badge>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-[var(--ms-border)] bg-[var(--ms-surface-muted)] px-3.5 py-2.5">
                <Link2 className="size-3.5 shrink-0 text-[var(--ms-muted)]" aria-hidden="true" />
                <span className="truncate font-mono text-xs text-[var(--ms-ink-body)]">
                  {session.meetingUrl ?? t('mentorship.live.meetingPending')}
                </span>
                {session.meetingUrl && (
                  <button
                    type="button"
                    onClick={() => void handleCopyLink()}
                    aria-label={t('mentorship.common.copyLink')}
                    className="ms-auto shrink-0 rounded p-1 text-[var(--ms-muted)] transition hover:bg-white hover:text-[var(--ms-primary)]"
                  >
                    {copied ? (
                      <CheckCheck className="size-3.5 text-success" aria-hidden="true" />
                    ) : (
                      <Copy className="size-3.5" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>

              {session.meetingUrl && (
                <a
                  href={session.meetingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-[10px] bg-[var(--ms-primary)] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[var(--ms-primary-hover)]"
                >
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span>{t('mentorship.success.openMeeting')}</span>
                </a>
              )}
            </div>
          </div>
        </Card>

        {/* Right Summary Column */}
        <aside className="space-y-4 lg:col-span-4">
          <Card
            padded={false}
            className="space-y-4 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)]"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--ms-ink)]">
              <Calendar className="size-4 text-[var(--ms-muted)]" aria-hidden="true" />
              <span>{t('mentorship.common.mentorshipBalance')}</span>
            </div>

            <div className="space-y-2 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-3.5">
              <p className="flex items-center gap-2 text-sm font-extrabold text-[var(--ms-ink)]">
                <span aria-hidden="true" className="size-2 rounded-full bg-[var(--ms-primary)]" />
                <span>{t('mentorship.common.sessionsRemainingCount', { remaining })}</span>
              </p>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--ms-border)]">
                <div
                  className="h-full rounded-full bg-[var(--ms-primary)]"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-xl border border-[var(--ms-border-tint)] bg-[var(--ms-surface-tint)] px-3.5 py-3 text-xs text-[var(--ms-ink-body)]">
              <Info className="mt-0.5 size-4 shrink-0 text-[var(--ms-primary)]" aria-hidden="true" />
              <p>{t('mentorship.success.reminderNote')}</p>
            </div>

            <div className="space-y-2 pt-1">
              <MentorshipPrimaryButton
                onClick={() =>
                  navigate(ROUTES.mentorshipSessionDetails.replace(':id', session.id))
                }
                rightIcon={<ArrowRight className="size-4 rtl:rotate-180" />}
                className="w-full !h-11 !text-xs"
              >
                {t('mentorship.success.viewSession')}
              </MentorshipPrimaryButton>

              <Link
                to={ROUTES.mentorship}
                className="flex h-10 w-full items-center justify-center rounded-[10px] border border-[var(--ms-border-tint)] bg-[var(--ms-surface-tint)] text-xs font-semibold text-[var(--ms-primary)] transition hover:bg-[var(--ms-surface-tint-hover)]"
              >
                {t('mentorship.success.backToMentorship')}
              </Link>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
};

export default BookingSuccessPage;
