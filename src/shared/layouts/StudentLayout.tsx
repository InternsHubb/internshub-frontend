import { Suspense, type ComponentType, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation, useMatches } from 'react-router-dom';
import { Sidebar } from '@/shared/components/navigation/Sidebar/Sidebar';
import { SidebarProvider } from '@/shared/components/navigation/Sidebar/SidebarProvider';
import { TopNav } from '@/shared/components/navigation/Topbar';
import { cn } from '@/shared/utils/cn';

/**
 * Route handle contract for customizing the shared StudentLayout per route.
 */
export type StudentRouteHandle = {
  sidebarFooter?: ComponentType;
  topNavSearch?: ComponentType;
  hideSidebar?: boolean;
};

// Backwards-compatible type alias
export type DashboardRouteHandle = StudentRouteHandle;

function useStudentHandle(): StudentRouteHandle {
  const matches = useMatches();
  return matches.reduce<StudentRouteHandle>((merged, match) => {
    const handle = match.handle as StudentRouteHandle | undefined;
    return handle ? { ...merged, ...handle } : merged;
  }, {});
}

const DEFAULT_CANVAS = 'bg-[#f4f7fc]';

function ContentFallback() {
  const { t } = useTranslation();
  return (
    <div
      className="flex min-h-[60vh] items-center justify-center"
      role="status"
      aria-label={t('dashboard.layout.loading', 'Loading...')}
    >
      <div className="size-8 animate-spin rounded-full border-3 border-brand-primary border-t-transparent" />
    </div>
  );
}

export interface StudentLayoutProps {
  sidebarFooter?: ReactNode;
  topbar?: ReactNode;
  className?: string;
  canvasClassName?: string;
  mainClassName?: string;
  children?: ReactNode;
}

/**
 * Unified structural shell for all student workspace features
 * (Internships/Dashboard, Courses, Mentorship, Student Recruitment, Chat).
 */
export function StudentLayout({
  sidebarFooter,
  topbar,
  className,
  canvasClassName,
  mainClassName,
  children,
}: StudentLayoutProps) {
  const {
    sidebarFooter: HandleSidebarFooter,
    topNavSearch: HandleTopNavSearch,
    hideSidebar = false,
  } = useStudentHandle();
  const { pathname } = useLocation();

  const resolvedFooter =
    sidebarFooter ?? (HandleSidebarFooter ? <HandleSidebarFooter /> : undefined);

  return (
    <SidebarProvider>
      <div className={cn('min-h-screen', canvasClassName ?? DEFAULT_CANVAS, className)}>
        <div className="flex min-h-screen">
          {!hideSidebar && <Sidebar footer={resolvedFooter} />}
          <div className="flex min-w-0 flex-1 flex-col">
            {topbar ?? (
              <TopNav search={HandleTopNavSearch ? <HandleTopNavSearch /> : undefined} />
            )}
            <main className={cn('min-w-0 flex-1 px-4 pb-10 pt-6 sm:px-6 lg:px-8', mainClassName)}>
              <Suspense fallback={<ContentFallback />}>
                <div key={pathname} className="db-page-enter">
                  {children ?? <Outlet />}
                </div>
              </Suspense>
            </main>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default StudentLayout;
