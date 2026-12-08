import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';

import { cn } from '@/shared/utils/cn';

import { CoursesEmptyState } from '@/features/courses/components/CoursesEmptyState';
import { CoursesFiltersPanel } from '@/features/courses/components/CoursesFiltersPanel';
import { CoursesShell } from '@/features/courses/components/CoursesShell';
import { CatalogCourseCard, EnrolledCourseCard, FinishedCourseCard } from '@/features/courses/components/CourseCard';
import { ProfilePanel } from '@/features/courses/components/ProfilePanel';
import { RequiredCoursesDropdown } from '@/features/courses/components/RequiredCoursesDropdown';
import { UpgradePlans } from '@/features/courses/components/UpgradePlans';
import { POPULAR_COURSES, TRACK_COURSES } from '@/features/courses/data/coursesScreensData';

type CatalogState = 'catalog' | 'locked' | 'plans' | 'my';

type SortKey = 'most-popular' | 'newest' | 'az';

const SORT_KEYS: SortKey[] = ['most-popular', 'newest', 'az'];

function readState(value: string | null): CatalogState {
  return value === 'locked' || value === 'plans' || value === 'my' ? value : 'catalog';
}

function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="font-display text-xl font-semibold text-text-on-light sm:text-2xl">
      {children}
    </h2>
  );
}

// Course catalog and its READY Figma states:
// 300:65529 catalog · 300:64807 locked · 300:65085 locked + growth plans · 300:66398 your courses.
export const Courses6mPage: React.FC<{ embedded?: boolean }> = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const state = readState(searchParams.get('state'));

  const [filterOpen, setFilterOpen] = useState(false);
  const [appliedTracks, setAppliedTracks] = useState<string[]>([]);
  const [appliedLevels, setAppliedLevels] = useState<string[]>([]);
  const [draftTracks, setDraftTracks] = useState<string[]>([]);
  const [draftLevels, setDraftLevels] = useState<string[]>([]);
  const [sort, setSort] = useState<SortKey>('most-popular');

  const toggle = (list: string[], value: string) =>
    list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

  const openFilters = () => {
    setDraftTracks(appliedTracks);
    setDraftLevels(appliedLevels);
    setFilterOpen((open) => !open);
  };

  const clearFilters = () => {
    setDraftTracks([]);
    setDraftLevels([]);
    setAppliedTracks([]);
    setAppliedLevels([]);
  };

  const applyFilters = () => {
    setAppliedTracks(draftTracks);
    setAppliedLevels(draftLevels);
    setFilterOpen(false);
  };

  const courses = useMemo(() => {
    const matched = TRACK_COURSES.filter(
      (course) =>
        (appliedTracks.length === 0 ||
          appliedTracks.some((track) => course.category.toLowerCase().includes(track.split(' ')[0].toLowerCase()))) &&
        (appliedLevels.length === 0 || appliedLevels.includes(course.level)),
    );

    if (sort === 'az') return [...matched].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === 'most-popular') return [...matched].sort((a, b) => b.rating - a.rating);
    return matched;
  }, [appliedTracks, appliedLevels, sort]);

  const activeFilterCount = appliedTracks.length + appliedLevels.length;
  const isLocked = state === 'locked' || state === 'plans';

  if (state === 'my') {
    return (
      <CoursesShell rightRail={<ProfilePanel variant="enrolled" />} showYourCourses>
        <h1 className="sr-only">{t('courses.catalog.yourCourses')}</h1>

        <section aria-labelledby="your-courses-title">
          <SectionHeading id="your-courses-title">{t('courses.catalog.yourCourses')}</SectionHeading>
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <EnrolledCourseCard progress="in-progress" />
            <EnrolledCourseCard progress="in-progress" updated />
            <EnrolledCourseCard progress="in-progress" />
          </div>
        </section>

        <section aria-labelledby="finished-courses-title" className="mt-10">
          <SectionHeading id="finished-courses-title">{t('courses.catalog.finishedCourses')}</SectionHeading>
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <FinishedCourseCard />
            <FinishedCourseCard />
            <FinishedCourseCard />
          </div>
        </section>
      </CoursesShell>
    );
  }

  if (isLocked) {
    return (
      <CoursesShell rightRail={<ProfilePanel variant="locked" />}>
        <div className="flex flex-col items-center">
          <CoursesEmptyState variant={state === 'plans' ? 'upgrade' : 'locked'} />
          {state === 'plans' && <UpgradePlans />}
        </div>
      </CoursesShell>
    );
  }

  return (
    <CoursesShell>
      <h1 className="sr-only">{t('courses.shell.nav.courses')}</h1>

      <div className="flex flex-wrap items-center gap-3">
        <RequiredCoursesDropdown />

        <div className="ms-auto flex items-center gap-2.5">
          <label className="relative inline-flex h-12 items-center rounded-[12px] border border-border-default bg-background-card ps-4 pe-9 text-sm font-semibold text-primary shadow-[0_2px_8px_rgba(17,27,51,0.06)] focus-within:ring-2 focus-within:ring-primary">
            <span className="sr-only">{t('courses.catalog.sortLabel')}</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="max-w-[190px] cursor-pointer appearance-none truncate bg-transparent font-display text-sm font-semibold text-primary outline-none"
            >
              {SORT_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t(`courses.catalog.sortOptions.${key}`)}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute end-3.5 size-4" aria-hidden="true" />
          </label>

          <div className="relative">
            <button
              type="button"
              aria-expanded={filterOpen}
              onClick={openFilters}
              className={cn(
                'flex h-12 items-center gap-2 rounded-[12px] border px-4 font-display text-sm font-semibold shadow-[0_2px_8px_rgba(17,27,51,0.06)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary',
                activeFilterCount > 0
                  ? 'border-primary bg-primary text-white hover:bg-primary-dark'
                  : 'border-border-default bg-background-card text-primary hover:border-primary-lighter',
              )}
            >
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              {t('courses.catalog.filters.button')}
              {activeFilterCount > 0 && (
                <span className="flex size-5 items-center justify-center rounded-full bg-white font-display text-[11px] font-bold text-primary">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {filterOpen && (
              <CoursesFiltersPanel
                className="absolute end-0 top-full z-30 mt-3"
                tracks={draftTracks}
                levels={draftLevels}
                onToggleTrack={(value) => setDraftTracks((current) => toggle(current, value))}
                onToggleLevel={(value) => setDraftLevels((current) => toggle(current, value))}
                onClear={clearFilters}
                onApply={applyFilters}
              />
            )}
          </div>
        </div>
      </div>

      <section aria-labelledby="track-courses-title" className="mt-8">
        <SectionHeading id="track-courses-title">{t('courses.catalog.trackTitle')}</SectionHeading>
        {courses.length > 0 ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => (
              <CatalogCourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-[16px] border border-dashed border-border-default bg-gray-faint px-6 py-10 text-center font-display text-sm text-text-on-light-secondary">
            {t('courses.catalog.noResults')}
          </p>
        )}
      </section>

      <section aria-labelledby="popular-courses-title" className="mt-10">
        <SectionHeading id="popular-courses-title">{t('courses.catalog.popularTitle')}</SectionHeading>
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {POPULAR_COURSES.map((course) => (
            <CatalogCourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </CoursesShell>
  );
};

export default Courses6mPage;
