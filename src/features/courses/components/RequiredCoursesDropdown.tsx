import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown } from 'lucide-react';

import { cn } from '@/shared/utils/cn';

import { REQUIRED_COURSES, type RequiredCourseStatus } from '@/features/courses/data/coursesScreensData';

function statusText(
  t: (key: string, options?: Record<string, unknown>) => string,
  status: RequiredCourseStatus,
  progress?: number,
) {
  if (status === 'completed') return t('courses.catalog.requiredStatus.completed');
  if (status === 'in-progress') return t('courses.catalog.requiredStatus.progress', { value: progress ?? 0 });
  return t('courses.catalog.requiredStatus.notStarted');
}

// Figma 300:65363 "Your Required Courses" dropdown.
export function RequiredCoursesDropdown({ className }: { className?: string }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={container} className={cn('relative w-full sm:w-[245px]', className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex h-12 w-full items-center justify-between gap-3 rounded-[12px] border border-border-default bg-background-card px-4 font-display text-sm font-semibold text-primary shadow-[0_2px_8px_rgba(17,27,51,0.06)] outline-none transition-colors hover:border-primary-lighter focus-visible:ring-2 focus-visible:ring-primary"
      >
        {t('courses.catalog.required')}
        <ChevronDown
          aria-hidden="true"
          className={cn('size-4 shrink-0 transition-transform', open && 'rotate-180')}
        />
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full z-40 mt-2 rounded-[12px] border border-border-default bg-background-card p-2 shadow-[0_16px_36px_rgba(13,36,85,0.16)]"
        >
          <ul className="space-y-1">
            {REQUIRED_COURSES.map((course) => (
              <li
                key={course.id}
                className={cn(
                  'rounded-[8px] px-2.5 py-2.5',
                  course.status === 'in-progress' && 'bg-primary-lightest',
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      'flex size-7 shrink-0 items-center justify-center rounded-full font-display text-[13px] font-semibold leading-5',
                      course.status === 'completed' && 'bg-status-success-bg text-status-success-dark',
                      course.status === 'in-progress' && 'bg-primary text-background-card',
                      course.status === 'not-started' && 'bg-background-subtle text-text-on-light-secondary',
                    )}
                  >
                    {course.index}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={cn(
                        'truncate font-display text-sm font-medium leading-5',
                        course.status === 'in-progress' ? 'text-primary' : 'text-text-on-light',
                      )}
                    >
                      {course.title}
                    </p>
                    <p
                      className={cn(
                        'font-display text-xs leading-[18px]',
                        course.status === 'completed' && 'text-status-success-dark',
                        course.status === 'in-progress' && 'text-primary',
                        course.status === 'not-started' && 'text-text-on-light-secondary',
                      )}
                    >
                      {statusText(t, course.status, course.progress)}
                    </p>
                  </div>
                </div>
                {course.status === 'in-progress' && course.progress ? (
                  <div className="mt-2 h-1 w-full rounded-pill bg-primary-lighter">
                    <div className="h-1 rounded-pill bg-primary" style={{ width: `${course.progress}%` }} />
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default RequiredCoursesDropdown;
