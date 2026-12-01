import { InternshipJourney } from '@/features/internships/components/InternshipJourney';
import { TWELVE_MONTHS_PLAN } from '@/features/internships/data/plans/twelveMonths.mock';

// Internship page of the 12-month plan (/dashboard/internship/12-months).
export default function TwelveMonthsInternshipPage() {
  return <InternshipJourney plan={TWELVE_MONTHS_PLAN} />;
}
