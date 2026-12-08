import { useTranslation } from 'react-i18next';

import clockIcon from '@/assets/dashboard/ic-clock-lg.svg';
import illustration from '@/assets/dashboard/illus-interview-review.png';
import { CARD } from '@/features/internships/components/primitives';

// "interview in review" (66:35761 / 66:46462), left panel; the Profile card sits beside it.
export function InterviewReviewView() {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="interview-review-title" className="flex flex-col items-center gap-8 pt-6 text-center">
      <img src={illustration} alt="" className="h-auto w-full max-w-[350px]" />
      <div className="flex flex-col gap-2">
        <h1 id="interview-review-title" className="text-xl font-semibold text-black sm:text-2xl">
          {t('dashboard.review.title')}
        </h1>
        <p className="text-sm font-medium text-[#8b8b8b] sm:text-base">{t('dashboard.review.description')}</p>
      </div>
      <div className={`${CARD} flex w-full flex-col items-center gap-4 px-6 py-6`}>
        <img src={clockIcon} alt="" className="h-auto w-7" />
        <p className="text-base font-semibold text-[#828282]">{t('dashboard.review.expected')}</p>
      </div>
    </section>
  );
}
