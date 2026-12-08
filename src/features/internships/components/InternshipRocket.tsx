import { useLayoutEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import rocket from '@/features/internships/assets/journey/rocket-3d.webp';

// Figma "3D Rocket" (66:36598, same in every internship frame): 330×330 at x −30 / y 703 of the
// 1440 frame, i.e. 33px under the sidebar's Composite Score card and 62px before the sidebar's
// start edge (sidebar x 32); top layer; the image blends with "lighten" and a normal-blend copy
// restores the porthole (Figma "Color restore", circle Ø62.86 at 102.14 / 155.57).
const FIGMA_SIZE = 330;
const GAP_BELOW_CARD = 33;
const OFFSET_FROM_SIDEBAR = -62;
// Figma lets it run 9px past the frame's bottom edge; we allow up to 35% of its height, so it
// can stay large on shorter screens.
const MAX_OVERHANG = 0.35;
// Below this much visible rocket it reads as a stray cloud, so it is hidden instead.
const MIN_VISIBLE = 120;

type Placement = { size: number; top: number; start: number };

function measure(): Placement | null {
  // The footer card rendered in the docked sidebar (the drawer copy is ignored).
  const anchor = document.querySelector<HTMLElement>('aside [data-rocket-anchor]');
  const aside = anchor?.closest('aside');
  if (!anchor || !aside || aside.dataset.state === 'collapsed') return null;
  const card = anchor.getBoundingClientRect();
  const sidebar = aside.getBoundingClientRect();
  // Hidden below lg, where the sidebar becomes a drawer (Figma has no mobile rocket).
  if (sidebar.width === 0 || card.height < 1) return null;

  const isRtl = document.documentElement.dir === 'rtl';
  const start = (isRtl ? window.innerWidth - sidebar.right : sidebar.left) + OFFSET_FROM_SIDEBAR;
  // Always 33px under the card's measured bottom, never over or behind it.
  const top = card.bottom + GAP_BELOW_CARD;
  const room = window.innerHeight - top;
  if (room < MIN_VISIBLE) return null;
  return { size: Math.min(FIGMA_SIZE, room / (1 - MAX_OVERHANG)), top, start };
}

// Decorative page-background element of the internship routes. It takes no room anywhere: it is
// `fixed` (the sidebar it follows is sticky), so it never changes the menu or the page height.
export function InternshipRocket() {
  const { i18n } = useTranslation();
  const [placement, setPlacement] = useState<Placement | null>(null);

  useLayoutEffect(() => {
    const update = () => setPlacement(measure());
    update();
    const observer = new ResizeObserver(update);
    // The card moves when the menu above it changes size (fonts, expanded groups), so watch both.
    for (const selector of ['aside', 'aside nav', 'aside [data-rocket-anchor]']) {
      const element = document.querySelector(selector);
      if (element) observer.observe(element);
    }
    // The sidebar is sticky, but it can still move at the very end of the page.
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
    // Re-measure when the language (and so the side of the sidebar) changes.
  }, [i18n.language]);

  if (!placement) return null;

  const style = { width: placement.size, height: placement.size, insetInlineStart: placement.start, top: placement.top };
  // Top layer as in Figma.
  const common = 'pointer-events-none fixed z-10 max-w-none select-none rtl:-scale-x-100';

  return (
    <>
      <img src={rocket} alt="" aria-hidden="true" style={style} className={`${common} mix-blend-lighten`} />
      {/* "Color restore": the porthole at full colour, which "lighten" would wash out. */}
      <img
        src={rocket}
        alt=""
        aria-hidden="true"
        style={{ ...style, clipPath: 'circle(9.524% at 40.476% 56.667%)' }}
        className={common}
      />
    </>
  );
}

export default InternshipRocket;
