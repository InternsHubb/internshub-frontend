import { useState, type FormEvent } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

import { EMPLOYER_ROUTES } from '@/app/routes';
import { candidates } from '@/features/recruitment/data/employer/employerDirectoryData';

export default function SendOpportunity() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const candidateId = Number(searchParams.get('candidate') ?? '1');
  const candidate = candidates.find((item) => item.id === candidateId) ?? candidates[0];
  const [form, setForm] = useState({
    title: 'Frontend Developer',
    type: 'Full-time',
    mode: 'Remote',
    startDate: '2024-11-01',
    duration: '3 months',
    description: '',
    requirements: '',
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sessionStorage.setItem('employer-opportunity', JSON.stringify({
      candidateId: candidate.id,
      candidateName: candidate.name,
      candidateRole: candidate.role,
      candidateScore: candidate.score,
      candidateInitials: candidate.initials,
      title: form.title,
      type: form.type,
      mode: form.mode,
      startDate: new Date(`${form.startDate}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      duration: form.duration,
      description: form.description,
      requirements: form.requirements,
    }));
    navigate(EMPLOYER_ROUTES.opportunitySent);
  }

  return (
    <div className="space-y-4 pb-8">
      <Link to={EMPLOYER_ROUTES.shortlist} className="inline-flex items-center gap-2 text-sm text-[#D2DEF3] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"><ArrowLeft className="size-4" aria-hidden="true" /> Back</Link>
      <header>
        <h1 className="text-[26px] font-bold tracking-tight text-white">Send Opportunity</h1>
        <p className="mt-1 text-sm text-[#C9D8F0]">Fill in the role details and send directly to the candidate.</p>
      </header>

      <form onSubmit={submit} className="grid gap-6 rounded-[26px] bg-white p-5 shadow-[0_12px_32px_rgba(3,20,58,0.12)] sm:p-6 lg:grid-cols-2">
        <div className="space-y-5">
          <section aria-labelledby="send-candidate-heading">
            <h2 id="send-candidate-heading" className="text-[11px] font-bold tracking-[0.12em] text-[#52617A]">CANDIDATE</h2>
            <div className="mt-2 flex items-center gap-3 rounded-2xl border border-[#D5E2F8] p-3">
              <span className={`flex size-10 items-center justify-center rounded-xl text-xs font-bold text-white ${candidate.color}`}>{candidate.initials}</span>
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-[#152344]">{candidate.name}</p><p className="text-xs text-[#66758F]">{candidate.role} · {candidate.score}%</p></div>
              <Link to={`${EMPLOYER_ROUTES.talent}?candidate=${candidate.id}`} className="text-xs font-semibold text-[#1B47A0] hover:underline">Change</Link>
            </div>
          </section>

          <section aria-labelledby="send-role-heading" className="space-y-3">
            <h2 id="send-role-heading" className="text-[11px] font-bold tracking-[0.12em] text-[#52617A]">ROLE DETAILS</h2>
            <label className="block text-xs font-semibold text-[#334155]">Position title
              <input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className="mt-1.5 h-11 w-full rounded-xl border border-[#D5E2F8] bg-white px-3.5 text-sm font-normal text-[#152344] outline-none focus:border-[#3973C8] focus:ring-2 focus:ring-[#3973C8]/20" />
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-[#334155]">Type
                <span className="relative mt-1.5 block"><select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })} className="h-11 w-full appearance-none rounded-xl border border-[#D5E2F8] bg-white px-3.5 pe-9 text-sm font-normal text-[#152344] outline-none focus:border-[#3973C8] focus:ring-2 focus:ring-[#3973C8]/20">{['Full-time', 'Part-time', 'Internship'].map((value) => <option key={value}>{value}</option>)}</select><ChevronDown className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-[#66758F]" aria-hidden="true" /></span>
              </label>
              <label className="block text-xs font-semibold text-[#334155]">Mode
                <span className="relative mt-1.5 block"><select value={form.mode} onChange={(event) => setForm({ ...form, mode: event.target.value })} className="h-11 w-full appearance-none rounded-xl border border-[#D5E2F8] bg-white px-3.5 pe-9 text-sm font-normal text-[#152344] outline-none focus:border-[#3973C8] focus:ring-2 focus:ring-[#3973C8]/20">{['Remote', 'Hybrid', 'On-site'].map((value) => <option key={value}>{value}</option>)}</select><ChevronDown className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-[#66758F]" aria-hidden="true" /></span>
              </label>
              <label className="block text-xs font-semibold text-[#334155]">Start date<input type="date" value={form.startDate} onChange={(event) => setForm({ ...form, startDate: event.target.value })} className="mt-1.5 h-11 w-full rounded-xl border border-[#D5E2F8] bg-white px-3.5 text-sm font-normal text-[#152344] outline-none focus:border-[#3973C8] focus:ring-2 focus:ring-[#3973C8]/20" /></label>
              <label className="block text-xs font-semibold text-[#334155]">Duration<input value={form.duration} onChange={(event) => setForm({ ...form, duration: event.target.value })} className="mt-1.5 h-11 w-full rounded-xl border border-[#D5E2F8] bg-white px-3.5 text-sm font-normal text-[#152344] outline-none focus:border-[#3973C8] focus:ring-2 focus:ring-[#3973C8]/20" /></label>
            </div>
          </section>
        </div>

        <div className="space-y-5">
          <label className="block text-[11px] font-bold tracking-[0.12em] text-[#52617A]">DESCRIPTION
            <textarea rows={5} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Describe the role, what the candidate will work on, and what makes this opportunity unique..." className="mt-2 w-full resize-y rounded-2xl border border-[#D5E2F8] bg-white p-3.5 text-sm font-normal leading-6 text-[#152344] outline-none placeholder:text-[#8794AA] focus:border-[#3973C8] focus:ring-2 focus:ring-[#3973C8]/20" />
          </label>
          <label className="block text-[11px] font-bold tracking-[0.12em] text-[#52617A]">REQUIREMENTS
            <textarea rows={4} value={form.requirements} onChange={(event) => setForm({ ...form, requirements: event.target.value })} placeholder="List the skills, tools, or experience the candidate should have..." className="mt-2 w-full resize-y rounded-2xl border border-[#D5E2F8] bg-white p-3.5 text-sm font-normal leading-6 text-[#152344] outline-none placeholder:text-[#8794AA] focus:border-[#3973C8] focus:ring-2 focus:ring-[#3973C8]/20" />
          </label>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-[#E2EAF7] pt-4 sm:flex-row sm:items-center sm:col-span-2">
          <button type="submit" className="min-h-11 rounded-xl bg-[#10275D] px-6 text-sm font-semibold text-white transition hover:bg-[#1B47A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8] focus-visible:ring-offset-2">Send Opportunity</button>
          <button type="button" onClick={() => navigate(-1)} className="min-h-11 rounded-xl border border-[#D5E2F8] bg-white px-6 text-sm font-semibold text-[#31415F] hover:bg-[#F5F8FE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8]">Cancel</button>
        </div>
      </form>
    </div>
  );
}
