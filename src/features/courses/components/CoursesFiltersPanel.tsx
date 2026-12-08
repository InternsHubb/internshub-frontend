import { useTranslation } from 'react-i18next';
import { Check, ChevronUp } from 'lucide-react';

import { cn } from '@/shared/utils/cn';

import { LEVEL_OPTIONS, TRACK_OPTIONS } from '@/features/courses/data/coursesScreensData';

type FilterOption = string;

function CheckboxRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden="true"
        className={cn(
          'flex size-[18px] shrink-0 items-center justify-center rounded-[4px] border transition-colors',
          'border-border-default bg-background-card text-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-1',
          checked && 'border-primary bg-primary',
        )}
      >
        {checked && <Check className="size-3" strokeWidth={3} />}
      </span>
      <span className="font-display text-sm leading-5 text-text-on-light-secondary">{label}</span>
    </label>
  );
}

type CoursesFiltersPanelProps = {
  tracks: FilterOption[];
  levels: FilterOption[];
  onToggleTrack: (value: string) => void;
  onToggleLevel: (value: string) => void;
  onClear: () => void;
  onApply: () => void;
  className?: string;
};

// Figma 300:65393 "Filters" panel (default and selected states).
export function CoursesFiltersPanel({
  tracks,
  levels,
  onToggleTrack,
  onToggleLevel,
  onClear,
  onApply,
  className,
}: CoursesFiltersPanelProps) {
  const { t } = useTranslation();
  const hasSelection = tracks.length > 0 || levels.length > 0;

  return (
    <section
      aria-label={t('courses.catalog.filters.title')}
      className={cn(
        'w-[308px] max-w-[calc(100vw-2rem)] rounded-2xl border border-gray-faint bg-background-card p-6 shadow-[0_16px_36px_rgba(13,36,85,0.16)]',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-normal text-text-on-light">{t('courses.catalog.filters.title')}</h2>
        <button
          type="button"
          onClick={onClear}
          className="rounded font-display text-xs leading-4 text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-primary"
        >
          {t('courses.catalog.filters.clearAll')}
        </button>
      </div>

      <div className="mt-5 border-t border-gray-hairline pt-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm leading-5 text-text-on-light-secondary">
            {t('courses.catalog.filters.track')}
          </h3>
          <ChevronUp className="size-3.5 text-text-on-light-muted" aria-hidden="true" />
        </div>
        <div className="mt-2">
          {TRACK_OPTIONS.map((option) => (
            <CheckboxRow
              key={option}
              label={option}
              checked={tracks.includes(option)}
              onChange={() => onToggleTrack(option)}
            />
          ))}
        </div>
      </div>

      <div className="mt-4 border-t border-gray-hairline pt-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm leading-5 text-text-on-light-secondary">
            {t('courses.catalog.filters.level')}
          </h3>
          <ChevronUp className="size-3.5 text-text-on-light-muted" aria-hidden="true" />
        </div>
        <div className="mt-2">
          {LEVEL_OPTIONS.map((option) => (
            <CheckboxRow
              key={option}
              label={option}
              checked={levels.includes(option)}
              onChange={() => onToggleLevel(option)}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onApply}
        className={cn(
          'mt-6 flex h-11 w-full items-center justify-center rounded-[12px] font-display text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
          hasSelection
            ? 'bg-primary text-white hover:bg-primary-dark'
            : 'cursor-default bg-background-disabled text-text-disabled',
        )}
        aria-disabled={!hasSelection}
      >
        {hasSelection
          ? t('courses.catalog.filters.applyFilter')
          : t('courses.catalog.filters.applyFilters')}
      </button>
    </section>
  );
}

export default CoursesFiltersPanel;
