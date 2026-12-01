import { useEffect } from 'react';

import glowLeft from '@/features/internships/assets/journey/background/glow-left.svg';
import glowRight from '@/features/internships/assets/journey/background/glow-right.svg';
import heroArt from '@/features/internships/assets/journey/background/hero-background-art.svg';
import { InternshipRocket } from '@/features/internships/components/InternshipRocket';

// Page background of the internship routes (StudentLayout `pageBackground` slot): Figma's navy to
// blue page fill, the "Hero Background Art" band (aurora, ribbon, sparkles; 66:36353) and the two
// glows (66:36363, 66:36364). Positions are the Figma ones on the 1440px frame.
// shortcut: the fill colours are read off the frame render (#0c234c → #1b47a0); swap in the
// exact frame fill if the designer publishes it as a token.
export function InternshipPageBackground() {
  // The page root gets the bottom colour of the gradient while these routes are shown, so the
  // browser's overscroll/resize area never flashes the white <body> under the blue background.
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.backgroundColor;
    root.style.backgroundColor = 'var(--color-primary)';
    return () => {
      root.style.backgroundColor = previous;
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-clip bg-[linear-gradient(180deg,#0c234c_0%,#102c65_35%,var(--color-primary)_100%)]">
        <img src={heroArt} alt="" className="absolute -top-[270px] start-[-19.44%] h-[730px] w-[134.72%] max-w-none rtl:-scale-x-100" />
        <img src={glowRight} alt="" className="absolute -end-[343px] top-[386px] h-[800px] w-[897px] max-w-none" />
        <img src={glowLeft} alt="" className="absolute -start-[128px] top-[465px] h-[600px] w-[700px] max-w-none" />
      </div>
      {/* Outside the -z-10 layer so it can sit on Figma's top layer and blend with the page. */}
      <InternshipRocket />
    </>
  );
}

export default InternshipPageBackground;
