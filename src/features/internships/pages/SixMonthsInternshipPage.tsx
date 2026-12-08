import { InternshipJourney } from '@/features/internships/components/InternshipJourney';
import { SIX_MONTHS_PLAN } from '@/features/internships/data/plans/sixMonths.mock';

// Internship page of the 6-month plan (/dashboard/internship/6-months).
export default function SixMonthsInternshipPage() {
  return <InternshipJourney plan={SIX_MONTHS_PLAN} />;
}
