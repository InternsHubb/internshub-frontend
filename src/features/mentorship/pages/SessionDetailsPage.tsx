import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCheck,
  Clock,
  Copy,
  ExternalLink,
  Hourglass,
  Info,
  Link2,
  MessageSquare,
  Quote,
  Video,
  XCircle,
} from 'lucide-react';

import { ROUTES } from '@/app/routes';
import { getBackendErrorKey } from '@/backend';
import { Badge, Button, Card } from '@/shared/components/ui';
import { copyTextToClipboard } from '@/shared/utils';
import { CancelSessionModal } from '@/features/mentorship/components/CancelSessionModal';
import {
  ActionError,
  getShortTimezoneLabel,
  MentorAvatar,
  MentorshipNotice,
  MentorshipPrimaryButton,
} from '@/features/mentorship/components/MentorshipParts';
import { useMentorship } from '@/features/mentorship/context/MentorshipContext';
import { LATE_CANCELLATION_MS } from '@/features/mentorship/utils/mentorship';
import type { SessionStatus } from '@/features/mentorship/types/mentorship';

const STATUS_TONES: Record<SessionStatus, 'success' | 'brand' | 'danger'> = {
  Upcoming: 'success',
  Completed: 'brand',
  Cancelled: 'danger',
};

export const SessionDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { getSessionById, cancelSession, balance, trackName } = useMentorship();

  const session = getSessionById(id ?? '');

  const [copied, setCopied] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [cancelErrorKey, setCancelErrorKey] = useState<string | null>(null);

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

  const isUpcoming = session.status === 'Upcoming';
  const isCompleted = session.status === 'Completed';
  const isLate = new Date(session.startsAt).getTime() - Date.now() < LATE_CANCELLATION_MS;
  const resolvedTrack = session.trackName || trackName || 'Frontend Development';
  const shortTimezone = getShortTimezoneLabel();
  const total = balance?.total ?? 6;
  const remaining = balance?.remaining ?? 3;
  const pct = total ? Math.min(100, (remaining / total) * 100) : 0;

  const statusLabel =
    session.status === 'Upcoming'
      ? t('mentorship.dashboard.statusUpcoming')
      : session.status === 'Completed'
        ? t('mentorship.dashboard.statusCompleted')
        : t('mentorship.dashboard.statusCancelled');

  const handleCopy = async () => {
    if (!session.meetingUrl) return;
    if (await copyTextToClipboard(session.meetingUrl)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleConfirmCancel = async () => {
    setIsCancelling(true);
    setCancelErrorKey(null);
    try {
      await cancelSession(session.id);
      setCancelModalOpen(false);
      navigate(ROUTES.mentorshipSessionCancelled.replace(':id', session.id));
    } catch (error) {
      setCancelModalOpen(false);
      setCancelErrorKey(getBackendErrorKey(error));
    } finally {
      setIsCancelling(false);
    }
  };

  return (
    <div className="mentorship-session space-y-5 pb-8">
      <div>
        <Link
          to={ROUTES.mentorship}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ms-muted)] transition hover:text-[var(--ms-primary)]"
        >
          <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          <span>{t('mentorship.common.backToSessions')}</span>
        </Link>
      </div>

      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ms-ink)] sm:text-[30px]">
            {t('mentorship.details.title')}
          </h1>
          <Badge tone={STATUS_TONES[session.status]}>{statusLabel}</Badge>
          <Badge tone="brand">{resolvedTrack}</Badge>
        </div>

        {isUpcoming && (
          <span className="inline-flex items-center gap-2 rounded-xl border border-[var(--ms-border)] bg-[var(--ms-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ms-ink)] shadow-2xs">
            <Video className="size-3.5 text-[var(--ms-primary)]" aria-hidden="true" />
            <span>{t('mentorship.details.confirmedLiveChip')}</span>
          </span>
        )}
      </div>

      {/* 2-Column Content */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Main Card */}
        <Card
          padded={false}
          className="space-y-6 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-6 shadow-[var(--ms-shadow-card)] lg:col-span-8"
        >
          {/* Mentor Row */}
          <div className="flex items-start gap-4 border-b border-[var(--ms-border-soft)] pb-5">
            <MentorAvatar
              name={session.mentorName}
              avatarUrl={session.mentorAvatarUrl}
              className="size-16 rounded-2xl text-lg"
            />
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-extrabold text-[var(--ms-ink)]">
                  <bdi>{session.mentorName}</bdi>
                </h2>
                <span
                  aria-hidden="true"
                  className="flex size-4 items-center justify-center rounded-full border border-[var(--ms-primary)] text-[9px] font-bold text-[var(--ms-primary)]"
                >
                  ✓
                </span>
              </div>
              {session.mentorTitle && (
                <p className="text-xs text-[var(--ms-muted)]">
                  <bdi>{session.mentorTitle}</bdi>
                </p>
              )}
              <Badge tone="brand">{resolvedTrack}</Badge>
            </div>
          </div>

          {/* Date & Time 3-Tile Section */}
          <div className="space-y-3 border-b border-[var(--ms-border-soft)] pb-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--ms-subtle)]">
              {t('mentorship.details.dateAndTime')}
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-center gap-3 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-3.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--ms-surface)] text-[var(--ms-primary)] shadow-2xs">
                  <Calendar className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-medium text-[var(--ms-subtle)]">
                    {t('mentorship.details.dateLabel')}
                  </p>
                  <p className="truncate text-xs font-bold text-[var(--ms-ink)]">
                    {session.fullDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-3.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--ms-surface)] text-[var(--ms-primary)] shadow-2xs">
                  <Clock className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-medium text-[var(--ms-subtle)]">
                    {t('mentorship.details.timeLabel')}
                  </p>
                  <p className="truncate text-xs font-bold text-[var(--ms-ink)]">{session.time}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-3.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--ms-surface)] text-[var(--ms-primary)] shadow-2xs">
                  <Hourglass className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-medium text-[var(--ms-subtle)]">
                    {t('mentorship.details.durationLabel')}
                  </p>
                  <p className="truncate text-xs font-bold text-[var(--ms-ink)]">
                    {session.duration}
                  </p>
                </div>
              </div>
            </div>

            <p className="flex items-center gap-1.5 text-[11px] text-[var(--ms-muted)]">
              <Clock className="size-3.5 text-[var(--ms-subtle)]" aria-hidden="true" />
              <span>{t('mentorship.details.timezoneNote', { zone: shortTimezone })}</span>
            </p>
          </div>

          {/* Discussion Topic */}
          {session.topic && (
            <div className="space-y-2.5">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--ms-subtle)]">
                {t('mentorship.common.discussionTopicLabel')}
              </p>
              <div className="flex items-center gap-3 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[var(--ms-surface)] text-[var(--ms-primary)] shadow-2xs">
                  <Quote className="size-3.5" aria-hidden="true" />
                </span>
                <p className="text-xs font-bold text-[var(--ms-ink)]">
                  <bdi>{session.topic}</bdi>
                </p>
              </div>
            </div>
          )}
        </Card>

        {/* Right Action Rail */}
        <aside className="space-y-4 lg:col-span-4">
          {isUpcoming && (
            <Card
              padded={false}
              className="space-y-3 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)]"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--ms-ink)]">
                <Video className="size-4 text-[var(--ms-primary)]" aria-hidden="true" />
                <span>{t('mentorship.details.meetingAccess')}</span>
              </div>

              {session.meetingUrl ? (
                <>
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--ms-border)] bg-[var(--ms-surface-muted)] px-3 py-2.5">
                    <Link2 className="size-3.5 shrink-0 text-[var(--ms-muted)]" aria-hidden="true" />
                    <span className="truncate font-mono text-xs text-[var(--ms-ink-body)]">
                      {session.meetingUrl}
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleCopy()}
                      aria-label={t('mentorship.common.copyLink')}
                      className="ms-auto shrink-0 rounded p-1 text-[var(--ms-muted)] transition hover:bg-white hover:text-[var(--ms-primary)]"
                    >
                      {copied ? (
                        <CheckCheck className="size-3.5 text-success" aria-hidden="true" />
                      ) : (
                        <Copy className="size-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <a
                    href={session.meetingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--ms-primary)] text-xs font-bold text-white shadow-sm transition hover:bg-[var(--ms-primary-hover)]"
                  >
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                    <span>{t('mentorship.details.joinMeeting')}</span>
                  </a>
                </>
              ) : (
                <p className="rounded-xl bg-[var(--ms-surface-muted)] p-3.5 text-xs text-[var(--ms-muted)]">
                  {t('mentorship.live.meetingPending')}
                </p>
              )}
            </Card>
          )}

          {session.status === 'Cancelled' && (
            <Card
              padded={false}
              className="rounded-[18px] border border-danger/25 bg-danger-soft/60 p-4 text-xs text-danger"
            >
              {t(
                session.isLateCancellation
                  ? 'mentorship.live.cancelledLate'
                  : 'mentorship.live.cancelledOnTime',
              )}
            </Card>
          )}

          {balance && (
            <Card
              padded={false}
              className="space-y-3 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)]"
            >
              <div className="flex items-center justify-between text-xs font-bold text-[var(--ms-ink)]">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="size-4 text-[var(--ms-muted)]" aria-hidden="true" />
                  <span>{t('mentorship.common.mentorshipBalance')}</span>
                </span>
                <span aria-hidden="true" className="size-2 rounded-full bg-success" />
              </div>

              <p className="text-sm font-extrabold text-[var(--ms-ink)]">
                {t('mentorship.common.sessionsRemainingCount', { remaining })}
              </p>

              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--ms-border-soft)]">
                <div
                  className="h-full rounded-full bg-[var(--ms-primary)]"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </Card>
          )}

          {isUpcoming && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[var(--ms-border)] bg-[var(--ms-surface)] p-4 text-xs text-[var(--ms-muted)] shadow-2xs">
              <Info className="mt-0.5 size-4 shrink-0 text-[var(--ms-subtle)]" aria-hidden="true" />
              <p>{t('mentorship.common.cancellationPolicyNote')}</p>
            </div>
          )}

          <ActionError messageKey={cancelErrorKey} />

          {isUpcoming && (
            <Button
              variant="ghost"
              size="md"
              onClick={() => setCancelModalOpen(true)}
              leftIcon={<XCircle className="size-4" />}
              className="w-full !h-10 !border !border-danger/20 !bg-danger-soft/50 !text-xs !font-bold !text-danger hover:!bg-danger-soft"
            >
              {t('mentorship.details.cancelSession')}
            </Button>
          )}

          {isCompleted && (
            <MentorshipPrimaryButton
              disabled={session.feedbackSubmitted}
              onClick={() => navigate(ROUTES.mentorshipFeedback.replace(':id', session.id))}
              leftIcon={
                session.feedbackSubmitted ? (
                  <Check className="size-4" />
                ) : (
                  <MessageSquare className="size-4" />
                )
              }
              className="w-full !h-11 !text-xs"
            >
              {session.feedbackSubmitted
                ? t('mentorship.details.viewFeedback')
                : t('mentorship.details.leaveFeedback')}
            </MentorshipPrimaryButton>
          )}
        </aside>
      </div>

      <CancelSessionModal
        isOpen={cancelModalOpen}
        isLateCancellation={isLate}
        isSubmitting={isCancelling}
        session={session}
        onClose={() => setCancelModalOpen(false)}
        onConfirm={() => void handleConfirmCancel()}
      />
    </div>
  );
};

export default SessionDetailsPage;
