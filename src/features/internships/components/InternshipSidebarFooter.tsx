import rocket from '@/features/internships/assets/journey/rocket-3d.webp';

// Sidebar footer of the internship and project pages: the "3D Rocket" under the menu (66:36598).
// The image keeps Figma's blue backdrop, which `mix-blend-lighten` drops against the page's blue
// background (StudentLayout's internship background).
export function InternshipSidebarFooter() {
  return (
    <img
      src={rocket}
      alt=""
      aria-hidden="true"
      width={330}
      height={330}
      className="pointer-events-none -ms-10 h-auto w-[300px] max-w-none select-none mix-blend-lighten"
    />
  );
}

export default InternshipSidebarFooter;
