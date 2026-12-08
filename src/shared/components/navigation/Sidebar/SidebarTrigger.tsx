import { useTranslation } from 'react-i18next';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';

import { cn } from '@/shared/utils/cn';

import { useSidebar } from '@/shared/components/navigation/Sidebar/SidebarContext';

/**
 * Shared sidebar collapse/drawer toggle rendered at the start of the top bar.
 */
export function SidebarTrigger({ className }: { className?: string }) {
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
        'flex size-10 shrink-0 items-center justify-center rounded-full bg-[#eaedf8] text-[#334155] outline-none transition-colors hover:bg-[#dce3f5] focus-visible:ring-2 focus-visible:ring-[#173d94]',
        className,
      )}
    >
      <Icon className="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
    </button>
  );
}

export default SidebarTrigger;
