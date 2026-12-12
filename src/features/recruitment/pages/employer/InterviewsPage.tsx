import { useState } from 'react';
import { CalendarDays, CheckCircle2, Clock3, Video } from 'lucide-react';
import { Link } from 'react-router-dom';

import { EMPLOYER_ROUTES } from '@/app/routes';
import { candidates } from '@/features/recruitment/data/employer/employerDirectoryData';

type InterviewTab = 'upcoming' | 'completed' | 'cancelled';

export default function Interviews() {
  const [activeTab, setActiveTab] = useState<InterviewTab>('upcoming');
  const [completed, setCompleted] = useState(() => localStorage.getItem('employer-interview-completed') === 'true');
  const candidate = candidates.find((item) => item.initials === 'MA') ?? candidates[0];
  const hasInterview = activeTab === 'upcoming' ? !completed : activeTab === 'completed' ? completed : false;

  const details = [
    { icon: CalendarDays, label: 'Date', value: 'Wednesday, Oct 30, 2024' },
    { icon: Clock3, label: 'Time', value: '10:00 AM – 11:00 AM' },
    { icon: Video, label: 'Mode', value: 'Video call' },
    { icon: CheckCircle2, label: 'Interviewers', value: 'Sarah Mahmoud, Karim Saad' },
    { icon: CheckCircle2, label: 'Notes', value: 'Technical round + portfolio review' },
  ];
  const preparation = [
    "Review the candidate's portfolio and project work",
    'Prepare technical questions relevant to the role',
    'Send a calendar invite with the meeting link',
    'Have the job description ready for reference',
    'Prepare questions about availability and expectations',
  ];

  return (
    <div className="space-y-4 pb-8">
      <header><h1 className="text-[26px] font-bold tracking-tight text-white">Interview Management</h1><p className="mt-1 text-sm text-[#C9D8F0]">{completed ? '0 interviews scheduled · 1 completed' : '1 interview scheduled'}</p></header>

      <div role="tablist" aria-label="Interview status" className="flex gap-6 border-b border-white/25">
        {(['upcoming', 'completed', 'cancelled'] as const).map((tab) => <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)} className={`min-h-10 border-b-2 px-1 text-sm font-medium capitalize transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${activeTab === tab ? 'border-cyan-300 text-white' : 'border-transparent text-[#C9D8F0] hover:text-white'}`}>{tab}</button>)}
      </div>

      {hasInterview ? <>
        <section aria-label={`${activeTab} interview details`} className="grid gap-4 rounded-[24px] bg-white p-4 shadow-[0_12px_32px_rgba(3,20,58,0.12)] sm:p-5 lg:grid-cols-[minmax(0,1fr)_210px]">
          <div className="rounded-[20px] border border-[#D5E2F8]">
            <div className="flex items-center justify-between gap-3 border-b border-[#D5E2F8] px-4 py-4 sm:px-5">
              <div className="flex min-w-0 items-center gap-3"><span className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white ${candidate.color}`}>{candidate.initials}</span><div className="min-w-0"><h2 className="truncate text-sm font-bold text-[#152344]">{candidate.name}</h2><p className="mt-0.5 text-xs text-[#61718D]">{candidate.role}</p></div></div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${completed ? 'bg-[#E7F8EF] text-[#15803D]' : 'bg-[#FFF4E5] text-[#B45309]'}`}>{completed ? 'Completed' : 'Upcoming'}</span>
            </div>
            <dl className="divide-y divide-[#E2EAF7]">
              {details.map(({ icon: Icon, label, value }) => <div key={label} className="grid grid-cols-[130px_minmax(0,1fr)] items-center gap-3 px-4 py-3 sm:px-5"><dt className="flex items-center gap-2 text-xs text-[#61718D]"><Icon className="size-4 shrink-0" aria-hidden="true" />{label}</dt><dd className="text-sm font-medium text-[#152344]">{value}</dd></div>)}
            </dl>
            <div className="flex flex-wrap gap-3 border-t border-[#E2EAF7] p-4 sm:px-5">
              <button type="button" onClick={() => { const next = !completed; setCompleted(next); localStorage.setItem('employer-interview-completed', String(next)); setActiveTab(next ? 'completed' : 'upcoming'); }} className="min-h-10 rounded-xl bg-[#10275D] px-5 text-sm font-semibold text-white hover:bg-[#1B47A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8]">{completed ? 'Move to Upcoming' : 'Mark as Completed'}</button>
              <Link to={EMPLOYER_ROUTES.candidate(candidate.id)} className="inline-flex min-h-10 items-center rounded-xl border border-[#D5E2F8] px-5 text-sm font-semibold text-[#152344] hover:bg-[#F5F8FE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8]">View Profile</Link>
            </div>
          </div>
          <div className="hidden items-center justify-center rounded-[20px] bg-[linear-gradient(135deg,#F1F6FF,#DCE8FB)] lg:flex" aria-hidden="true"><span className="flex size-24 items-center justify-center rounded-full bg-white text-[#10275D] shadow-sm"><CalendarDays className="size-10" /></span></div>
        </section>
        {!completed && <section className="rounded-[22px] bg-white p-5 shadow-[0_12px_32px_rgba(3,20,58,0.12)]"><h2 className="text-[11px] font-bold tracking-[0.12em] text-[#52617A]">INTERVIEW PREPARATION</h2><ol className="mt-3 grid gap-3 text-sm text-[#435371] sm:grid-cols-2">{preparation.map((step, index) => <li key={step} className="flex gap-2"><span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E8F0FE] text-[11px] font-bold text-[#1B47A0]">{index + 1}</span>{step}</li>)}</ol></section>}
      </> : <div className="flex min-h-64 flex-col items-center justify-center rounded-[24px] bg-white px-6 py-12 text-center shadow-[0_12px_32px_rgba(3,20,58,0.12)]"><CalendarDays className="size-9 text-[#7E91B3]" aria-hidden="true" /><h2 className="mt-3 font-bold text-[#152344]">No {activeTab} interviews</h2><p className="mt-1 max-w-sm text-sm text-[#61718D]">Interviews will appear here when they are scheduled for candidates in your pipeline.</p><Link to={EMPLOYER_ROUTES.pipeline} className="mt-4 rounded-xl bg-[#10275D] px-4 py-2 text-sm font-semibold text-white">View Pipeline</Link></div>}
    </div>
  );
}
