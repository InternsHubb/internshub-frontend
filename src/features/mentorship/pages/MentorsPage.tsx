import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Calendar,
  CalendarOff,
  Check,
  GraduationCap,
  Search,
  Users,
} from 'lucide-react';

import { ROUTES } from '@/app/routes';
import { Button, Card, EmptyState, Input } from '@/shared/components/ui';
import {
  MentorAvatar,
  MentorshipPrimaryButton,
} from '@/features/mentorship/components/MentorshipParts';
import { useMentorship } from '@/features/mentorship/context/MentorshipContext';
import { PREVIEW_DIRECTORY_MENTORS } from '@/features/mentorship/data/mentorshipFixtures';

export const MentorsPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { mentors, isBackendPreviewMode, trackName } = useMentorship();

  const [availableOnly, setAvailableOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const resolvedTrack = trackName ?? 'Frontend Development';
  const normalizedQuery = searchQuery.trim().toLowerCase();

  // In preview mode, display the exact 6 cards matching Screen 2 ("5 mentors available" + 1 no-slots)
  const directoryMentors = useMemo(() => {
    if (!isBackendPreviewMode) return mentors;
    const directoryIds = new Set(PREVIEW_DIRECTORY_MENTORS.map((m) => m.userId));
    const filtered = mentors.filter((m) => directoryIds.has(m.id));
    return filtered.length > 0 ? filtered : mentors;
  }, [isBackendPreviewMode, mentors]);

  const availableMentorsCount = useMemo(
    () => directoryMentors.filter((mentor) => mentor.slots.some((slot) => slot.available)).length,
    [directoryMentors],
  );

  const filteredMentors = useMemo(() => {
    return directoryMentors.filter((mentor) => {
      const hasOpenSlot = mentor.slots.some((slot) => slot.available);
      if (availableOnly && !hasOpenSlot) return false;
      if (!normalizedQuery) return true;
      return (
        mentor.name.toLowerCase().includes(normalizedQuery) ||
        mentor.title.toLowerCase().includes(normalizedQuery) ||
        mentor.company.toLowerCase().includes(normalizedQuery) ||
        mentor.bio.toLowerCase().includes(normalizedQuery) ||
        mentor.expertise.some((item) => item.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [availableOnly, directoryMentors, normalizedQuery]);

  const clearFilters = () => {
    setAvailableOnly(false);
    setSearchQuery('');
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Hero Card */}
      <section className="ms-hero-soft relative overflow-hidden rounded-[20px] border border-[var(--ms-border-tint)] p-6 shadow-[var(--ms-shadow-card)] sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-lg space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ms-border-tint)] bg-[var(--ms-surface)] px-3 py-1 text-[11px] font-semibold text-[var(--ms-primary)]">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--ms-primary)]" />
              <span>{t('mentorship.explore.trackChip', { track: resolvedTrack })}</span>
            </span>

            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ms-ink)] sm:text-[32px]">
              {t('mentorship.explore.title')}
            </h1>

            <p className="text-sm text-[var(--ms-ink-body)]">{t('mentorship.explore.subtitle')}</p>
          </div>

          {/* Decorative Mentor Node Card matching screenshot */}
          <div
            aria-hidden="true"
            className="hidden items-center gap-3 rounded-2xl border border-[var(--ms-border-tint)] bg-[var(--ms-surface)]/90 px-5 py-4 shadow-sm md:flex"
          >
            <div className="flex size-12 items-center justify-center rounded-xl bg-[var(--ms-primary)] text-white shadow-sm">
              <GraduationCap className="size-6" />
            </div>
            <div className="space-y-1.5 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ms-primary)] px-2.5 py-0.5 text-[10px] font-bold text-white">
                <span className="size-1.5 rounded-full bg-[var(--ms-online-dot)]" />
                <span>Mentor Node</span>
              </span>
              <div className="flex items-center gap-1.5 rounded-lg border border-[var(--ms-border)] bg-[var(--ms-surface-muted)] px-2.5 py-1 text-[10px] font-semibold text-[var(--ms-muted)]">
                <Users className="size-3" />
                <span>Mentee</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Row */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-pressed={availableOnly}
            onClick={() => setAvailableOnly((prev) => !prev)}
            className={`inline-flex h-9 items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)] ${
              availableOnly
                ? 'border-[var(--ms-primary)] bg-[var(--ms-surface-tint)] text-[var(--ms-primary)]'
                : 'border-[var(--ms-border)] bg-[var(--ms-surface)] text-[var(--ms-ink-body)] hover:bg-[var(--ms-surface-muted)]'
            }`}
          >
            {availableOnly ? (
              <Check className="size-3.5" aria-hidden="true" />
            ) : (
              <Calendar className="size-3.5 text-[var(--ms-muted)]" aria-hidden="true" />
            )}
            <span>{t('mentorship.explore.availableThisWeek')}</span>
          </button>

          <span className="text-xs font-medium text-[var(--ms-muted)]">
            {t('mentorship.explore.mentorsCount', {
              count: availableOnly || normalizedQuery ? filteredMentors.length : availableMentorsCount,
            })}
          </span>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-[var(--ms-subtle)]"
          />
          <Input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={t('mentorship.explore.searchPlaceholder')}
            aria-label={t('mentorship.explore.searchPlaceholder')}
            className="!h-9 !rounded-xl !border-[var(--ms-border)] !ps-9 !text-xs"
          />
        </div>
      </div>

      {/* Empty States or Mentor Grid */}
      {mentors.length === 0 ? (
        <EmptyState
          icon={<Users className="size-5" />}
          title={t('mentorship.live.noMentorsTitle')}
          description={t('mentorship.live.noMentorsBody')}
        />
      ) : filteredMentors.length === 0 ? (
        <EmptyState
          icon={<Search className="size-5" />}
          title={t('mentorship.explore.emptyTitle')}
          description={t('mentorship.explore.emptyBody')}
          action={
            <Button variant="outline" size="sm" onClick={clearFilters}>
              {t('mentorship.explore.clearFilters')}
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredMentors.map((mentor) => {
            const firstAvailable = mentor.slots.find((slot) => slot.available);
            const isAvailable = Boolean(firstAvailable);
            const subtitle = [mentor.title, mentor.company].filter(Boolean).join(' • ');
            const slotLabel =
              mentor.nextAvailableLabel ??
              (firstAvailable
                ? `${firstAvailable.weekday}, ${firstAvailable.shortTime}`
                : t('mentorship.explore.noSlots'));

            return (
              <Card
                key={mentor.id}
                padded={false}
                className="mentor-directory-card flex flex-col justify-between rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)] transition hover:border-[var(--ms-border-tint)]"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <MentorAvatar
                      name={mentor.name}
                      avatarUrl={mentor.avatarUrl}
                      online={isAvailable}
                      className="size-12 rounded-2xl text-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <h2 className="truncate text-base font-bold text-[var(--ms-ink)]">
                        <bdi>{mentor.name}</bdi>
                      </h2>
                      {subtitle && (
                        <p className="mt-0.5 line-clamp-2 text-xs text-[var(--ms-muted)]">
                          <bdi>{subtitle}</bdi>
                        </p>
                      )}
                    </div>
                  </div>

                  {mentor.bio && (
                    <p className="mt-4 line-clamp-3 text-xs leading-relaxed text-[var(--ms-ink-body)]">
                      <bdi>{mentor.bio}</bdi>
                    </p>
                  )}
                </div>

                <div className="mt-5 space-y-3 border-t border-[var(--ms-border-soft)] pt-4">
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-[var(--ms-surface-muted)] px-3.5 py-2.5">
                    <div className="min-w-0">
                      {isAvailable ? (
                        <>
                          <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                            {t('mentorship.explore.nextAvailable')}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs font-semibold text-[var(--ms-ink)]">
                            <Calendar
                              className="size-3.5 shrink-0 text-[var(--ms-primary)]"
                              aria-hidden="true"
                            />
                            <span className="truncate">{slotLabel}</span>
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ms-ink-body)]">
                            <CalendarOff
                              className="size-3.5 shrink-0 text-[var(--ms-muted)]"
                              aria-hidden="true"
                            />
                            <span>{t('mentorship.explore.noSlots')}</span>
                          </p>
                          <p className="mt-0.5 text-[11px] text-[var(--ms-muted)]">
                            {t('mentorship.explore.checkAgainLater')}
                          </p>
                        </>
                      )}
                    </div>

                    <span className="shrink-0 rounded-full border border-[var(--ms-border)] bg-[var(--ms-surface)] px-2.5 py-1 text-[10px] font-semibold text-[var(--ms-muted)]">
                      {firstAvailable?.duration ??
                        t('mentorship.common.minutesShort', { count: 45 })}
                    </span>
                  </div>

                  {isAvailable ? (
                    <MentorshipPrimaryButton
                      size="sm"
                      onClick={() =>
                        navigate(ROUTES.mentorshipMentorProfile.replace(':id', mentor.id))
                      }
                      rightIcon={<ArrowRight className="size-3.5 rtl:rotate-180" />}
                      className="w-full !h-10 !text-xs"
                    >
                      {t('mentorship.explore.viewProfileArrow')}
                    </MentorshipPrimaryButton>
                  ) : (
                    <Link
                      to={ROUTES.mentorshipMentorProfile.replace(':id', mentor.id)}
                      className="flex h-10 w-full items-center justify-center gap-1.5 rounded-[10px] bg-[var(--ms-primary)] text-xs font-semibold text-white opacity-85 transition hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)]"
                    >
                      <span>{t('mentorship.explore.viewProfileArrow')}</span>
                      <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MentorsPage;
