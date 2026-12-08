import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import scrollIcon from '@/assets/dashboard/ic-scroll.svg';
import projectIllustration from '@/assets/dashboard/illus-project.png';
import { useInternshipPlan } from '@/features/internships/hooks/useInternshipPlan';
import { cn } from '@/shared/utils/cn';

import { ACTION_BUTTON, CARD, PRIMARY_FILL } from '@/features/internships/components/primitives';

// "Your project" pill (shared by the squad project card and the project page header).
export function YourProjectPill() {
  const { t } = useTranslation();
  return (
    <span className="inline-flex w-fit items-center gap-2 rounded-2xl bg-primary-lightest p-2">
      <img src={scrollIcon} alt="" aria-hidden="true" className="size-6" />
      <span className="text-sm font-medium leading-[15px] text-primary">{t('dashboard.project.yourProject')}</span>
    </span>
  );
}

// Project card at the bottom of the squad screens ("pre start", 66:36603). The API has no
// project details yet, so they come from the plan mock. Before the Senior starts the squad it
// shows a status; afterwards it opens the project page.
export function ProjectSummaryCard({ isActive }: { isActive: boolean }) {
  const { paths, data } = useInternshipPlan();
  const { project } = data;
  const { t } = useTranslation();

  return (
    <section aria-labelledby="squad-project-title" className={cn(CARD, 'flex flex-col gap-4 p-4 sm:flex-row sm:px-[25px]')}>
      <img
        src={projectIllustration}
        alt=""
        aria-hidden="true"
        className="h-[252px] w-full shrink-0 rounded-sm object-cover sm:w-[249px]"
      />
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-[29px]">
        <div className="flex flex-col gap-4">
          <YourProjectPill />
          <h2 id="squad-project-title" className="text-2xl font-semibold leading-tight text-black sm:text-[32px]">
            <bdi>{project.name}</bdi>
          </h2>
          <p className="text-sm font-medium leading-[18px] text-text-muted"><bdi>{project.description}</bdi></p>
          <p className="text-sm font-medium text-black">
            <Trans
              i18nKey="dashboard.project.duration"
              values={{ sprints: project.sprints, count: project.sprintWeeks }}
              components={{ label: <span className="text-base font-semibold" /> }}
            />
          </p>
        </div>
        {isActive ? (
          <Link to={paths.project} className={cn(ACTION_BUTTON, PRIMARY_FILL, 'text-white shadow-[0_10px_22px_rgba(13,36,84,0.2)]')}>
            {t('dashboard.project.open')}
          </Link>
        ) : (
          // Status, not an action: the Senior starts the project.
          <p role="status" className={cn(ACTION_BUTTON, 'min-h-[58px] rounded-[16px] bg-primary-lightest text-[13px] font-bold text-primary drop-shadow-[0_8px_8px_rgba(27,71,160,0.35)]')}>
            {t('dashboard.project.startsSoon')}
          </p>
        )}
      </div>
    </section>
  );
}

export default ProjectSummaryCard;
