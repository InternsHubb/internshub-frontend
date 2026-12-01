import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import completedIllustration from '@/assets/dashboard/illus-courses-completed.png';
import { ROUTES } from '@/app/routes';
import { CTA_BUTTON, CtaArrow } from '@/features/internships/components/primitives';
import type { CoursesState } from '@/features/internships/data/internshipDashboard';
import { LockedCoursesIllustration } from '@/shared/components/common/LockedCoursesIllustration';
import { cn } from '@/shared/utils/cn';

// Course stage of the 12-month journey, left panel (the stages live in ProfileCard):
//   inProgress — "internship plan 6 or 12 incase uncompleted courses" (66:35138): "Continue Your
//     Courses" opens Courses.
//   completed — "completed courses" (66:35417). The onboarding AI interview has no route yet,
//     so "Start Your Technical Interview" keeps Figma's look but is disabled.

function StageText({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-2 text-center">
      <h1 id="courses-stage-title" className="text-xl font-semibold text-black sm:text-2xl">{title}</h1>
      <p className="text-sm font-medium text-[#8b8b8b] sm:text-base">{description}</p>
    </div>
  );
}

export function CoursesStageView({ state }: { state: CoursesState }) {
  const { t } = useTranslation();
  const isDone = state.status === 'completed';
  const k = (key: string) => t(`dashboard.coursesStage.${isDone ? 'completed' : 'inProgress'}.${key}`);

  return (
    <section aria-labelledby="courses-stage-title" className="flex flex-1 flex-col justify-between gap-10 pt-6">
      <div className="flex flex-1 flex-col items-center justify-center gap-4">
        {isDone ? (
          <img src={completedIllustration} alt="" width={383} height={362} className="h-auto w-full max-w-[383px]" />
        ) : (
          <LockedCoursesIllustration className="max-w-[532px]" />
        )}
        <StageText title={k('title')} description={k('description')} />
      </div>
      {isDone ? (
        <button type="button" disabled aria-disabled="true" className={cn(CTA_BUTTON, 'cursor-not-allowed')}>
          {k('cta')}
          <CtaArrow />
        </button>
      ) : (
        <Link to={ROUTES.dashboardCourses} className={cn(CTA_BUTTON, 'hover:brightness-110')}>
          {k('cta')}
          <CtaArrow />
        </Link>
      )}
    </section>
  );
}

export default CoursesStageView;
