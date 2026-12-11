import { StudentLayout } from '@/shared/layouts';
import { CompositeScoreCard } from '@/shared/components/common/CompositeScoreCard';
import { TopNav } from '@/shared/components/navigation/Topbar';
import {
  RecruitmentProvider,
  useRecruitment,
} from '@/features/recruitment/context/RecruitmentContext';
import { RecruitmentTopSearch } from '@/features/recruitment/components/student/RecruitmentTopSearch';

function RecruitmentTopNavWithState() {
  const { notifications, unreadCount, markNotificationRead, markAllNotificationsRead } =
    useRecruitment();

  const menuItems = notifications.map((item) => ({
    id: item.id,
    title: item.title,
    body: item.body,
    isRead: !item.unread,
    createdAt: item.time,
  }));

  return (
    <TopNav
      isTransparent
      search={<RecruitmentTopSearch />}
      notifications={menuItems}
      unreadCount={unreadCount}
      onMarkNotificationRead={markNotificationRead}
      onMarkAllNotificationsRead={markAllNotificationsRead}
    />
  );
}

function RecruitmentShellInner() {
  const { studentProfile } = useRecruitment();

  return (
    <StudentLayout
      sidebarFooter={<CompositeScoreCard score={studentProfile.score} />}
      topbar={<RecruitmentTopNavWithState />}
    />
  );
}

export function RecruitmentStudentShell() {
  return (
    <RecruitmentProvider>
      <RecruitmentShellInner />
    </RecruitmentProvider>
  );
}

export default RecruitmentStudentShell;
