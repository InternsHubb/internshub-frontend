import { useEffect } from 'react';

import glowLeft from '@/features/recruitment/assets/background/glow-left.svg';
import glowRight from '@/features/recruitment/assets/background/glow-right.svg';
import heroArt from '@/features/recruitment/assets/background/hero-background-art.svg';

/**
 * Full-bleed navy-to-royal-blue gradient background with aurora waves and glows
 * for the student recruitment workspace (`StudentLayout` `pageBackground` slot).
 */
export function RecruitmentPageBackground() {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.backgroundColor;
    root.style.backgroundColor = 'var(--color-primary)';
    return () => {
      root.style.backgroundColor = previous;
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-clip bg-[linear-gradient(180deg,#0c234c_0%,#102c65_35%,var(--color-primary)_100%)]"
    >
      <img
        src={heroArt}
        alt=""
        className="absolute -top-[270px] start-[-19.44%] h-[730px] w-[134.72%] max-w-none rtl:-scale-x-100"
      />
      <img
        src={glowRight}
        alt=""
        className="absolute -end-[343px] top-[386px] h-[800px] w-[897px] max-w-none"
      />
      <img
        src={glowLeft}
        alt=""
        className="absolute -start-[128px] top-[465px] h-[600px] w-[700px] max-w-none"
      />
    </div>
  );
}

export default RecruitmentPageBackground;
