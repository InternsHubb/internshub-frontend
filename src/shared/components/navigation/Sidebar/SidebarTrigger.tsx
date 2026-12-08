import { useTranslation } from 'react-i18next';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';

import { cn } from '@/shared/utils/cn';

import { useSidebar } from '@/shared/components/navigation/Sidebar/SidebarContext';

// Toggle for the shared sidebar (shadcn/ui's SidebarTrigger). Figma has no toggle, so it
// reuses the round top-bar button style ("Bell" in "Top Nav").
export function SidebarTrigger({ className, isOnDark = false }: { className?: string; isOnDark?: boolean }) {
  const { t } = useTranslation();
  const { isCollapsed, toggleSidebar } = useSidebar();
  const Icon = isCollapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <button
      type="button"
      onClick={toggleSidebar}
      aria-label={t('dashboard.sidebar.toggle')}
      title={t('dashboard.sidebar.toggleShortcut')}
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-2',
        isOnDark
          ? 'size-11 border border-[rgba(185,205,238,0.14)] bg-[rgba(13,36,85,0.72)] text-input hover:bg-primary-darker focus-visible:ring-highlight'
          : 'size-12 bg-[#f4f4f4] text-[#1f2937] shadow-[0_2px_10px_rgba(59,4,84,0.1)] hover:bg-[#ece4f3] focus-visible:ring-[#5a198f]',
        className,
      )}
    >
      <Icon className="size-[22px] rtl:-scale-x-100" aria-hidden="true" />
    </button>
  );
}

export default SidebarTrigger;
