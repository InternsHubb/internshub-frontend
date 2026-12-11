import {
  Bell,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  FileText,
  MapPin,
  Star,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/app/routes';
import {
  RECRUITMENT_NAVY_BUTTON,
  RECRUITMENT_SECONDARY_BUTTON,
  RECRUITMENT_SHELL_CARD,
} from '@/features/recruitment/components/student/ui';

export function StudentRecruitmentCompletion() {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <section className={`${RECRUITMENT_SHELL_CARD} px-6 py-8 sm:px-10 sm:py-10`}>
        <div className="mx-auto max-w-[680px] text-center">
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-[linear-gradient(135deg,#1B47A0_0%,#22D3E6_100%)] text-white shadow-[0_12px_28px_-10px_rgba(27,71,160,0.5)]">
            <CheckCircle2 className="size-8" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-[26px] font-bold tracking-[-0.02em] text-[#111B33] sm:text-[30px]">
            {t('recruitment.studentScreens.completion.title')}
          </h1>
          <p className="mx-auto mt-2 max-w-[520px] text-xs leading-5 text-[#6B7A94] sm:text-sm">
            {t('recruitment.studentScreens.completion.body')}
          </p>
        </div>

        <section className="mt-6 rounded-[20px] border border-[#EDF0F5] bg-[#F8FAFF] p-5">
          <h2 className="mb-3.5 text-sm font-bold text-[#111B33]">
            {t('recruitment.studentScreens.completion.summary')}
          </h2>
          <div className="divide-y divide-[#E8ECF3]">
            <SummaryRow
              icon={<Building2 className="size-3.5" aria-hidden="true" />}
              label={t('recruitment.studentScreens.completion.company')}
              value="DesignCraft Agency"
            />
            <SummaryRow
              icon={<BriefcaseBusiness className="size-3.5" aria-hidden="true" />}
              label={t('recruitment.studentScreens.completion.position')}
              value="UI/UX Designer"
            />
            <SummaryRow
              icon={<MapPin className="size-3.5" aria-hidden="true" />}
              label={t('recruitment.studentScreens.completion.opportunityType')}
              value={t('recruitment.studentScreens.completion.typeValue')}
            />
            <SummaryRow
              icon={<CheckCircle2 className="size-3.5" aria-hidden="true" />}
              label={t('recruitment.studentScreens.completion.agreement')}
              value={t('recruitment.studentScreens.completion.signedCompleted')}
            />
            <SummaryRow
              icon={<Star className="size-3.5" aria-hidden="true" />}
              label={t('recruitment.studentScreens.completion.status')}
              value={t('recruitment.studentScreens.completion.recruitmentCompleted')}
            />
          </div>
        </section>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link to={ROUTES.recruitment} className={RECRUITMENT_NAVY_BUTTON}>
            {t('recruitment.studentScreens.completion.backDashboard')}
          </Link>
          <Link to={ROUTES.recruitmentApplications} className={RECRUITMENT_SECONDARY_BUTTON}>
            {t('recruitment.studentScreens.completion.viewApplications')}
          </Link>
        </div>
      </section>

      <section className={RECRUITMENT_SHELL_CARD}>
        <h2 className="mb-4 text-[15px] font-bold text-[#111B33]">
          {t('recruitment.studentScreens.completion.whatsNext')}
        </h2>
        <div className="space-y-3">
          <NextItem
            icon={<Bell className="size-4" aria-hidden="true" />}
            text={t('recruitment.studentScreens.completion.onboarding')}
          />
          <NextItem
            icon={<FileText className="size-4" aria-hidden="true" />}
            text={t('recruitment.studentScreens.completion.keepAgreement')}
          />
          <NextItem
            icon={<Star className="size-4" aria-hidden="true" />}
            text={t('recruitment.studentScreens.completion.profileFuture')}
          />
        </div>
      </section>
    </div>
  );
}

function SummaryRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2.5 py-2.5 text-xs first:pt-0 last:pb-0">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-white text-[#1B47A0] shadow-xs">
        {icon}
      </span>
      <span className="text-[#46536B]">{label}</span>
      <span className="ms-auto text-end font-bold text-[#111B33]">{value}</span>
    </div>
  );
}

function NextItem({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <p className="flex items-start gap-3 text-xs leading-5 text-[#46536B]">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#EEF3FC] text-[#1B47A0]">
        {icon}
      </span>
      <span className="pt-0.5">{text}</span>
    </p>
  );
}
