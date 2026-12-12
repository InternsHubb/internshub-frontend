import { useMemo } from 'react';
import { ArrowRight, Bell, Check, FileText, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';

import { EMPLOYER_ROUTES } from '@/app/routes';

type Opportunity = {
  candidateId?: string | number;
  candidateName?: string;
  candidateRole?: string;
  candidateScore?: number;
  candidateInitials?: string;
  title?: string;
  type?: string;
  mode?: string;
  duration?: string;
  startDate?: string;
};

export default function OpportunitySent() {
  const opportunity = useMemo<Opportunity>(() => {
    try {
      return JSON.parse(sessionStorage.getItem('employer-opportunity') || '{}') as Opportunity;
    } catch {
      return {};
    }
  }, []);
  const candidateId = opportunity.candidateId ?? '1';

  return (
    <div className="space-y-6 pb-8">
      <header className="pt-2 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-white text-[#1B47A0] shadow-lg"><Check className="size-7" aria-hidden="true" /></span>
        <h1 className="mt-3 text-[26px] font-bold tracking-tight text-white">Opportunity Sent</h1>
        <p className="mt-1 text-sm text-[#C9D8F0]">Your opportunity has been delivered. The candidate will be notified immediately.</p>
      </header>

      <section aria-label="Sent opportunity summary" className="grid gap-4 rounded-[26px] bg-white p-5 shadow-[0_12px_32px_rgba(3,20,58,0.12)] md:grid-cols-[minmax(0,1fr)_minmax(330px,0.95fr)]">
        <div className="flex min-h-56 items-center justify-between gap-4 rounded-[20px] border border-[#D5E2F8] p-4 sm:p-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#10275D] text-xs font-bold text-white">{opportunity.candidateInitials ?? 'MA'}</span>
            <div className="min-w-0"><h2 className="truncate text-sm font-bold text-[#152344]">{opportunity.candidateName ?? 'Merna Adel'}</h2><p className="mt-1 text-xs text-[#657590]">{opportunity.candidateRole ?? 'UI/UX Designer'} · {opportunity.candidateScore ?? 87}%</p></div>
          </div>
          <span className="shrink-0 rounded-lg bg-[#E8F0FE] px-3 py-1.5 text-xs font-semibold text-[#1B47A0]">Opportunity Sent</span>
        </div>
        <dl className="divide-y divide-[#D5E2F8] rounded-[20px] border border-[#D5E2F8]">
          {[
            ['Position', opportunity.title ?? 'Frontend Developer'],
            ['Type', opportunity.type ?? 'Full-time'],
            ['Mode', opportunity.mode ?? 'Remote'],
            ['Start Date', opportunity.startDate ?? 'Nov 1, 2024'],
            ['Duration', opportunity.duration ?? '3 months'],
            ['Current Status', 'Awaiting response'],
            ['Next Step', 'Candidate review → Acceptance or negotiation'],
          ].map(([label, value]) => <div key={label} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3"><dt className="text-xs text-[#5B6A85]">{label}</dt><dd className="text-end text-sm font-semibold text-[#152344]">{value}</dd></div>)}
        </dl>
      </section>

      <section className="space-y-3 text-white">
        <h2 className="text-[11px] font-bold tracking-[0.12em] text-[#C5D8F5]">WHAT HAPPENS NEXT</h2>
        {[
          ['01', 'Candidate reviews the opportunity details', Bell],
          ['02', 'They accept, decline, or request changes', FileText],
          ['03', 'If accepted, an interview will be scheduled', UserRound],
          ['04', "You'll be notified at each stage", Check],
        ].map(([number, text, Icon]) => {
          const StepIcon = Icon;
          return <div key={number as string} className="flex items-center gap-3 border-b border-white/20 py-2.5"><span className="text-xs font-bold text-[#B9D3FA]">{number as string}</span><StepIcon className="size-4 text-cyan-300" aria-hidden="true" /><p className="text-sm">{text as string}</p></div>;
        })}
      </section>

      <div className="flex flex-wrap gap-3">
        <Link to={EMPLOYER_ROUTES.pipeline} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#10275D] px-5 text-sm font-semibold text-white hover:bg-[#0A1C48] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">View Recruitment Pipeline <ArrowRight className="size-4" aria-hidden="true" /></Link>
        <Link to={EMPLOYER_ROUTES.candidate(candidateId)} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/50 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">View Profile</Link>
        <Link to={EMPLOYER_ROUTES.talent} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/50 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"><UserRound className="size-4" aria-hidden="true" /> Browse More Talent</Link>
      </div>
    </div>
  );
}
