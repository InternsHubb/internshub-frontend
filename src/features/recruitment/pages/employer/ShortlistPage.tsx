import { useState } from 'react';
import { ArrowRight, Star, UserRound, X } from 'lucide-react';
import { Link } from 'react-router-dom';

import { EMPLOYER_ROUTES } from '@/app/routes';
import { candidates, getShortlist, saveShortlist } from '@/features/recruitment/data/employer/employerDirectoryData';

const statusById: Record<number, { label: string; className: string }> = {
  1: { label: 'Interview', className: 'bg-[#FFF4E5] text-[#B45309]' },
  2: { label: 'Accepted', className: 'bg-[#E7F8EF] text-[#15803D]' },
  4: { label: 'Sent', className: 'bg-[#E8F0FE] text-[#1B47A0]' },
};

export default function Shortlist() {
  const [savedIds, setSavedIds] = useState<number[]>(getShortlist);
  const shortlisted = candidates.filter((candidate) => savedIds.includes(candidate.id));

  function removeCandidate(id: number) {
    setSavedIds((current) => {
      const next = current.filter((savedId) => savedId !== id);
      saveShortlist(next);
      return next;
    });
  }

  return (
    <div className="space-y-4 pb-8">
      <header>
        <h1 className="text-[26px] font-bold tracking-tight text-white">Shortlist</h1>
        <p className="mt-1 text-sm text-[#C9D8F0]">{shortlisted.length} candidates saved</p>
      </header>

      <section aria-label="Saved candidates" className="grid gap-4 rounded-[26px] bg-white p-4 shadow-[0_12px_32px_rgba(3,20,58,0.12)] lg:grid-cols-[minmax(0,1fr)_250px] lg:p-5">
        <div className="divide-y divide-[#E2EAF7] rounded-[22px] bg-white">
          {shortlisted.length === 0 ? (
            <div className="flex min-h-56 flex-col items-center justify-center px-6 py-10 text-center">
              <UserRound className="size-9 text-[#8192AE]" aria-hidden="true" />
              <h2 className="mt-3 font-bold text-[#152344]">No candidates saved yet</h2>
              <p className="mt-1 max-w-sm text-sm text-[#6B7A94]">Save candidates from the Talent Directory to review them here.</p>
              <Link to={EMPLOYER_ROUTES.talent} className="mt-4 rounded-xl bg-[#10275D] px-4 py-2 text-sm font-semibold text-white">Explore Talent</Link>
            </div>
          ) : shortlisted.map((candidate) => (
            <article key={candidate.id} className="flex flex-wrap items-center gap-3 px-3 py-4 sm:px-5">
              <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white ${candidate.color}`}>{candidate.initials}</span>
              <div className="min-w-36 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-bold text-[#152344]">{candidate.name}</h2>
                  <span className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${statusById[candidate.id]?.className ?? 'bg-slate-100 text-slate-700'}`}>{statusById[candidate.id]?.label ?? 'Saved'}</span>
                </div>
                <p className="mt-0.5 text-xs text-[#61718D]">{candidate.role} · {candidate.score}% · {candidate.availability}</p>
              </div>
              <Link to={EMPLOYER_ROUTES.candidate(candidate.id)} className="text-xs font-medium text-[#405171] hover:text-[#1B47A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8]">Profile <ArrowRight className="ms-1 inline size-3.5" aria-hidden="true" /></Link>
              <Link to={`${EMPLOYER_ROUTES.sendOpportunity}?candidate=${candidate.id}`} className="rounded-lg bg-[#10275D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1B47A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8]">Send opportunity</Link>
              <button type="button" onClick={() => removeCandidate(candidate.id)} aria-label={`Remove ${candidate.name} from shortlist`} className="flex size-9 items-center justify-center rounded-full text-[#687895] hover:bg-[#F2F6FD] hover:text-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8]"><X className="size-4" aria-hidden="true" /></button>
            </article>
          ))}
        </div>
        <div className="hidden items-center justify-center rounded-[20px] bg-[linear-gradient(135deg,#F1F6FF,#DCE8FB)] lg:flex" aria-hidden="true">
          <span className="flex size-24 items-center justify-center rounded-full border border-[#B5CCF3] bg-white text-[#10275D] shadow-sm"><Star className="size-9" /></span>
        </div>
      </section>

      <Link to={EMPLOYER_ROUTES.talent} className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-cyan-200">Add more candidates from Talent Directory <ArrowRight className="size-4" aria-hidden="true" /></Link>
    </div>
  );
}
