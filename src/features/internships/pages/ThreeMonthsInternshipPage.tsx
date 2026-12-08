import { InternshipJourney } from '@/features/internships/components/InternshipJourney';
import { THREE_MONTHS_PLAN } from '@/features/internships/data/plans/threeMonths.mock';

// Internship page of the 3-month plan (/dashboard/internship/3-months).
export default function ThreeMonthsInternshipPage() {
  return <InternshipJourney plan={THREE_MONTHS_PLAN} />;
}
