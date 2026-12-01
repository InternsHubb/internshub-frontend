import rocket from '@/features/internships/assets/journey/rocket-3d.webp';
import { CompositeScoreCard } from '@/shared/components/common/CompositeScoreCard';

// Sidebar footer of the internship and project pages: the Composite Score card (66:36434) and
// the "3D Rocket" under it (66:36598), with its Figma backdrop keyed out to transparency. The
// rocket is decoration hanging below the card, so it takes no room from the menu.
export function InternshipSidebarFooter() {
  return (
    <div className="relative">
      <CompositeScoreCard />
      <img
        src={rocket}
        alt=""
        aria-hidden="true"
        width={330}
        height={330}
        className="pointer-events-none absolute -start-10 top-full -mt-2 h-auto w-[300px] max-w-none select-none"
      />
    </div>
  );
}

export default InternshipSidebarFooter;
