import { useEmployerResource } from '@/features/recruitment/hooks/useEmployerResource';
import { getCompletion } from '@/features/recruitment/services/employer/completionService';
import { EmployerError, EmployerLoading } from '@/features/recruitment/components/employer/ui';
import { EMPLOYER_ROUTES } from '@/app/routes';
import { EmployerPageHeader } from '@/features/recruitment/components/employer/EmployerPageHeader';
import { Link } from 'react-router-dom';

export function CompletionPage() {
  const { data, loading, error, reload } = useEmployerResource(getCompletion, []);

  if (loading) return <EmployerLoading label="Loading placement records" />;
  if (error || !data) return <EmployerError label="Could not load placement records" retryLabel="Retry" onRetry={reload} />;

  return (
    <div className="space-y-4 pb-8">
      <EmployerPageHeader breadcrumb="RECRUITMENT" title="Completion" description="Confirmed recruitment outcomes and completed placement records." status={<span className="rounded-full bg-[#E4F2FF] px-3 py-1 text-xs font-semibold text-[#1563A8]">Demo data</span>} />

      <section aria-label="Placement totals" className="grid overflow-hidden rounded-[24px] bg-white shadow-[0_12px_32px_rgba(3,20,58,0.12)] sm:grid-cols-3 sm:divide-x sm:divide-[#D5E2F8]">
        {[
          ['1', 'Confirmed placements'],
          ['0', 'Pending confirmation'],
          ['1', 'Records shown'],
        ].map(([value, label]) => <div key={label} className="border-b border-[#D5E2F8] px-5 py-4 last:border-0 sm:border-0"><p className="text-[25px] font-bold text-[#10275D]">{value}</p><p className="mt-1 text-xs text-[#4E5F7C]">{label}</p></div>)}
      </section>

      <section aria-labelledby="placement-records-title" className="overflow-hidden rounded-[24px] bg-white shadow-[0_12px_32px_rgba(3,20,58,0.12)]">
        <div className="flex items-center justify-between gap-3 p-5"><div><p className="text-[11px] font-bold tracking-[0.12em] text-[#52617A]">SAMPLE RECORD</p><h2 id="placement-records-title" className="mt-1 text-xl font-bold text-[#152344]">Placement records</h2></div><span className="rounded-full bg-[#EAF0FB] px-3 py-1.5 text-[11px] font-bold text-[#465671]">DEMO</span></div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead className="bg-[#F4F7FC] text-[9px] uppercase tracking-wide text-[#52617A]"><tr><th className="px-4 py-3 font-medium">Candidate</th><th className="px-4 py-3 font-medium">Employer</th><th className="px-4 py-3 font-medium">Role</th><th className="px-4 py-3 font-medium">Duration</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3" /></tr></thead>
            <tbody><tr className="border-t border-[#E1E9F6] text-xs text-[#17233F]"><td className="px-4 py-4"><div className="flex items-center gap-2"><span className="flex size-9 items-center justify-center rounded-full bg-[#10275D] text-[10px] font-bold text-white">{data.record.candidate.initials}</span><span>{data.record.candidate.name}</span></div></td><td className="px-4 py-4">{data.record.employer}</td><td className="px-4 py-4">{data.record.role}</td><td className="px-4 py-4">{data.record.durationMonths} months</td><td className="px-4 py-4"><span className="whitespace-nowrap rounded-full bg-[#DDF8EC] px-3 py-1.5 font-semibold text-[#00865B]">Confirmed by InternsHub</span></td><td className="px-4 py-4"><Link to={`${EMPLOYER_ROUTES.agreement('app-merna-adel')}?state=signed`} className="whitespace-nowrap font-semibold text-[#10275D] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8]">View record</Link></td></tr></tbody>
          </table>
        </div>
        <p className="bg-[#F4F7FC] px-4 py-3 text-[10px] text-[#52617A]">{data.footer}</p>
      </section>
    </div>
  );
}

export default CompletionPage;
