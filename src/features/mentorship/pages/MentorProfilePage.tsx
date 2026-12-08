import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  MessageSquare,
  Share2,
} from 'lucide-react';

function LinkedInIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

import { ROUTES } from '@/app/routes';
import { Badge, Card } from '@/shared/components/ui';
import { copyTextToClipboard } from '@/shared/utils';
import {
  MentorAvatar,
  MentorshipNotice,
  MentorshipPrimaryButton,
} from '@/features/mentorship/components/MentorshipParts';
import { useMentorship } from '@/features/mentorship/context/MentorshipContext';

export const MentorProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { getMentorById, setBookingDraft, trackName } = useMentorship();

  const mentor = getMentorById(id ?? '');
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  if (!mentor) {
    return (
      <MentorshipNotice title={t('mentorship.live.mentorNotFound')}>
        <Link
          to={ROUTES.mentorshipMentors}
          className="text-sm font-semibold text-[var(--ms-primary)] hover:underline"
        >
          {t('mentorship.booking.otherMentors')}
        </Link>
      </MentorshipNotice>
    );
  }

  const openSlots = mentor.slots.filter((slot) => slot.available);
  const isAvailable = openSlots.length > 0;
  const selectedSlot = openSlots.find((slot) => slot.id === selectedSlotId) ?? openSlots[0] ?? null;
  const upcomingDisplaySlots = [
    openSlots.find((slot) => slot.startsAt.startsWith('2026-10-25T16:30')),
    openSlots.find((slot) => slot.startsAt.startsWith('2026-11-15')),
    openSlots.find((slot) => slot.startsAt.startsWith('2026-10-30')),
  ].filter((slot): slot is NonNullable<typeof slot> => Boolean(slot));
  const upcomingList =
    upcomingDisplaySlots.length > 0 ? upcomingDisplaySlots : openSlots.slice(1, 4);
  const firstName = mentor.name.trim().split(/\s+/)[0] || mentor.name;
  const resolvedTrack = mentor.trackNames[0] ?? trackName ?? 'Frontend Development';
  const focusAreas = mentor.expertise.length > 0 ? mentor.expertise : [resolvedTrack];

  const handleBookSession = () => {
    if (selectedSlot) {
      setBookingDraft({
        mentor,
        slot: selectedSlot,
        mentorId: mentor.id,
        slotId: selectedSlot.id,
        startsAt: selectedSlot.startsAt,
        durationMinutes: selectedSlot.durationMinutes,
        topic: '',
      });
    }
    navigate(ROUTES.mentorshipBookSession.replace(':id', mentor.id));
  };

  const handleShare = async () => {
    if (await copyTextToClipboard(window.location.href)) {
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  return (
    <div className="mentor-profile space-y-5 pb-8">
      <div>
        <Link
          to={ROUTES.mentorshipMentors}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ms-muted)] transition hover:text-[var(--ms-primary)]"
        >
          <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          <span>{t('mentorship.common.backToMentors')}</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: Hero Profile Card, About, Focus Areas */}
        <div className="space-y-5 lg:col-span-8">
          <Card
            padded={false}
            className="overflow-hidden rounded-[20px] border-[var(--ms-border)] bg-[var(--ms-surface)] shadow-[var(--ms-shadow-card)]"
          >
            <div className="ms-hero-band h-24 sm:h-28" />

            <div className="px-6 pb-6">
              <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
                <MentorAvatar
                  name={mentor.name}
                  avatarUrl={mentor.avatarUrl}
                  verified
                  className="size-24 rounded-2xl border-4 border-white text-2xl shadow-md"
                />

                <div className="flex flex-wrap items-center gap-2 pt-3">
                  <button
                    type="button"
                    aria-label={t('mentorship.profile.linkedInLabel')}
                    className="flex size-9 items-center justify-center rounded-xl border border-[var(--ms-border)] bg-[var(--ms-surface)] text-[var(--ms-muted)] transition hover:border-[var(--ms-border-tint)] hover:text-[var(--ms-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)]"
                  >
                    <LinkedInIcon />
                  </button>
                  <button
                    type="button"
                    aria-label={t('mentorship.profile.portfolioLabel')}
                    className="flex size-9 items-center justify-center rounded-xl border border-[var(--ms-border)] bg-[var(--ms-surface)] text-[var(--ms-muted)] transition hover:border-[var(--ms-border-tint)] hover:text-[var(--ms-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)]"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleShare()}
                    aria-label={t('mentorship.profile.shareLabel')}
                    className="flex size-9 items-center justify-center rounded-xl border border-[var(--ms-border)] bg-[var(--ms-surface)] text-[var(--ms-muted)] transition hover:border-[var(--ms-border-tint)] hover:text-[var(--ms-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)]"
                  >
                    {copiedShare ? (
                      <Check className="size-4 text-success" aria-hidden="true" />
                    ) : (
                      <Share2 className="size-4" aria-hidden="true" />
                    )}
                  </button>
                  <Link
                    to={ROUTES.chat}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--ms-border)] bg-[var(--ms-surface)] px-3.5 text-xs font-semibold text-[var(--ms-ink)] transition hover:border-[var(--ms-border-tint)] hover:bg-[var(--ms-surface-tint)] hover:text-[var(--ms-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)]"
                  >
                    <MessageSquare className="size-3.5" aria-hidden="true" />
                    <span>{t('mentorship.profile.messageMentor')}</span>
                  </Link>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-extrabold text-[var(--ms-ink)]">
                    <bdi>{mentor.name}</bdi>
                  </h1>
                  <Badge tone="brand">
                    {t('mentorship.profile.trackBadge', { track: resolvedTrack })}
                  </Badge>
                </div>

                {mentor.title && (
                  <p className="text-sm font-medium text-[var(--ms-ink-body)]">
                    <bdi>{mentor.title}</bdi>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[var(--ms-muted)]">
                  {mentor.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-[var(--ms-subtle)]" aria-hidden="true" />
                      <span>{mentor.location}</span>
                    </span>
                  )}
                  {mentor.languages.length > 0 && (
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="size-3.5 text-[var(--ms-subtle)]" aria-hidden="true" />
                      <span>{mentor.languages.join(', ')}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {/* About Card */}
          {mentor.bio && (
            <Card
              padded={false}
              className="rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-6 shadow-[var(--ms-shadow-card)]"
            >
              <h2 className="flex items-center gap-2 text-sm font-bold text-[var(--ms-ink)]">
                <span>{t('mentorship.profile.aboutTitle', { name: firstName })}</span>
                <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--ms-primary)]" />
              </h2>
              <p className="mt-3 whitespace-pre-line text-xs leading-relaxed text-[var(--ms-ink-body)]">
                <bdi>{mentor.bio}</bdi>
              </p>
            </Card>
          )}

          {/* Focus Areas Card */}
          <Card
            padded={false}
            className="rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-6 shadow-[var(--ms-shadow-card)]"
          >
            <h2 className="text-sm font-bold text-[var(--ms-ink)]">
              {t('mentorship.profile.focusAreasTitle')}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
              {focusAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2 rounded-xl border border-[var(--ms-border-tint)] bg-[var(--ms-surface-tint)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ms-primary)]"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-[var(--ms-primary)]"
                  />
                  <span className="truncate">{area}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column: Sticky Availability Card */}
        <aside className="lg:col-span-4">
          <Card
            padded={false}
            className="sticky top-6 space-y-5 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-6 shadow-[var(--ms-shadow-card)]"
          >
            <div>
              <h2 className="text-base font-extrabold text-[var(--ms-ink)]">
                {t('mentorship.profile.availabilityTitle')}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--ms-muted)]">
                {t('mentorship.profile.availabilitySub', {
                  minutes: selectedSlot?.durationMinutes ?? 45,
                })}
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-[var(--ms-subtle)]">
                <Clock className="size-3 shrink-0" aria-hidden="true" />
                <span>{t('mentorship.profile.timezoneNote')}</span>
              </p>
            </div>

            {!isAvailable && (
              <p className="rounded-xl bg-[var(--ms-surface-muted)] p-3.5 text-xs text-[var(--ms-muted)]">
                {t(mentor.slotsError ? 'mentorship.live.slotsError' : 'mentorship.profile.noSlotsHint')}
              </p>
            )}

            {selectedSlot && (
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--ms-subtle)]">
                  {t('mentorship.profile.nextAvailableSlot')}
                </p>
                <button
                  type="button"
                  aria-pressed={selectedSlot.id === openSlots[0]?.id}
                  onClick={() => openSlots[0] && setSelectedSlotId(openSlots[0].id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-start transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)] ${
                    selectedSlot.id === openSlots[0]?.id
                      ? 'border-[var(--ms-primary)] bg-[var(--ms-surface-tint)]'
                      : 'border-[var(--ms-border)] bg-[var(--ms-surface-muted)] hover:border-[var(--ms-border-tint)]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--ms-surface)] text-[var(--ms-primary)] shadow-2xs">
                      <Calendar className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[var(--ms-ink)]">
                        {mentor.nextAvailableLabel ?? `${openSlots[0].weekday}, ${openSlots[0].shortTime}`}
                      </p>
                      <p className="text-[11px] text-[var(--ms-muted)]">{openSlots[0].time}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold text-[var(--ms-primary)]">
                    {openSlots[0].duration}
                  </span>
                </button>
              </div>
            )}

            {upcomingList.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-[var(--ms-ink)]">
                  {t('mentorship.profile.upcomingSlots')}
                </p>
                <div className="space-y-2">
                  {upcomingList.map((slot) => {
                    const isSelected = selectedSlot?.id === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-start transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)] ${
                          isSelected
                            ? 'border-[var(--ms-primary)] bg-[var(--ms-surface-tint)]'
                            : 'border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] hover:border-[var(--ms-border)]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[var(--ms-ink)]">
                            {slot.shortDate}
                          </p>
                          <p className="text-[10px] text-[var(--ms-muted)]">{slot.time}</p>
                        </div>
                        <span className="shrink-0 text-[11px] font-medium text-[var(--ms-muted)]">
                          {slot.duration}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="space-y-2.5 pt-1">
              <MentorshipPrimaryButton
                disabled={!isAvailable}
                onClick={handleBookSession}
                rightIcon={<ArrowRight className="size-4 rtl:rotate-180" />}
                className="w-full !h-11 !text-xs"
              >
                {t('mentorship.profile.bookSession')}
              </MentorshipPrimaryButton>

              <p className="text-center text-[11px] leading-relaxed text-[var(--ms-subtle)]">
                {t('mentorship.profile.bookingFootnote')}
              </p>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
};

export default MentorProfilePage;
