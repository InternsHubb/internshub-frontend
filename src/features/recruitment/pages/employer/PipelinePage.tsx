import { useState } from 'react';
import { Link } from 'react-router-dom';

import { EMPLOYER_ROUTES } from '@/app/routes';
import { EmployerPageHeader } from '@/features/recruitment/components/employer/EmployerPageHeader';
import { EmployerError, EmployerLoading } from '@/features/recruitment/components/employer/ui';
import { useEmployerResource } from '@/features/recruitment/hooks/useEmployerResource';
import { getPipeline } from '@/features/recruitment/services/employer/pipelineService';
import type { PipelineStage } from '@/features/recruitment/types/employer';

const stageLabels: Record<PipelineStage, string> = {
  all: 'All',
  applied: 'Applied',
  screening: 'Screening',
  interview: 'Interview',
  decision: 'Decision',
  agreement: 'Agreement',
};

export function PipelinePage() {
  const [stage, setStage] = useState<PipelineStage>('interview');
  const { data, loading, error, reload } = useEmployerResource(() => getPipeline(stage), [stage]);

  if (loading) return <EmployerLoading label="Loading recruitment pipeline" />;
  if (error || !data) return <EmployerError label="Could not load the recruitment pipeline" retryLabel="Retry" onRetry={reload} />;

  const selectedStage = stageLabels[stage];
  const applicationId = data.records[0]?.id;

  return (
    <div className="space-y-4 pb-8">
      <EmployerPageHeader breadcrumb="RECRUITMENT" title="Recruitment pipeline" description="Review candidates by their current recruitment stage." />

      <nav aria-label="Filter candidates by recruitment stage" className="flex flex-wrap gap-1 rounded-xl bg-white p-1.5 shadow-sm">
        {data.filters.map((filter) => (
          <button key={filter.id} type="button" aria-pressed={stage === filter.id} onClick={() => setStage(filter.id)} className={`min-h-9 rounded-lg px-4 text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8] ${stage === filter.id ? 'bg-[#10275D] font-semibold text-white' : 'text-[#485978] hover:bg-[#EFF4FC]'}`}>
            {stageLabels[filter.id]} <span className="ms-1 opacity-75">{filter.count}</span>
          </button>
        ))}
      </nav>

      <section aria-live="polite" className="overflow-hidden rounded-[24px] bg-white shadow-[0_12px_32px_rgba(3,20,58,0.12)]">
        <div className="flex flex-col gap-4 border-b border-[#E1E9F6] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[11px] font-bold tracking-[0.12em] text-[#52617A]">FILTERED STAGE</p>
            <h2 className="mt-1 text-xl font-bold text-[#152344]">{selectedStage}</h2>
            <p className="mt-1 text-sm text-[#61718D]">{stage === 'interview' ? '1 candidate requires interview follow-up.' : `${data.records.length} candidates in this stage.`}</p>
          </div>
          {stage === 'interview' && applicationId && <Link to={EMPLOYER_ROUTES.scheduleInterview(applicationId)} className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#10275D] px-5 text-xs font-semibold text-white shadow-md hover:bg-[#1B47A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8]">Schedule Interview</Link>}
        </div>

        {data.records.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-[#F4F7FC] text-[10px] uppercase tracking-wide text-[#52617A]"><tr><th className="px-4 py-3 font-semibold">Candidate</th><th className="px-4 py-3 font-semibold">Opportunity</th><th className="px-4 py-3 font-semibold">Interview</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Actions</th></tr></thead>
              <tbody className="divide-y divide-[#E1E9F6]">
                {data.records.map((record) => <tr key={record.id} className="text-sm text-[#17233F]">
                  <td className="px-4 py-4"><div className="flex items-center gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#10275D] text-xs font-bold text-white">{record.candidate.initials}</span><span><span className="block font-semibold">{record.candidate.name}</span><span className="mt-0.5 block text-xs text-[#61718D]">{record.candidate.matchPercent}% · Cohort {record.candidate.cohort}</span></span></div></td>
                  <td className="px-4 py-4"><span className="block font-medium">{record.opportunity.title}</span><span className="mt-0.5 block text-xs text-[#61718D]">Internship · Hybrid · {record.opportunity.durationMonths} months</span></td>
                  <td className="px-4 py-4"><span className="block">{record.interview?.date ?? 'Not scheduled'}</span><span className="mt-0.5 block text-xs text-[#61718D]">{record.interview ? `${record.interview.startTime}–${record.interview.endTime} ${record.interview.timezone} · ${record.interview.mode}` : '—'}</span></td>
                  <td className="px-4 py-4"><span className="rounded-full bg-[#E3F2FF] px-3 py-1.5 text-xs font-semibold text-[#1363A8]">{record.interview?.status === 'scheduled' ? 'Scheduled' : 'In progress'}</span></td>
                  <td className="px-4 py-4"><div className="flex items-center gap-3"><Link to={EMPLOYER_ROUTES.scheduleInterview(record.id)} className="font-semibold text-[#10275D] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8]">View interview</Link><Link to={EMPLOYER_ROUTES.decision(record.id)} className="inline-flex min-h-9 items-center rounded-full border border-[#D5E2F8] px-4 text-xs font-semibold hover:bg-[#F5F8FE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8]">Record decision</Link></div></td>
                </tr>)}
              </tbody>
            </table>
          </div>
        ) : <div className="px-5 py-14 text-center"><p className="font-semibold text-[#152344]">No candidates in {selectedStage.toLowerCase()} yet</p><p className="mt-1 text-sm text-[#61718D]">Candidates will appear here as they move through recruitment.</p></div>}
      </section>

      {stage === 'agreement' && applicationId && <Link to={`${EMPLOYER_ROUTES.agreement(applicationId)}?state=signed`} className="inline-flex min-h-10 items-center rounded-xl bg-white px-4 text-sm font-semibold text-[#10275D]">Review partner agreement</Link>}
    </div>
  );
}

export default PipelinePage;
