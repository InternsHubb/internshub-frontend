import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, Check, ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import {
  OnboardingActions,
  OnboardingCard,
  OnboardingChip,
  OnboardingFrame,
  OnboardingHeading,
  OnboardingSubheading,
  StepChip,
} from '@/features/onboarding/components/shell/OnboardingShell';
import { getCurriculumForPackage, getPackageById } from '@/features/onboarding/data/packages.mock';
import { useOnboarding } from '@/features/onboarding/store/onboarding.store';

export function ChoosePlanScreen() {
  const { t, i18n } = useTranslation();
  const { state, packages, tracks, selectPackage, toggleTrack, goToScreen } = useOnboarding();

  const [carouselStart, setCarouselStart] = useState(0);
  const [trackLimitNotice, setTrackLimitNotice] = useState(false);

  const selectedPkg = getPackageById(state.selectedPackageId);
  const primaryTrack = state.selectedTrackIds[0] ?? 'frontend';

  const visibleTracks = useMemo(() => {
    const windowSize = 4;
    if (tracks.length <= windowSize) return tracks;
    return Array.from({ length: windowSize }, (_, offset) => tracks[(carouselStart + offset) % tracks.length]);
  }, [carouselStart, tracks]);

  // Package-specific curriculum preview respecting strict 3m vs 6m vs 12m rules
  const packageCurriculum = useMemo(
    () => getCurriculumForPackage(selectedPkg.id, primaryTrack),
    [primaryTrack, selectedPkg.id],
  );

  const handleTrackClick = (trackId: typeof tracks[number]['id']) => {
    const outcome = toggleTrack(trackId);
    setTrackLimitNotice(outcome === 'limit');
  };

  return (
    <OnboardingFrame>
      <StepChip>{t('onboarding.plans.stepChip')}</StepChip>
      <OnboardingHeading
        lead={t('onboarding.plans.titleLead')}
        accent={t('onboarding.plans.titleAccent')}
      />
      <OnboardingSubheading>{t('onboarding.plans.subtitle')}</OnboardingSubheading>

      {/* Three Package Cards aligned at bottom */}
      <div className="mt-10 grid grid-cols-1 items-end justify-center gap-6 md:grid-cols-3 lg:mx-auto lg:max-w-[960px]">
        {packages.map((pkg) => {
          const selected = pkg.id === state.selectedPackageId;
          const formattedPrice = new Intl.NumberFormat(i18n.language).format(pkg.pricePerMonthEgp);

          return (
            <div
              key={pkg.id}
              onClick={() => {
                selectPackage(pkg.id);
                setTrackLimitNotice(false);
              }}
              className={cn(
                'relative cursor-pointer rounded-[16px] p-6 transition-all',
                selected
                  ? 'bg-gradient-to-b from-[#14377D] to-[#0B1B4D] text-white shadow-[var(--ob-shadow-elevated)] md:-translate-y-3'
                  : 'border border-[var(--ob-border)] bg-white text-[var(--ob-navy)] hover:border-[var(--ob-blue-700)]/45',
              )}
            >
              {/* Folded corner detail matching Figma */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute end-0 top-0 size-6"
                style={{
                  background:
                    'linear-gradient(225deg, #F5F8FD 0 50%, rgba(15,23,42,0.10) 50% 100%)',
                  borderTopRightRadius: '16px',
                }}
              />

              {pkg.badgeKey && (
                <span className="absolute -top-3 start-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--ob-mint-300)] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-[var(--ob-navy)] rtl:translate-x-1/2">
                  {t(pkg.badgeKey)}
                </span>
              )}

              <div className="flex items-center gap-2.5">
                <span
                  className={cn(
                    'grid size-7 shrink-0 place-items-center rounded-full',
                    selected
                      ? 'bg-white/15 text-white'
                      : 'bg-[var(--ob-chip-blue)] text-[var(--ob-blue-700)]',
                  )}
                >
                  <Check className="size-3.5 stroke-[2.6]" aria-hidden="true" />
                </span>
                <p className="text-[14px] font-bold">{t(pkg.titleKey)}</p>
              </div>

              <div className="mt-3 flex items-baseline gap-1.5">
                <span
                  className={cn(
                    'text-[30px] font-extrabold tracking-tight',
                    selected ? 'text-white' : 'text-[var(--ob-blue-700)]',
                  )}
                >
                  {formattedPrice}
                </span>
                <span
                  className={cn(
                    'text-[11px]',
                    selected ? 'text-white/75' : 'text-[var(--ob-slate-400)]',
                  )}
                >
                  {t('onboarding.plans.perMonthUnit')}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {pkg.featureKeys.map((key, idx) => {
                  const isNoCoursesItem = !pkg.includesCourses && idx === pkg.featureKeys.length - 1;
                  return (
                    <li key={key} className="flex items-start gap-2 text-[12px] leading-4">
                      {isNoCoursesItem ? (
                        <Lock
                          className={cn(
                            'mt-0.5 size-3.5 shrink-0',
                            selected ? 'text-[var(--ob-mint-300)]' : 'text-[var(--ob-amber-800)]',
                          )}
                          aria-hidden="true"
                        />
                      ) : (
                        <Check
                          className={cn(
                            'mt-0.5 size-3.5 shrink-0 stroke-[2.6]',
                            selected ? 'text-[var(--ob-mint-300)]' : 'text-[var(--ob-green-600)]',
                          )}
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={cn(
                          selected ? 'text-white/90' : 'text-[#475569]',
                          isNoCoursesItem && 'font-semibold',
                        )}
                      >
                        {t(key)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <button
                type="button"
                aria-pressed={selected}
                onClick={(e) => {
                  e.stopPropagation();
                  selectPackage(pkg.id);
                  if (selected && state.selectedTrackIds.length > 0) {
                    goToScreen('complete-payment');
                  }
                }}
                className={cn(
                  'mt-5 h-10 w-full rounded-xl text-[12.5px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                  selected
                    ? 'bg-white text-[var(--ob-navy)] hover:bg-white/90'
                    : 'border border-[var(--ob-navy)] bg-white text-[var(--ob-navy)] hover:bg-[var(--ob-chip-blue)]/40',
                )}
              >
                {selected ? t('onboarding.plans.startNow') : t('onboarding.plans.choosePlan')}
              </button>
            </div>
          );
        })}
      </div>

      {/* Explicit Package Curriculum Rule Summary */}
      <OnboardingCard className="mt-8 p-5">
        {!selectedPkg.includesCourses ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--ob-amber-100)] text-[var(--ob-amber-800)]">
                <Lock className="size-4.5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--ob-navy)]">
                  {t('onboarding.plans.noCoursesTitle')}
                </p>
                <p className="mt-0.5 text-xs text-[var(--ob-slate-500)]">
                  {t('onboarding.plans.noCoursesBody')}
                </p>
              </div>
            </div>
            <OnboardingChip tone="amber">
              {t('onboarding.plans.coursesNotIncludedChip')}
            </OnboardingChip>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--ob-chip-blue)] text-[var(--ob-blue-700)]">
                  <BookOpen className="size-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[var(--ob-navy)]">
                    {t(
                      selectedPkg.durationMonths === 12
                        ? 'onboarding.plans.curriculumTitle12m'
                        : 'onboarding.plans.curriculumTitle6m',
                    )}
                  </h2>
                  <p className="text-xs text-[var(--ob-slate-500)]">
                    {t('onboarding.plans.curriculumNote', {
                      months: selectedPkg.durationMonths,
                      curriculumId: selectedPkg.curriculumId,
                    })}
                  </p>
                </div>
              </div>
              <OnboardingChip tone="green">
                {t('onboarding.plans.coursesCountBadge', { count: packageCurriculum.length })}
              </OnboardingChip>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {packageCurriculum.map((course, idx) => (
                <div
                  key={course.id}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--ob-border)] bg-[var(--ob-input-fill)]/45 p-3"
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--ob-chip-blue)] text-[11px] font-bold text-[var(--ob-blue-700)]">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[var(--ob-navy)]">
                      {t(course.titleKey, course.defaultTitle)}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-[var(--ob-slate-400)]">
                      {course.hoursLabel}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </OnboardingCard>

      {/* Technology Track Picker */}
      <div className="mt-10 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-[18px] font-bold text-[var(--ob-navy)]">
            {t('onboarding.plans.tracksHeading')}
          </h2>
          <p className="mt-1 text-[13px] text-[var(--ob-slate-500)]">
            {t('onboarding.plans.tracksSubtitle', {
              months: selectedPkg.durationMonths,
              max: selectedPkg.maxTracks,
            })}
          </p>
        </div>
        <p className="text-[11px] text-[var(--ob-slate-400)]">
          {t('onboarding.plans.catalogNote')}
        </p>
      </div>

      {trackLimitNotice && (
        <p role="status" className="mt-2 text-xs font-semibold text-[var(--ob-amber-800)]">
          {t('onboarding.plans.trackLimitReached', { max: selectedPkg.maxTracks })}
        </p>
      )}

      {state.selectedTrackIds.length === 0 && (
        <p role="alert" className="mt-2 text-xs font-semibold text-[var(--ob-red-700)]">
          {t('onboarding.plans.trackRequiredError')}
        </p>
      )}

      <div className="mt-4 flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          aria-label={t('onboarding.plans.prevTracks')}
          onClick={() =>
            setCarouselStart((prev) => (prev - 1 + tracks.length) % tracks.length)
          }
          className="grid size-9 shrink-0 place-items-center rounded-full border border-[var(--ob-border)] bg-white text-[var(--ob-slate-500)] transition hover:border-[var(--ob-blue-700)] hover:text-[var(--ob-blue-700)]"
        >
          <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
        </button>

        <div className="grid flex-1 grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTracks.map((track) => {
            const isSelected = state.selectedTrackIds.includes(track.id);
            return (
              <button
                key={track.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleTrackClick(track.id)}
                className={cn(
                  'rounded-[12px] border p-3.5 text-start transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ob-blue-700)]',
                  isSelected
                    ? 'border-[var(--ob-blue-700)] bg-[#EEF6FF]'
                    : 'border-[var(--ob-border)] bg-white hover:border-[var(--ob-blue-700)]/50',
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-bold text-[var(--ob-navy)]">
                      {t(track.nameKey)}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[var(--ob-slate-400)]">
                      {track.stackLabel}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-0.5 grid size-4 shrink-0 place-items-center rounded-[4px] border',
                      isSelected
                        ? 'border-[var(--ob-blue-700)] bg-[var(--ob-blue-700)] text-white'
                        : 'border-[#CBD5E1] bg-white',
                    )}
                  >
                    {isSelected && <Check className="size-3 stroke-[3]" />}
                  </span>
                </div>
                <p className="mt-2 text-[11px] leading-[1.35] text-[var(--ob-slate-500)]">
                  {t(track.descriptionKey)}
                </p>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-label={t('onboarding.plans.nextTracks')}
          onClick={() => setCarouselStart((prev) => (prev + 1) % tracks.length)}
          className="grid size-9 shrink-0 place-items-center rounded-full border border-[var(--ob-border)] bg-white text-[var(--ob-slate-500)] transition hover:border-[var(--ob-blue-700)] hover:text-[var(--ob-blue-700)]"
        >
          <ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" />
        </button>
      </div>

      <OnboardingActions
        onBack={() =>
          goToScreen(state.profileEntryMode === 'cv' ? 'review-details' : 'enter-details')
        }
        nextLabel={t('onboarding.plans.continueToPayment')}
        onNext={() => goToScreen('complete-payment')}
        nextDisabled={state.selectedTrackIds.length === 0}
      />
    </OnboardingFrame>
  );
}
