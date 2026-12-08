import { StudentLayout } from '@/shared/layouts';
import { CompositeScoreCard } from '@/shared/components/common/CompositeScoreCard';
import { CURRENT_APPLICANT } from '@/features/recruitment/data/student/recruitmentData';

export function RecruitmentStudentShell() {
  return (
    <StudentLayout
      sidebarFooter={<CompositeScoreCard score={CURRENT_APPLICANT.compositeScore} />}
    />
  );
}

export default RecruitmentStudentShell;
