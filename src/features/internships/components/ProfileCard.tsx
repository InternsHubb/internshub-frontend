import { useTranslation } from 'react-i18next';

import briefcaseIcon from '@/features/internships/assets/journey/ic-briefcase.svg';
import codeIcon from '@/features/internships/assets/journey/ic-code.svg';
import globeIcon from '@/features/internships/assets/journey/ic-globe.svg';
import lockIcon from '@/features/internships/assets/journey/ic-lock.svg';
import verifiedIcon from '@/features/internships/assets/journey/ic-verified-check.svg';
import { MAIN_CARD } from '@/features/internships/components/primitives';
import type { InternshipState } from '@/features/internships/data/internshipDashboard';
import type { PlanConfig } from '@/features/internships/data/plans/planJourney';
import { cn } from '@/shared/utils/cn';

// "Profile Panel" beside the courses and interview frames (66:35325 locked, 66:35676 unlocked):
// identity, internship lock state, the three journey stages and the track. Only the 12-month
// plan has the "Stage 1 — Courses" step.

const LINKS = [
  { key: 'website', icon: globeIcon },
  { key: 'portfolio', icon: briefcaseIcon },
  { key: 'code', icon: codeIcon },
] as const;

function Dot({ tone }: { tone: 'active' | 'done' | 'idle' }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-5 shrink-0 items-center justify-center rounded-full',
        tone === 'active' && 'bg-primary-lighter',
        tone === 'done' && 'bg-positive-border',
        tone === 'idle' && 'bg-gray-light',
      )}
    >
      <span
        className={cn(
          'rounded-full',
          tone === 'active' ? 'size-2 bg-primary' : 'size-1.5',
          tone === 'done' && 'bg-positive',
          tone === 'idle' && 'bg-gray-medium',
        )}
      />
    </span>
  );
}

function LockedStep({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="flex items-start gap-2 py-2.5 pe-2.5">
      <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-[6px] border border-gray-placeholder bg-background-subtle">
        <img src={lockIcon} alt="" width={10.5} height={12} />
      </span>
      <div className="min-w-0">
        <p className="text-sm leading-5 text-gray-medium">{title}</p>
        <p className="text-xs leading-4 text-gray-placeholder">{hint}</p>
      </div>
    </div>
  );
}

function CoursesStage({ percent, isDone }: { percent: number; isDone: boolean }) {
  const { t } = useTranslation();
  const k = (key: string) => t(`dashboard.coursesStage.inProgress.${key}`);
  return (
    <li className="flex flex-col gap-2">
      <h3 className={cn('flex items-center gap-2', isDone ? 'text-sm font-medium leading-5 text-positive' : 'text-base font-semibold leading-7 text-primary')}>
        <Dot tone={isDone ? 'done' : 'active'} />
        {k('stage1')}
      </h3>
      <p className={cn('text-xs font-semibold leading-5', isDone ? 'text-positive' : 'text-primary')}>{k('requiredTrack')}</p>
      <div className="flex items-center gap-2">
        <div
          role="progressbar"
          aria-label={k('requiredTrack')}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className={cn('h-2 flex-1 overflow-hidden rounded-full border bg-background-subtle', isDone ? 'border-[#7fd4a6]' : 'border-[#c3cbd9]')}
        >
          <div
            className={cn('h-full rounded-full', isDone ? 'bg-positive' : 'bg-[linear-gradient(90deg,var(--color-primary-light),var(--color-primary))] rtl:bg-[linear-gradient(270deg,var(--color-primary-light),var(--color-primary))]')}
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className={cn('shrink-0 text-xs leading-4', isDone ? 'text-positive' : 'text-primary')}>{t('dashboard.common.percent', { value: percent })}</span>
      </div>
      {!isDone && <p className="text-xs leading-4 text-text-secondary">{k('continueLearning')}</p>}
    </li>
  );
}

export function ProfileCard({ plan, state }: { plan: PlanConfig; state: InternshipState }) {
  const { t } = useTranslation();
  const k = (key: string) => t(`dashboard.coursesStage.inProgress.${key}`);
  const { profile } = plan.mock.people;
  const isLocked = state.requiredCourses?.status === 'locked';

  return (
    <aside aria-labelledby="profile-title" className={cn(MAIN_CARD, 'flex min-w-0 flex-col gap-4 p-[22px]')}>
      <h2 id="profile-title" className="text-lg font-bold text-heading">{t('dashboard.profile.title')}</h2>

      <div className="flex flex-col items-center border-b border-hairline pb-4 text-center">
        <span className="relative flex size-[88px] items-center justify-center rounded-full border-[3px] border-white bg-[linear-gradient(90deg,var(--color-primary-light),var(--color-primary)_60%,#143578)] text-[26px] font-bold text-white shadow-[0_8px_20px_rgba(27,71,160,0.35)]">
          <bdi>{profile.initials}</bdi>
          <span className="absolute -bottom-0.5 -end-0.5 flex size-[26px] items-center justify-center rounded-full border-2 border-white bg-highlight">
            <img src={verifiedIcon} alt={t('dashboard.profile.verified')} className="size-3.5" />
          </span>
        </span>
        <p className="text-lg font-bold text-heading"><bdi>{profile.name}</bdi></p>
        <p className="text-sm text-text-secondary"><bdi>{profile.role}</bdi></p>
        <p
          className={cn(
            'mt-2 inline-flex items-center gap-2 rounded-full px-3 py-[5px] text-xs font-medium',
            isLocked ? 'bg-error-border text-error' : 'bg-positive-border text-positive',
          )}
        >
          <span aria-hidden="true" className={cn('size-[7px] rounded-full', isLocked ? 'bg-error' : 'bg-positive')} />
          {t(isLocked ? 'dashboard.profile.locked' : 'dashboard.profile.unlocked')}
        </p>
        <ul className="mt-3.5 flex gap-2">
          {LINKS.map(({ key, icon }) => (
            <li key={key} className="flex size-9 items-center justify-center rounded-full bg-primary-lightest">
              <img src={icon} alt={t(`dashboard.profile.links.${key}`)} className="size-4" />
            </li>
          ))}
        </ul>
      </div>

      <ol className="flex flex-col gap-2 text-start">
        {plan.withCourses && <CoursesStage percent={state.requiredCourses?.percent ?? 0} isDone={!isLocked} />}
        <li className="flex flex-col gap-2">
          {isLocked ? (
            <>
              <h3 className="flex items-center gap-2 text-sm font-medium leading-5 text-gray-medium">
                <Dot tone="idle" />
                {k('stage2')}
              </h3>
              <LockedStep title={k('stage2Locked')} hint={k('stage2Hint')} />
            </>
          ) : (
            <>
              <h3 className="flex items-center gap-2 text-base font-semibold leading-7 text-primary">
                <Dot tone="active" />
                {k('stage2')}
              </h3>
              <p className="text-xs leading-4 text-text-secondary">{k('stage2Hint')}</p>
            </>
          )}
        </li>
        <li className="flex flex-col gap-2">
          <h3 className="flex items-center gap-2 text-sm font-medium leading-5 text-gray-medium">
            <Dot tone="idle" />
            {k('stage3')}
          </h3>
          <LockedStep title={k('stage3Locked')} hint={k('stage3Hint')} />
        </li>
      </ol>

      <div className="pt-4 text-[13px]">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.88px] text-text-muted">{t('dashboard.profile.trackTraining')}</h3>
        <dl>
        <div className="flex items-center gap-3 pb-[9px] pt-3">
          <dt className="flex-1 text-text-secondary">{t('dashboard.profile.primaryTrack')}</dt>
          <dd className="font-semibold text-heading"><bdi>{profile.track}</bdi></dd>
        </div>
        <div className="flex items-center gap-3 border-t border-hairline py-[9px]">
          <dt className="flex-1 text-text-secondary">{t('dashboard.profile.internship')}</dt>
          <dd className="font-semibold text-heading"><bdi>{profile.company}</bdi></dd>
        </div>
        </dl>
      </div>
    </aside>
  );
}

export default ProfileCard;
