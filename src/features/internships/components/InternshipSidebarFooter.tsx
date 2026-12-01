import { useTranslation } from 'react-i18next';

import { CompositeScoreCard } from '@/shared/components/common/CompositeScoreCard';

// Sidebar footer of the internship and project pages: the Composite Score card (66:36434). The
// "3D Rocket" under it is drawn by InternshipRocket from the page background and follows this
// card through `data-rocket-anchor`, so it takes no room in the sidebar.
export function InternshipSidebarFooter() {
  const { t } = useTranslation();
  return (
    <div data-rocket-anchor>
      {/* Own label: the recruitment translations the card falls back to aren't loaded here. */}
      <CompositeScoreCard label={t('dashboard.compositeScore')} />
    </div>
  );
}

export default InternshipSidebarFooter;
