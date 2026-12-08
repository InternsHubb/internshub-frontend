import React from 'react';
import { Outlet } from 'react-router-dom';
import { CompositeScoreCard } from '@/shared/components/common/CompositeScoreCard';
import { StudentLayout } from '@/shared/layouts';
import { MentorshipLoadState } from '@/features/mentorship/components/MentorshipParts';
import { MentorshipProvider, useMentorship } from '@/features/mentorship/context/MentorshipContext';
import '@/features/mentorship/styles/mentorship.css';

const MentorshipMainContent: React.FC = () => {
  const { status, errorKey, reload } = useMentorship();

  if (status !== 'ready') {
    return (
      <MentorshipLoadState
        errorKey={errorKey}
        onRetry={status === 'error' ? reload : undefined}
      />
    );
  }

  return <Outlet />;
};

export const MentorshipLayout: React.FC = () => {
  return (
    <MentorshipProvider>
      <StudentLayout
        className="mentorship-app font-sans text-[var(--ms-ink)] antialiased"
        canvasClassName="bg-[var(--ms-canvas)]"
        sidebarFooter={<CompositeScoreCard />}
      >
        <MentorshipMainContent />
      </StudentLayout>
    </MentorshipProvider>
  );
};

export default MentorshipLayout;
