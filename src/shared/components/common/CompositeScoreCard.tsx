import { useTranslation } from 'react-i18next';

import arrowUpRight from '@/assets/dashboard/sidebar/arrow-up-right.svg';
import awardIcon from '@/assets/dashboard/sidebar/award-card.svg';

interface CompositeScoreCardProps {
  score?: number;
  label?: string;
}

/**
 * Shared sidebar footer widget showing a learner's composite score preview, after the Figma
 * "Promo Card" of the new dashboard sidebar (66:36434): cyan-to-blue card, navy blob with the
 * score, bar marks and a round arrow badge on the top edge. Decoupled from feature data so it
 * can be reused across student layouts.
 */
export function CompositeScoreCard({ score = 87, label }: CompositeScoreCardProps) {
  const { t } = useTranslation();
  const formattedScore = `${new Intl.NumberFormat().format(score)}%`;

  return (
    // --sb-card-trim (base.css .db-sidebar) shortens the card on short screens: the text moves up
    // by the full trim, the blob and bar marks by half, so the Figma look is kept.
    <div className="relative mt-6 h-[calc(158px-var(--sb-card-trim,0px))] w-full rounded-[24px] bg-[linear-gradient(140deg,#22d3e6_0%,#3394e5_71%)] text-white drop-shadow-[0_12px_13px_rgba(3,13,41,0.4)]">
      <div className="absolute inset-0 overflow-hidden rounded-[24px]">
        <div aria-hidden="true" className="absolute -start-[30px] top-[calc(50px-var(--sb-card-trim,0px)/2)] h-[128px] w-[190px] rounded-[56px] bg-[linear-gradient(180deg,#1f4aa3,#0b1f4d)]" />
        <img src={awardIcon} alt="" aria-hidden="true" className="absolute start-6 top-[calc(76px-var(--sb-card-trim,0px))] size-[18px]" />
        <p className="absolute start-6 top-[calc(108px-var(--sb-card-trim,0px))] text-sm leading-5">
          <span className="block font-medium">{label ?? t('recruitment.sidebar.compositeScore', 'Composite Score')}</span>
          <span className="block font-bold">{formattedScore}</span>
        </p>
        <div aria-hidden="true" className="absolute end-[30px] top-[calc(54px-var(--sb-card-trim,0px)/2)] flex w-[30px] flex-col gap-[9px]">
          <span className="h-1 rounded-[2px] bg-[rgba(11,31,77,0.35)]" />
          <span className="h-1 rounded-[2px] bg-[rgba(11,31,77,0.35)]" />
          <span className="h-1 rounded-[2px] bg-[rgba(11,31,77,0.35)]" />
          <span className="h-4 rounded-[2px] bg-[rgba(11,31,77,0.7)]" />
        </div>
      </div>
      <span aria-hidden="true" className="absolute -top-6 start-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-full border-[1.5px] border-white/70 bg-white shadow-[0_8px_10px_rgba(3,13,41,0.25)] rtl:translate-x-1/2">
        <img src={arrowUpRight} alt="" className="size-5 rtl:-scale-x-100" />
      </span>
    </div>
  );
}

export default CompositeScoreCard;
