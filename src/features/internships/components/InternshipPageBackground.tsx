import glowLeft from '@/features/internships/assets/journey/background/glow-left.svg';
import glowRight from '@/features/internships/assets/journey/background/glow-right.svg';
import heroArt from '@/features/internships/assets/journey/background/hero-background-art.svg';

// Page background of the internship routes (StudentLayout `pageBackground` slot): Figma's navy to
// blue page fill, the "Hero Background Art" band (aurora, ribbon, sparkles; 66:36353) and the two
// glows (66:36363, 66:36364). Positions are the Figma ones on the 1440px frame.
// shortcut: the fill colours are read off the frame render (#0c234c → #1b47a0); swap in the
// exact frame fill if the designer publishes it as a token.
export function InternshipPageBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-clip bg-[linear-gradient(180deg,#0c234c_0%,#102c65_35%,var(--color-primary)_100%)]">
      <img src={heroArt} alt="" className="absolute -top-[270px] start-[-19.44%] h-[730px] w-[134.72%] max-w-none rtl:-scale-x-100" />
      <img src={glowRight} alt="" className="absolute -end-[343px] top-[386px] h-[800px] w-[897px] max-w-none" />
      <img src={glowLeft} alt="" className="absolute -start-[128px] top-[465px] h-[600px] w-[700px] max-w-none" />
    </div>
  );
}

export default InternshipPageBackground;
