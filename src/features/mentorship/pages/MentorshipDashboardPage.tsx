import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Calendar,
  Clock,
  Hourglass,
  Info,
  Layers,
  Users,
  X,
} from 'lucide-react';

import { ROUTES } from '@/app/routes';
import { getBackendErrorKey } from '@/backend';
import { useAuth } from '@/shared/auth';
import { Badge, Button, Card, EmptyState } from '@/shared/components/ui';
import { CancelSessionModal } from '@/features/mentorship/components/CancelSessionModal';
import {
  ActionError,
  MentorAvatar,
  MentorshipPrimaryButton,
} from '@/features/mentorship/components/MentorshipParts';
import { useMentorship } from '@/features/mentorship/context/MentorshipContext';
import { PREVIEW_DASHBOARD_MENTOR_SUMMARIES } from '@/features/mentorship/data/mentorshipFixtures';
import { LATE_CANCELLATION_MS } from '@/features/mentorship/utils/mentorship';

const REMINDER_WINDOW_MS = 60 * 60_000;

export const MentorshipDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user } = useAuth();
  const {
    sessions,
    mentors,
    balance,
    trackName,
    isBackendPreviewMode,
    reminderDismissed,
    dismissReminder,
    cancelSession,
  } = useMentorship();

  const [cancelModalSessionId, setCancelModalSessionId] = useState<string | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);
  const [cancelErrorKey, setCancelErrorKey] = useState<string | null>(null);

  const now = Date.now();
  const upcomingSessions = sessions.filter((s) => s.status === 'Upcoming');
  const cancelTarget = upcomingSessions.find((s) => s.id === cancelModalSessionId) ?? null;
  const isLateCancel = cancelTarget
    ? new Date(cancelTarget.startsAt).getTime() - now < LATE_CANCELLATION_MS
    : false;

  const soonSession = upcomingSessions.find((s) => {
    const startsIn = new Date(s.startsAt).getTime() - now;
    return startsIn > 0 && startsIn <= REMINDER_WINDOW_MS;
  });

  const firstName =
    user?.fullName?.trim().split(/\s+/)[0] || (isBackendPreviewMode ? 'Enjy' : '');
  const resolvedTrack = trackName ?? 'Frontend Development';

  const bookableMentorCards = isBackendPreviewMode
    ? PREVIEW_DASHBOARD_MENTOR_SUMMARIES.map((item) => ({
        id: item.mentorId,
        name: item.displayName,
        role: item.displayRole,
        nextSlot: item.nextSlotLabel,
        duration: item.duration,
      }))
    : mentors
        .filter((mentor) => mentor.slots.some((slot) => slot.available))
        .slice(0, 2)
        .map((mentor) => {
          const firstSlot = mentor.slots.find((slot) => slot.available);
          return {
            id: mentor.id,
            name: mentor.name,
            role: mentor.company ? `${mentor.title} · ${mentor.company}` : mentor.title,
            nextSlot:
              mentor.nextAvailableLabel ??
              (firstSlot ? `${firstSlot.weekday}, ${firstSlot.shortTime}` : t('mentorship.explore.noSlots')),
            duration: firstSlot?.duration ?? t('mentorship.common.minutesShort', { count: 45 }),
          };
        });

  const handleConfirmCancel = async () => {
    if (!cancelModalSessionId) return;
    const targetId = cancelModalSessionId;
    setIsCancelling(true);
    setCancelErrorKey(null);
    try {
      await cancelSession(targetId);
      setCancelModalSessionId(null);
      navigate(ROUTES.mentorshipSessionCancelled.replace(':id', targetId));
    } catch (error) {
      setCancelModalSessionId(null);
      setCancelErrorKey(getBackendErrorKey(error));
    } finally {
      setIsCancelling(false);
    }
  };

  const scrollToSessions = () => {
    document.getElementById('upcoming-sessions')?.scrollIntoView({ behavior: 'smooth' });
  };

  const balancePct = balance?.total ? Math.min(100, (balance.remaining / balance.total) * 100) : 0;

  return (
    <div className="space-y-6 pb-8">
      {/* Screen 1: Hero + Overlapping Balance Card */}
      <section aria-labelledby="mentorship-hero-heading">
        <div className="ms-hero-band relative overflow-hidden rounded-[20px] px-6 pb-14 pt-7 text-white shadow-[var(--ms-shadow-elevated)] sm:px-9 sm:pb-16 sm:pt-9">
          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.09em] text-white/95">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--ms-online-dot)]" />
                <span>
                  {t('mentorship.dashboard.currentTrack', { track: resolvedTrack.toUpperCase() })}
                </span>
              </div>

              <h1
                id="mentorship-hero-heading"
                className="text-2xl font-extrabold tracking-tight text-white sm:text-[32px] sm:leading-tight"
              >
                <bdi>
                  {firstName
                    ? t('mentorship.dashboard.greetingNamed', { name: firstName })
                    : t('mentorship.dashboard.greetingAnonymous')}
                </bdi>
              </h1>

              <p className="text-sm text-white/80">{t('mentorship.dashboard.subtitle')}</p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to={ROUTES.mentorshipMentors}
                  className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-white/25 bg-[var(--ms-hero-end)] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[var(--ms-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <Users className="size-3.5" aria-hidden="true" />
                  <span>{t('mentorship.dashboard.browseMentors')}</span>
                </Link>
                <button
                  type="button"
                  onClick={scrollToSessions}
                  className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-white/20 bg-white/10 px-4 text-xs font-semibold text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <Calendar className="size-3.5" aria-hidden="true" />
                  <span>{t('mentorship.dashboard.viewSessions')}</span>
                </button>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="hidden shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 p-6 md:flex"
            >
              <div className="flex size-20 items-center justify-center rounded-full border border-white/20 bg-white/10">
                <Users className="size-9 text-white/90" />
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping Balance Card */}
        {balance && (
          <Card
            padded={false}
            className="relative z-20 mx-3 -mt-9 rounded-[16px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)] sm:mx-6 sm:p-6"
          >
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div className="flex flex-1 items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--ms-border-tint)] bg-[var(--ms-surface-tint)] text-[var(--ms-primary)]">
                  <Layers className="size-5" aria-hidden="true" />
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--ms-subtle)]">
                    {t('mentorship.dashboard.balanceLabel')}
                  </p>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-[var(--ms-ink)]">
                      {balance.remaining}
                    </span>
                    <span className="text-sm font-bold text-[var(--ms-ink)]">
                      {t('mentorship.common.sessionsRemainingWord')}
                    </span>
                    <span className="text-xs text-[var(--ms-muted)]">
                      {t('mentorship.dashboard.balanceUsage', {
                        used: balance.used,
                        total: balance.total,
                      })}
                    </span>
                  </div>
                  <div className="h-1.5 w-full max-w-md overflow-hidden rounded-full bg-[var(--ms-border-soft)]">
                    <div
                      className="h-full rounded-full bg-[var(--ms-primary)] transition-all duration-300"
                      style={{ width: `${balancePct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--ms-border-soft)] pt-4 lg:border-t-0 lg:pt-0">
                <div className="text-start lg:text-end">
                  <p className="text-xs font-bold text-[var(--ms-ink)]">
                    {t('mentorship.dashboard.readyTitle')}
                  </p>
                  <p className="text-[11px] text-[var(--ms-muted)]">
                    {t('mentorship.dashboard.readySub')}
                  </p>
                </div>
                <MentorshipPrimaryButton
                  size="sm"
                  onClick={() => navigate(ROUTES.mentorshipMentors)}
                  className="!h-9 !px-4 !text-xs"
                >
                  {t('mentorship.dashboard.browseMentors')}
                </MentorshipPrimaryButton>
              </div>
            </div>
          </Card>
        )}
      </section>

      {/* 1-Hour Session Reminder Info Strip */}
      {soonSession && !reminderDismissed && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--ms-border)] bg-[var(--ms-surface)] px-5 py-3 text-xs shadow-[var(--ms-shadow-card)]"
        >
          <div className="flex min-w-0 flex-1 items-center gap-2.5 text-[var(--ms-ink-body)]">
            <span
              aria-hidden="true"
              className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--ms-primary)] text-[11px] font-bold text-white"
            >
              i
            </span>
            <p className="truncate">
              <strong className="font-bold text-[var(--ms-ink)]">
                {t('mentorship.dashboard.reminderPrefix')}
              </strong>{' '}
              <span className="text-[var(--ms-muted)]">
                <bdi>{soonSession.mentorName}</bdi>
              </span>{' '}
              {soonSession.topic && (
                <span className="text-[var(--ms-muted)]">
                  · <bdi>{soonSession.topic}</bdi>
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={ROUTES.mentorshipSessionDetails.replace(':id', soonSession.id)}
              className="inline-flex items-center gap-1 font-bold text-[var(--ms-primary)] hover:underline"
            >
              <span>{t('mentorship.dashboard.reminderViewSession')}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={dismissReminder}
              aria-label={t('mentorship.cancelModal.close')}
              className="rounded p-1 text-[var(--ms-subtle)] transition hover:bg-[var(--ms-surface-muted)] hover:text-[var(--ms-ink)]"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Upcoming Sessions Section */}
      <section id="upcoming-sessions" aria-labelledby="upcoming-sessions-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 id="upcoming-sessions-heading" className="text-base font-bold text-[var(--ms-ink)]">
            {t('mentorship.dashboard.upcomingSessions')}
          </h2>
        </div>

        <ActionError messageKey={cancelErrorKey} />

        {upcomingSessions.length === 0 ? (
          <EmptyState
            icon={<Calendar className="size-5" />}
            title={t('mentorship.dashboard.emptyTitle')}
            description={t('mentorship.dashboard.emptyBody')}
            action={
              <MentorshipPrimaryButton onClick={() => navigate(ROUTES.mentorshipMentors)}>
                {t('mentorship.dashboard.findMentorCta')}
              </MentorshipPrimaryButton>
            }
          />
        ) : (
          <div className="space-y-4">
            {upcomingSessions.map((session) => (
              <Card
                key={session.id}
                padded={false}
                className="rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)] sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <MentorAvatar
                      name={session.mentorName}
                      avatarUrl={session.mentorAvatarUrl}
                      online
                      className="size-11 rounded-full text-sm"
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[var(--ms-ink)]">
                        <bdi>{session.mentorName}</bdi>
                      </h3>
                      {(session.mentorTitle || session.mentorCompany) && (
                        <p className="text-xs text-[var(--ms-muted)]">
                          <bdi>
                            {[session.mentorTitle, session.mentorCompany]
                              .filter(Boolean)
                              .join(' • ')}
                          </bdi>
                        </p>
                      )}
                    </div>
                  </div>

                  <Badge tone="success">{t('mentorship.dashboard.statusUpcoming')}</Badge>
                </div>

                {session.topic && (
                  <div className="mt-4 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] px-4 py-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--ms-subtle)]">
                      {t('mentorship.common.topicLabel')}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[var(--ms-ink)]">
                      <bdi>{session.topic}</bdi>
                    </p>
                  </div>
                )}

                <div className="mt-4 flex flex-col justify-between gap-4 border-t border-[var(--ms-border-soft)] pt-4 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--ms-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5 text-[var(--ms-subtle)]" aria-hidden="true" />
                      <span>{session.shortDate}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5 text-[var(--ms-subtle)]" aria-hidden="true" />
                      <span>
                        {session.time} {t('mentorship.common.localSuffix')}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Hourglass className="size-3.5 text-[var(--ms-subtle)]" aria-hidden="true" />
                      <span>{session.duration}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCancelModalSessionId(session.id)}
                      className="!h-9 !px-3.5 !text-xs !font-bold !text-danger hover:!bg-danger-soft"
                    >
                      {t('mentorship.dashboard.cancelAction')}
                    </Button>
                    <MentorshipPrimaryButton
                      size="sm"
                      onClick={() =>
                        navigate(ROUTES.mentorshipSessionDetails.replace(':id', session.id))
                      }
                      className="!h-9 !px-4 !text-xs"
                    >
                      {t('mentorship.dashboard.viewSessionAction')}
                    </MentorshipPrimaryButton>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Mentors You Can Book Section */}
      {bookableMentorCards.length > 0 && (
        <section aria-labelledby="bookable-mentors-heading" className="space-y-4 pt-2">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 id="bookable-mentors-heading" className="text-base font-bold text-[var(--ms-ink)]">
                {t('mentorship.dashboard.mentorsYouCanBook')}
              </h2>
              <p className="text-xs text-[var(--ms-muted)]">
                {t('mentorship.dashboard.mentorsYouCanBookSub', { track: resolvedTrack })}
              </p>
            </div>

            <Link
              to={ROUTES.mentorshipMentors}
              className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ms-primary)] hover:underline"
            >
              <span>{t('mentorship.dashboard.viewAllMentors')}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {bookableMentorCards.map((mentor) => (
              <Card
                key={mentor.id}
                padded={false}
                className="flex flex-col justify-between rounded-[16px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)]"
              >
                <div className="flex items-center gap-3.5">
                  <MentorAvatar name={mentor.name} online className="size-11 rounded-full text-sm" />
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-[var(--ms-ink)]">
                      <bdi>{mentor.name}</bdi>
                    </h3>
                    <p className="truncate text-xs text-[var(--ms-muted)]">
                      <bdi>{mentor.role}</bdi>
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[var(--ms-surface-muted)] px-3.5 py-2.5 text-xs">
                  <div>
                    <p className="text-[10px] font-medium text-[var(--ms-subtle)]">
                      {t('mentorship.dashboard.nextAvailableSlot')}
                    </p>
                    <p className="font-semibold text-[var(--ms-ink)]">{mentor.nextSlot}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-medium text-[var(--ms-muted)]">
                    {mentor.duration}
                  </span>
                </div>

                <div className="mt-3">
                  <Link
                    to={ROUTES.mentorshipMentorProfile.replace(':id', mentor.id)}
                    className="flex h-9 w-full items-center justify-center rounded-[10px] border border-[var(--ms-border)] bg-[var(--ms-surface)] text-xs font-semibold text-[var(--ms-ink)] transition hover:border-[var(--ms-border-tint)] hover:bg-[var(--ms-surface-tint)] hover:text-[var(--ms-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)]"
                  >
                    {t('mentorship.dashboard.viewProfile')}
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Footer Note */}
      <footer className="flex items-center gap-2 border-t border-[var(--ms-border-soft)] pt-4 text-[11px] text-[var(--ms-muted)]">
        <Info className="size-3.5 shrink-0 text-[var(--ms-subtle)]" aria-hidden="true" />
        <p>{t('mentorship.dashboard.footerNote')}</p>
      </footer>

      <CancelSessionModal
        isOpen={Boolean(cancelModalSessionId)}
        isLateCancellation={isLateCancel}
        isSubmitting={isCancelling}
        session={cancelTarget}
        onClose={() => setCancelModalSessionId(null)}
        onConfirm={() => void handleConfirmCancel()}
      />
    </div>
  );
};

export default MentorshipDashboard;
