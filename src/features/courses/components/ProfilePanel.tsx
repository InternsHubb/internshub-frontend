import { useTranslation } from 'react-i18next';
import { Briefcase, Code2, Globe, Lock, MessageCircle } from 'lucide-react';

import { cn } from '@/shared/utils/cn';

import { PROFILE, REQUIRED_COURSES, type RequiredCourseStatus } from '@/features/courses/data/coursesScreensData';

function statusLabel(t: (key: string, options?: Record<string, unknown>) => string, status: RequiredCourseStatus, progress?: number) {
  if (status === 'completed') return t('courses.catalog.requiredStatus.completed');
  if (status === 'in-progress') return t('courses.catalog.requiredStatus.progress', { value: progress ?? 0 });
  return t('courses.catalog.requiredStatus.notStarted');
}

type ProfilePanelProps = {
  variant?: 'locked' | 'enrolled';
};

// Figma "Profile" rail on 300:64807 / 300:65085 (locked) and 300:66398 (enrolled).
export function ProfilePanel({ variant = 'locked' }: ProfilePanelProps) {
  const { t } = useTranslation();
  const isLocked = variant === 'locked';

  return (
    <section aria-labelledby="courses-profile-title" className="rounded-[24px] bg-background-card p-6 shadow-[0_10px_30px_rgba(10,28,70,0.18)]">
      <h2 id="courses-profile-title" className="font-display text-xl font-semibold text-text-on-light">
        {t('courses.profile.title')}
      </h2>

      <div className="mt-6 flex flex-col items-center text-center">
        <div className="relative">
          <span className="flex size-[98px] items-center justify-center rounded-full bg-linear-to-br from-primary-light to-primary font-display text-[32px] font-semibold text-white shadow-[0_8px_20px_rgba(27,71,160,0.28)]">
            {PROFILE.initials}
          </span>
          <span className="absolute -end-0.5 bottom-1 flex size-7 items-center justify-center rounded-full bg-background-card">
            <span className="flex size-6 items-center justify-center rounded-full bg-secondary text-primary-darker">
              <MessageCircle className="size-3.5" aria-hidden="true" />
            </span>
          </span>
        </div>
        <p className="mt-4 font-display text-lg font-semibold leading-6 text-text-on-light">{PROFILE.name}</p>
        <p className="mt-1 font-display text-sm leading-5 text-text-on-light-muted">{PROFILE.role}</p>

        {isLocked && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-pill bg-status-error-bg px-4 py-1.5 font-display text-xs font-medium text-status-error-dark">
            <span aria-hidden="true" className="size-2 rounded-full bg-status-error" />
            {t('courses.profile.lockedForPlan')}
          </p>
        )}

        <div className="mt-5 flex items-center gap-3">
          {[Globe, Briefcase, Code2].map((Icon, index) => (
            <span
              key={index}
              className="flex size-9 items-center justify-center rounded-full bg-primary-lightest text-primary"
            >
              <Icon className="size-4" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      <div className="my-6 h-px bg-gray-hairline" />

      <div className="space-y-5">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex size-3.5 items-center justify-center rounded-full border-2 border-primary bg-primary">
              <span className="size-1.5 rounded-full bg-white" />
            </span>
            <p className="font-display text-sm font-semibold text-primary">{t('courses.profile.stage1')}</p>
          </div>

          {isLocked ? (
            <div className="ms-0.5 mt-2.5 border-s border-primary-lighter ps-4">
              <p className="flex items-start gap-2 font-display text-sm leading-5 text-text-on-light-secondary">
                <Lock className="mt-0.5 size-4 shrink-0 text-text-on-light-muted" aria-hidden="true" />
                <span>{t('courses.profile.stage1Locked')}</span>
              </p>
              <p className="mt-1 font-display text-xs leading-5 text-text-on-light-muted">
                {t('courses.profile.stage1Hint')}
              </p>
            </div>
          ) : (
            <div className="mt-3">
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-sm font-semibold text-primary">{t('courses.profile.requiredTrack')}</p>
                <p className="font-display text-xs font-semibold text-primary">65%</p>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-pill bg-primary-lighter">
                <div className="h-1.5 w-[65%] rounded-pill bg-primary" />
              </div>
              <p className="mt-2 font-display text-xs leading-5 text-text-on-light-secondary">
                {t('courses.profile.requiredHint')}
              </p>

              <ul className="mt-4 space-y-1.5">
                {REQUIRED_COURSES.map((course) => (
                  <li
                    key={course.id}
                    className={cn(
                      'rounded-[10px] px-2.5 py-2',
                      course.status === 'in-progress' && 'bg-primary-lightest',
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          'flex size-7 shrink-0 items-center justify-center rounded-full font-display text-xs font-semibold',
                          course.status === 'completed' && 'bg-status-success-bg text-status-success-dark',
                          course.status === 'in-progress' && 'bg-primary text-white',
                          course.status === 'not-started' && 'bg-background-subtle text-text-on-light-secondary',
                        )}
                      >
                        {course.index}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-medium text-text-on-light">{course.title}</p>
                        <p
                          className={cn(
                            'font-display text-xs leading-4',
                            course.status === 'completed' && 'text-status-success-dark',
                            course.status === 'in-progress' && 'text-primary',
                            course.status === 'not-started' && 'text-text-on-light-muted',
                          )}
                        >
                          {statusLabel(t, course.status, course.progress)}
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

        <div>
          <div className="flex items-center gap-2.5">
            <span className="size-3.5 rounded-full border-2 border-gray-light bg-background-card" />
            <p className="font-display text-sm font-medium text-text-on-light-secondary">{t('courses.profile.stage2')}</p>
          </div>
          <div className="ms-0.5 mt-2.5 border-s border-gray-lighter ps-4">
            <p className="flex items-start gap-2 font-display text-sm leading-5 text-text-on-light-secondary">
              <Lock className="mt-0.5 size-4 shrink-0 text-text-on-light-muted" aria-hidden="true" />
              <span>{t('courses.profile.stage2Locked')}</span>
            </p>
            <p className="mt-1 font-display text-xs leading-5 text-text-on-light-muted">{t('courses.profile.stage2Hint')}</p>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2.5">
            <span className="size-3.5 rounded-full border-2 border-gray-light bg-background-card" />
            <p className="font-display text-sm font-medium text-text-on-light-secondary">{t('courses.profile.stage3')}</p>
          </div>
          <div className="ms-0.5 mt-2.5 border-s border-gray-lighter ps-4">
            <p className="flex items-start gap-2 font-display text-sm leading-5 text-text-on-light-secondary">
              <Lock className="mt-0.5 size-4 shrink-0 text-text-on-light-muted" aria-hidden="true" />
              <span>{t('courses.profile.finalStage')}</span>
            </p>
            <p className="mt-1 font-display text-xs leading-5 text-text-on-light-muted">
              {t('courses.profile.finalStageHint')}
            </p>
          </div>
        </div>
      </div>

      <div className="my-6 h-px bg-gray-hairline" />

      <div>
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-text-on-light-muted">
          {t('courses.profile.trackTraining')}
        </p>
        <dl className="mt-3 space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <dt className="font-display text-sm text-text-on-light-secondary">{t('courses.profile.primaryTrack')}</dt>
            <dd className="font-display text-sm font-semibold text-text-on-light">{PROFILE.primaryTrack}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="font-display text-sm text-text-on-light-secondary">{t('courses.profile.internship')}</dt>
            <dd className="font-display text-sm font-semibold text-text-on-light">{PROFILE.internship}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default ProfilePanel;
