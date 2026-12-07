import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/shared/utils/cn';

import { LockedCoursesIllustration } from '@/shared/components/common/LockedCoursesIllustration';

// "Courses Not Included in Your Plan" block: 300:64807 (short copy) and 300:65085 (upgrade copy).
export function CoursesEmptyState({ variant, children }: { variant: 'locked' | 'upgrade'; children?: ReactNode }) {
  const { t } = useTranslation();
  const isUpgrade = variant === 'upgrade';

  return (
    <section aria-labelledby="courses-empty-title" className="flex w-full flex-col items-center text-center">
      <LockedCoursesIllustration className={cn('mt-2 max-w-[669px]', isUpgrade ? 'sm:mt-6' : 'sm:mt-10')} />
      <h1
        id="courses-empty-title"
        className={cn(
          'mt-8 font-display text-2xl font-semibold leading-tight sm:text-[32px]',
          isUpgrade ? 'text-text-on-light' : 'text-text-on-light-secondary',
        )}
      >
        {t('courses.locked.title')}
      </h1>
      <p className="mt-4 max-w-[880px] font-display text-lg leading-snug text-text-on-light-muted sm:text-2xl">
        {t(isUpgrade ? 'courses.locked.descriptionLong' : 'courses.locked.description')}
      </p>
      {children}
    </section>
  );
}

export default CoursesEmptyState;
