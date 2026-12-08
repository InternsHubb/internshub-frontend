import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { getMyEnrollments } from '@/features/courses/services/coursesService';
import { CoursesEmptyState } from '@/features/courses/components/CoursesEmptyState';
import { CoursesShell } from '@/features/courses/components/CoursesShell';
import { ProfilePanel } from '@/features/courses/components/ProfilePanel';
import { UpgradePlans } from '@/features/courses/components/UpgradePlans';

// Figma 300:65085 — locked 3-month state + "Choose Your Growth Plan" (6 / 12 months).
// Placing an order needs the enrollment API, which is not connected yet; the buttons surface
// that error instead of pretending the upgrade succeeded.
export default function PlansPage() {
  const { t } = useTranslation();
  const [busyPlanId, setBusyPlanId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const requestPlan = async (planId: string) => {
    setBusyPlanId(planId);
    setError(null);
    try {
      await getMyEnrollments();
    } catch {
      setError(t('courses.plans.notConnected'));
    } finally {
      setBusyPlanId(null);
    }
  };

  return (
    <CoursesShell rightRail={<ProfilePanel variant="locked" />}>
      <div className="flex flex-col items-center">
        <CoursesEmptyState variant="upgrade" />
        <div className="mt-12 w-full">
          <UpgradePlans
            busyPlanId={busyPlanId}
            error={error}
            onSelect={(planId) => void requestPlan(planId)}
            onUpgrade={() => void requestPlan('upgrade')}
          />
        </div>
      </div>
    </CoursesShell>
  );
}
