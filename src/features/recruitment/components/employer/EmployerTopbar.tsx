import { Bell, GraduationCap, Mail, Menu, Search } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { EMPLOYER_ROUTES } from '@/app/routes';
import { employerProfile } from '@/features/recruitment/data/employer/employerStore';

type EmployerTopbarProps = {
  onOpenMobileMenu?: () => void;
};

export function EmployerTopbar({ onOpenMobileMenu }: EmployerTopbarProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('search', query.trim());
    navigate(`${EMPLOYER_ROUTES.talent}${params.size ? `?${params}` : ''}`);
  }

  return (
    <header className="flex min-h-16 items-center justify-between gap-3 text-white">
      <div className="flex min-w-0 items-center gap-2.5 lg:hidden">
        {onOpenMobileMenu ? (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            aria-label="Open navigation menu"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        ) : null}
        <Link to={EMPLOYER_ROUTES.dashboard} className="flex min-w-0 items-center gap-2">
          <GraduationCap className="size-7 shrink-0 text-cyan-300" aria-hidden="true" />
          <span className="truncate text-sm font-bold text-white">Interns <span className="text-cyan-300">HUB</span></span>
        </Link>
      </div>

      <form onSubmit={submitSearch} role="search" className="hidden h-12 w-full max-w-[460px] items-center gap-3 rounded-full border border-white/15 bg-[#0D285B]/80 px-5 shadow-inner md:flex">
        <Search className="size-[18px] shrink-0 text-[#C7D7F3]" aria-hidden="true" />
        <input
          aria-label="Search candidates by name, role, or skill"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name, role, or skill..."
          className="min-w-0 flex-1 bg-transparent text-[14px] text-white outline-none placeholder:text-[#C1CEE6] focus-visible:ring-0"
        />
      </form>

      <div className="ms-auto flex items-center gap-2.5 sm:gap-4">
        <Link to={EMPLOYER_ROUTES.interviews} aria-label="Interviews and notifications" className="relative flex size-10 items-center justify-center rounded-lg text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
          <Bell className="size-[21px]" strokeWidth={1.8} aria-hidden="true" />
          <span className="absolute end-0 top-0 flex size-[18px] items-center justify-center rounded-full bg-[#19C9DE] text-[10px] font-bold text-[#082B63]">1</span>
        </Link>
        <Link to={EMPLOYER_ROUTES.pipeline} aria-label="Open recruitment pipeline" className="flex size-10 items-center justify-center rounded-lg text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300">
          <Mail className="size-[21px]" strokeWidth={1.8} aria-hidden="true" />
        </Link>
        <div className="ms-1 flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-white/80 bg-[#1D4DA8] text-[13px] font-bold text-white shadow-sm">{employerProfile.viewerInitials}</span>
          <span className="hidden flex-col sm:flex">
            <span className="text-[13px] font-bold leading-tight text-white">{employerProfile.viewerName}</span>
            <span className="mt-0.5 text-[11px] leading-tight text-[#C8D6ED]">{employerProfile.viewerRole} · {employerProfile.companyName}</span>
          </span>
        </div>
      </div>
    </header>
  );
}

export default EmployerTopbar;
