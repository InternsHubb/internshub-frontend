
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import CandidateFilters from '@/features/recruitment/components/employer/CandidateFilters';
import CandidateTable from '@/features/recruitment/components/employer/CandidateTable';
import {
  candidates,
  getShortlist,
  saveShortlist,
} from '@/features/recruitment/data/employer/employerDirectoryData';

export default function TalentDirectory() {
  const [searchParams] = useSearchParams();
  const search = (searchParams.get('search') ?? '').trim().toLowerCase();
  const [role, setRole] = useState('all');
  const [score, setScore] = useState('all');
  const [availability, setAvailability] = useState('all');

  const [savedIds, setSavedIds] = useState<number[]>(() =>
    getShortlist()
  );

  const eligibleCount = candidates.filter(
    (candidate) => candidate.score >= 80
  ).length;

  function toggleSave(id: number) {
    setSavedIds((currentIds) => {
      const updatedIds = currentIds.includes(id)
        ? currentIds.filter((savedId) => savedId !== id)
        : [...currentIds, id];

      saveShortlist(updatedIds);
      return updatedIds;
    });
  }

  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) => {
      const matchesTrack =
        role === 'all' || candidate.track === role;

      const minimumScore = score === 'all' ? 0 : Number(score);
      const matchesScore = candidate.score >= minimumScore;

      const matchesAvailability =
        availability === 'all' ||
        candidate.availability === availability;

      const matchesSearch = !search ||
        `${candidate.name} ${candidate.role} ${candidate.track} ${candidate.skills.join(' ')}`
          .toLowerCase()
          .includes(search);

      return matchesTrack && matchesScore && matchesAvailability && matchesSearch;
    });
  }, [role, score, availability, search]);

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Talent Directory
          </h1>

          <p className="mt-1 text-sm text-[#C9D8F0]">
            {eligibleCount} eligible candidates — score ≥ 80%
          </p>
        </div>

        <span className="mt-1 shrink-0 rounded-full bg-[#DCFCE7] px-3 py-1.5 text-xs font-semibold text-[#166534]">Eligible · ≥80%</span>
      </header>

      <CandidateFilters
        role={role}
        onRole={setRole}
        score={score}
        onScore={setScore}
        availability={availability}
        onAvailability={setAvailability}
      />

      <CandidateTable
        candidates={filteredCandidates}
        savedIds={savedIds}
        onToggleSave={toggleSave}
      />
    </div>
  );
}
