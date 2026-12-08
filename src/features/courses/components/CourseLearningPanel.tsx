import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, ChevronDown, Lock, Play, Volume2 } from 'lucide-react';

import { cn } from '@/shared/utils/cn';

import {
  COURSE_STATS,
  LEARNING_PANEL_MODULES,
  type LessonStatus,
} from '@/features/courses/data/coursesScreensData';

function ProgressRing({ completed, total, label }: { completed: number; total: number; label: string }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? completed / total : 0;
  const offset = circumference * (1 - ratio);

  return (
    <div className="relative mx-auto size-[152px]">
      <svg viewBox="0 0 132 132" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="66" cy="66" r={radius} fill="none" stroke="var(--color-primary-lighter)" strokeWidth="10" />
        <circle
          cx="66"
          cy="66"
          r={radius}
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p dir="ltr" className="font-display text-2xl font-bold leading-7 text-text-on-light">
          {completed} / {total}
        </p>
        <p className="whitespace-nowrap font-display text-[11px] leading-4 text-text-on-light-secondary">{label}</p>
      </div>
    </div>
  );
}

function LessonIcon({ status, index }: { status: LessonStatus; index: string }) {
  if (status === 'completed') {
    return (
      <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-status-success-bg text-status-success-dark">
        <Check className="size-4" strokeWidth={3} aria-hidden="true" />
      </span>
    );
  }
  if (status === 'in-progress') {
    return (
      <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-primary-lightest text-primary">
        <Play className="size-3.5 fill-current" aria-hidden="true" />
      </span>
    );
  }
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] font-display text-xs font-medium text-text-on-light-muted">
      {index}
    </span>
  );
}

type CourseLearningPanelProps = {
  showEnrolledRing?: boolean;
  completed?: boolean;
  defaultOpen?: boolean;
  className?: string;
};

// Figma 300:71192 "Course learning panel", used by the enrolled details (300:67163 / 300:71934),
// the completed details (300:71406), and the video screens (300:67693 / 300:68077 / 300:68461).
export function CourseLearningPanel({
  showEnrolledRing = false,
  completed = false,
  defaultOpen = true,
  className,
}: CourseLearningPanelProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(defaultOpen);
  const totalLessons = COURSE_STATS.lessonCount;
  const completedLessons = completed ? totalLessons : COURSE_STATS.completedLessons;
  const progress = completed ? 100 : COURSE_STATS.progress;
  const lessonsRemaining = totalLessons - completedLessons;
  const remainingHours = completed ? 0 : 13;
  const finishedHours = completed ? COURSE_STATS.totalHours : 5;
  const moduleLessons = completed ? totalLessons : COURSE_STATS.moduleLessons;
  const moduleCompleted = completed ? totalLessons : COURSE_STATS.moduleCompleted;

  return (
    <div className={cn('space-y-6', className)}>
      <section className="rounded-[24px] bg-background-card p-5 shadow-[0_10px_30px_rgba(10,28,70,0.18)] sm:p-6">
        {showEnrolledRing && (
          <>
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold text-text-on-light">
                {completed ? t('courses.details.courseCompleted') : t('courses.details.youreEnrolled')}
              </h2>
              <span aria-hidden="true" className="text-[22px] leading-none text-status-warning">
                ✦
              </span>
            </div>
            <div className="mt-5">
              <ProgressRing
                completed={completedLessons}
                total={totalLessons}
                label={t(completed ? 'courses.details.lessonsCompleted' : 'courses.details.lessonCompleted')}
              />
            </div>
          </>
        )}

        <div className={cn('rounded-[16px] bg-primary-lightest p-4', showEnrolledRing && 'mt-6')}>
          <h2 className="font-display text-lg font-semibold text-text-on-light">{t('courses.details.courseProgress')}</h2>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-2 min-w-0 flex-1 rounded-pill bg-white">
              <div
                className={cn('h-2 rounded-pill', completed ? 'bg-status-success' : 'bg-primary')}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-display text-xs font-semibold text-text-on-light-secondary">{progress}%</span>
          </div>
          <dl className="mt-4 space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <dt className="font-display text-xs text-text-on-light-secondary">{t('courses.details.remaining')}</dt>
              <dd className="font-display text-xs text-text-on-light-secondary">
                <bdi>{t('courses.details.lessonsHours', { lessons: lessonsRemaining, hours: remainingHours })}</bdi>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="font-display text-xs text-status-success-dark">
                {t(completed ? 'courses.details.completed' : 'courses.details.finished')}
              </dt>
              <dd className="font-display text-xs text-status-success-dark">
                <bdi>{t('courses.details.lessonsHours', { lessons: completedLessons, hours: finishedHours })}</bdi>
              </dd>
            </div>
          </dl>
        </div>

        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="mt-6 flex w-full items-center justify-between gap-3 rounded-lg text-start outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="font-display text-xl font-semibold text-text-on-light">{t('courses.details.courseContent')}</span>
          <ChevronDown
            aria-hidden="true"
            className={cn('size-5 text-text-on-light-muted transition-transform', open && 'rotate-180')}
          />
        </button>

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="font-display text-xs text-text-on-light-secondary">{t('courses.details.moduleProgress')}</p>
          <p className="font-display text-xs font-medium text-text-on-light-secondary">
            {t('courses.details.lessonsCount', { done: moduleCompleted, total: moduleLessons })}
          </p>
        </div>
        <div className={cn('mt-2 h-1.5 rounded-pill', completed ? 'bg-status-success-bg' : 'bg-primary-lighter')}>
          <div
            className={cn('h-1.5 rounded-pill', completed ? 'bg-status-success' : 'bg-primary')}
            style={{ width: `${(moduleCompleted / moduleLessons) * 100}%` }}
          />
        </div>

        <div
          className={cn(
            'grid transition-[grid-template-rows,opacity]',
            open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <ul className="mt-4 space-y-3">
              {LEARNING_PANEL_MODULES.map((module) => (
                <li key={module.id}>
                  <div className="flex items-center gap-2.5 py-1">
                    <span className="flex size-5 items-center justify-center rounded-[6px] bg-status-success-bg text-status-success-dark">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <p className="font-display text-sm font-semibold text-text-on-light">{module.title}</p>
                  </div>
                  <ul className="mt-1 space-y-1.5">
                    {module.lessons.map((lesson) => {
                      const status: LessonStatus = completed ? 'completed' : lesson.status;
                      const isCurrent = !completed && lesson.current;
                      const meta = completed && lesson.current ? t('courses.details.completed') : lesson.meta;
                      return (
                        <li
                          key={lesson.id}
                          className={cn('flex items-center gap-2.5 rounded-[10px] px-1.5 py-1.5', isCurrent && 'bg-primary-lightest')}
                        >
                          <LessonIcon status={status} index={lesson.id.split('-')[1]?.padStart(2, '0') ?? ''} />
                          <div className="min-w-0 flex-1">
                            <p
                              className={cn(
                                'break-words font-display text-sm leading-5',
                                isCurrent ? 'font-semibold text-primary' : 'text-text-on-light-secondary',
                              )}
                            >
                              {lesson.title}
                            </p>
                            <p
                              className={cn(
                                'font-display text-[11px] leading-4',
                                status === 'completed' ? 'text-status-success-dark' : 'text-text-on-light-muted',
                              )}
                            >
                              <bdi>{meta}</bdi>
                            </p>
                          </div>
                          {isCurrent && <Volume2 className="size-4 shrink-0 text-primary" aria-hidden="true" />}
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <div className="flex items-center gap-2.5">
                <span className="flex size-4 items-center justify-center rounded-full border-2 border-primary bg-primary">
                  <span className="size-1.5 rounded-full bg-white" />
                </span>
                <p className="font-display text-sm font-semibold text-text-on-light">{t('courses.details.finalQuiz')}</p>
              </div>
              <div className="mt-2 flex items-start gap-2.5 rounded-[10px] border border-border-default px-3 py-2.5">
                <Lock className="mt-0.5 size-4 shrink-0 text-text-on-light-secondary" aria-hidden="true" />
                <div>
                  <p className="font-display text-sm leading-5 text-text-on-light-secondary">{t('courses.details.finalQuiz')}</p>
                  <p className="font-display text-[11px] leading-4 text-text-on-light-muted">{t('courses.details.finalQuizHint')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CourseLearningPanel;
