import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award } from 'lucide-react';

import { ROUTES } from '@/app/routes';

interface CompositeScoreCardProps {
  score?: number;
  label?: string;
}

/**
 * Shared sidebar footer widget showing the cyan-blue Composite Score card
 * with curved navy pocket, cyan award ribbon, stacked pill bars, and top arrow CTA.
 */
export function CompositeScoreCard({ score = 87, label }: CompositeScoreCardProps) {
  const { t } = useTranslation();
  const formattedScore = `${new Intl.NumberFormat().format(score)}%`;

  return (
    <div className="relative pt-[18px]">
      {/* Floating white circular arrow button centered on top edge */}
      <Link
        to={ROUTES.recruitmentEligibility}
        aria-label={label ?? t('recruitment.sidebar.compositeScore', 'Composite Score')}
        className="absolute top-0 start-1/2 z-10 flex size-9 -translate-x-1/2 items-center justify-center rounded-full bg-white text-[#0b2256] shadow-[0_6px_16px_rgba(3,10,30,0.28)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rtl:translate-x-1/2"
      >
        <ArrowUpRight className="size-4.5 stroke-[2.25] rtl:-scale-x-100" aria-hidden="true" />
      </Link>

      <div className="relative flex min-h-[112px] overflow-hidden rounded-[22px] bg-[linear-gradient(125deg,#2be3ee_0%,#1fa5ec_48%,#1e88e5_100%)] text-white shadow-[0_10px_24px_rgba(3,10,30,0.34)]">
        {/* Bottom-start curved navy pocket */}
        <div className="mt-5 flex w-[64%] flex-col justify-end rounded-tr-[56px] rounded-br-[28px] bg-[#0d276b] px-4 pb-3.5 pt-3 rtl:rounded-tr-none rtl:rounded-br-none rtl:rounded-tl-[56px] rtl:rounded-bl-[28px]">
          <Award className="size-4.5 text-[#22d3ee]" aria-hidden="true" />
          <span className="mt-2 text-[11px] font-medium leading-tight text-white/90">
            {label ?? t('recruitment.sidebar.compositeScore', 'Composite Score')}
          </span>
          <span className="mt-0.5 text-[15px] font-extrabold leading-none text-white">
            {formattedScore}
          </span>
        </div>

        {/* Stacked pill bars on the cyan-blue wing */}
        <div
          aria-hidden="true"
          className="flex flex-1 flex-col items-center justify-center gap-1.5 px-2 pt-3"
        >
          <span className="h-[3px] w-7 rounded-full bg-[#134e9b]/70" />
          <span className="h-[3px] w-7 rounded-full bg-[#134e9b]/70" />
          <span className="h-[3px] w-7 rounded-full bg-[#134e9b]/70" />
          <span className="mt-0.5 h-3 w-7 rounded-[4px] bg-[#133b7a]" />
        </div>
      </div>
    </div>
  );
}

export default CompositeScoreCard;
