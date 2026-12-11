import { useState } from 'react';
import { Dialog } from 'radix-ui';
import {
  ArrowLeft,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  CircleCheck,
  Globe,
  MapPin,
  X,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES, recruitmentApplicationPath } from '@/app/routes';
import { useRecruitment } from '@/features/recruitment/context/RecruitmentContext';
import { useLocalizedOpportunity } from '@/features/recruitment/components/student/RecruitmentVisuals';
import {
  RECRUITMENT_PRIMARY_BUTTON,
  RECRUITMENT_SECONDARY_BUTTON,
  RECRUITMENT_SHELL_CARD,
  RECRUITMENT_WHITE_BUTTON,
} from '@/features/recruitment/components/student/ui';

type DialogState = 'interest' | 'decline' | 'accepted' | null;

export function StudentRecruitmentOpportunityDetails() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { opportunityId } = useParams();
  const {
    opportunitiesList,
    opportunityResponses,
    acceptOpportunity,
    declineOpportunity,
    reconsiderOpportunity,
  } = useRecruitment();
  const { getField, getModeLabel, getTypeLabel } = useLocalizedOpportunity();

  const item = opportunitiesList.find((opp) => opp.id === opportunityId);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [createdApplicationId, setCreatedApplicationId] = useState<string | null>(null);

  if (!item) {
    return (
      <div className={`${RECRUITMENT_SHELL_CARD} mt-4 py-14 text-center`}>
        <h1 className="text-lg font-bold text-[#111B33]">
          {t('recruitment.studentScreens.opportunityDetails.notFound')}
        </h1>
        <Link to={ROUTES.recruitmentOpportunities} className={`${RECRUITMENT_SECONDARY_BUTTON} mt-4`}>
          {t('recruitment.studentScreens.opportunityDetails.back')}
        </Link>
      </div>
    );
  }

  const responseStatus = opportunityResponses[item.id];
  const location = getField(item.id, 'location', item.location);
  const companySize = getField(item.id, 'companySize', item.companySize);
  const description = getField(item.id, 'description', item.description);
  const companyDescription = getField(item.id, 'companyDescription', item.companyDescription);

  const handleConfirmInterest = () => {
    const app = acceptOpportunity(item);
    setCreatedApplicationId(app.id);
    setDialog('accepted');
  };

  const handleConfirmDecline = () => {
    declineOpportunity(item);
    setDialog(null);
  };

  return (
    <div className="space-y-4">
      <Link
        to={ROUTES.recruitmentOpportunities}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3E6]"
      >
        <ArrowLeft className="size-3.5 rtl:rotate-180" aria-hidden="true" />
        {t('recruitment.studentScreens.opportunityDetails.back')}
      </Link>

      {/* Main White Container */}
      <div className={`${RECRUITMENT_SHELL_CARD} space-y-4`}>
        {/* Header Summary Card */}
        <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
          <div className="flex flex-wrap items-start gap-4">
            <span
              className="flex size-12 shrink-0 items-center justify-center rounded-xl text-base font-bold text-white"
              style={{
                backgroundColor: item.id === 'novatech-frontend' ? '#0D2455' : item.color,
              }}
            >
              {item.company[0]}
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[20px] font-bold text-[#111B33] sm:text-[22px]">
                  {item.title}
                </h1>
                {responseStatus === 'accepted' ? (
                  <span className="rounded-full bg-[#DCFCE7] px-3 py-0.5 text-[11px] font-semibold text-[#15803D]">
                    {t('recruitment.studentScreens.opportunityDetails.acceptedBadge', 'Interest Sent')}
                  </span>
                ) : responseStatus === 'declined' ? (
                  <span className="rounded-full bg-[#FEE2E2] px-3 py-0.5 text-[11px] font-semibold text-[#DC2626]">
                    {t('recruitment.studentScreens.applications.declined')}
                  </span>
                ) : null}
              </div>
              <p className="mt-0.5 text-xs font-medium text-[#6B7A94]">{item.company}</p>

              <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3FC] px-3 py-1 text-[11px] font-medium text-[#46536B]">
                  <BriefcaseBusiness className="size-3 text-[#1B47A0]" aria-hidden="true" />
                  {getTypeLabel(item.type)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3FC] px-3 py-1 text-[11px] font-medium text-[#46536B]">
                  <Globe className="size-3 text-[#1B47A0]" aria-hidden="true" />
                  {getModeLabel(item.mode)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF3FC] px-3 py-1 text-[11px] font-medium text-[#46536B]">
                  <MapPin className="size-3 text-[#DC2626]" aria-hidden="true" />
                  {location}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-[#EEF3FC]/80 px-4 py-3">
              <p className="text-[11px] text-[#6B7A94]">
                {t('recruitment.studentScreens.opportunityDetails.companySize')}
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#111B33]">{companySize}</p>
            </div>
            <div className="rounded-xl bg-[#EEF3FC]/80 px-4 py-3">
              <p className="text-[11px] text-[#6B7A94]">
                {t('recruitment.studentScreens.opportunityDetails.founded')}
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#111B33]">{item.founded}</p>
            </div>
          </div>
        </section>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-4">
            <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
              <h2 className="text-sm font-bold text-[#111B33]">
                {t('recruitment.studentScreens.opportunityDetails.description')}
              </h2>
              <p className="mt-2.5 text-xs leading-5 text-[#46536B]">{description}</p>
            </section>

            <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
              <h2 className="text-sm font-bold text-[#111B33]">
                {t('recruitment.studentScreens.opportunityDetails.requirements')}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {item.requirements.map((line, idx) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-xs leading-5 text-[#46536B]"
                  >
                    <Check
                      className="mt-0.5 size-3.5 shrink-0 text-[#1B47A0]"
                      aria-hidden="true"
                    />
                    <span>{getField(item.id, `requirements.${idx}`, line)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
              <h2 className="text-sm font-bold text-[#111B33]">
                {t('recruitment.studentScreens.opportunityDetails.responsibilities')}
              </h2>
              <ol className="mt-3 space-y-2.5">
                {item.responsibilities.map((line, idx) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-xs leading-5 text-[#46536B]"
                  >
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[#EEF3FC] text-[10px] font-bold text-[#1B47A0]">
                      {idx + 1}
                    </span>
                    <span>{getField(item.id, `responsibilities.${idx}`, line)}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
              <h2 className="text-sm font-bold text-[#111B33]">
                {t('recruitment.studentScreens.opportunityDetails.requiredSkills')}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#EEF3FC] px-3 py-1 text-[11px] font-semibold text-[#111B33]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
              <h2 className="text-sm font-bold text-[#111B33]">
                {t('recruitment.studentScreens.opportunityDetails.aboutCompany', {
                  company: item.company,
                })}
              </h2>
              <p className="mt-2.5 text-xs leading-5 text-[#46536B]">{companyDescription}</p>
            </section>
          </div>
        </div>
      </div>

      {/* Status Notice or Action Buttons Below White Card */}
      {responseStatus === 'declined' ? (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/12 px-5 py-3.5 text-white"
        >
          <span className="flex items-center gap-2 text-xs font-semibold">
            <CheckCircle2 className="size-4 text-[#FDE68A]" aria-hidden="true" />
            {t('recruitment.studentScreens.opportunityDetails.messageDeclined')}
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => reconsiderOpportunity(item.id)}
              className={RECRUITMENT_WHITE_BUTTON}
            >
              {t('recruitment.studentScreens.opportunityDetails.keepConsidering')}
            </button>
            <Link to={ROUTES.recruitmentOpportunities} className={RECRUITMENT_PRIMARY_BUTTON}>
              {t('recruitment.studentScreens.opportunityDetails.back')}
            </Link>
          </div>
        </div>
      ) : responseStatus === 'accepted' ? (
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to={recruitmentApplicationPath(createdApplicationId ?? item.id)}
            className={RECRUITMENT_PRIMARY_BUTTON}
          >
            {t('recruitment.studentScreens.opportunityDetails.viewApplication')}
          </Link>
          <Link to={ROUTES.recruitmentOpportunities} className={RECRUITMENT_WHITE_BUTTON}>
            {t('recruitment.studentScreens.opportunityDetails.back')}
          </Link>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setDialog('interest')}
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[linear-gradient(135deg,#3568D4_0%,#2553B8_100%)] px-6 text-xs font-semibold text-white shadow-[0_10px_24px_-10px_rgba(13,36,85,0.65)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3E6]"
          >
            {t('recruitment.studentScreens.opportunityDetails.accept')}
          </button>
          <button
            type="button"
            onClick={() => setDialog('decline')}
            className={RECRUITMENT_WHITE_BUTTON}
          >
            {t('recruitment.studentScreens.opportunityDetails.decline')}
          </button>
        </div>
      )}

      {/* Accessible Radix Dialogs */}
      <Dialog.Root
        open={dialog !== null}
        onOpenChange={(open) => {
          if (!open) setDialog(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#0A1C46]/55 backdrop-blur-[3px]" />
          <Dialog.Content className="fixed start-1/2 top-1/2 z-50 w-[min(360px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[24px] bg-white p-6 text-center shadow-[0_24px_60px_-15px_rgba(10,28,70,0.45)] outline-none rtl:translate-x-1/2">
            {dialog === 'accepted' ? (
              <>
                <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#3568D4_0%,#6389DF_100%)] text-white shadow-md">
                  <Check className="size-7 stroke-[2.5]" aria-hidden="true" />
                </span>
                <Dialog.Title className="mt-4 text-lg font-bold text-[#111B33]">
                  {t('recruitment.studentScreens.opportunityDetails.acceptedTitle')}
                </Dialog.Title>
                <Dialog.Description className="mx-auto mt-1.5 max-w-[270px] text-xs leading-5 text-[#6B7A94]">
                  {t('recruitment.studentScreens.opportunityDetails.acceptedBody', {
                    company: item.company,
                  })}
                </Dialog.Description>
                <div className="mt-5 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setDialog(null);
                      navigate(recruitmentApplicationPath(createdApplicationId ?? item.id));
                    }}
                    className="inline-flex min-h-[40px] w-full items-center justify-center rounded-xl bg-[linear-gradient(135deg,#3568D4_0%,#2553B8_100%)] px-4 text-xs font-semibold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                  >
                    {t('recruitment.studentScreens.opportunityDetails.viewApplication')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDialog(null)}
                    className="min-h-[36px] rounded-xl text-xs font-semibold text-[#46536B] transition hover:bg-[#F3F6FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                  >
                    {t('recruitment.studentScreens.opportunityDetails.stayHere')}
                  </button>
                </div>
              </>
            ) : (
              <>
                <Dialog.Close
                  aria-label={t('recruitment.studentScreens.common.close')}
                  className="absolute end-4 top-4 rounded-full p-1 text-[#6B7A94] transition hover:bg-[#EEF3FC] hover:text-[#111B33] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                >
                  <X className="size-4" aria-hidden="true" />
                </Dialog.Close>

                {dialog === 'interest' ? (
                  <>
                    <span className="mx-auto mt-1 flex size-11 items-center justify-center rounded-xl bg-[#EEF3FC] text-[#1B47A0]">
                      <CircleCheck className="size-5" aria-hidden="true" />
                    </span>
                    <Dialog.Title className="mt-3.5 text-base font-bold text-[#111B33]">
                      {t('recruitment.studentScreens.opportunityDetails.interestTitle')}
                    </Dialog.Title>
                    <Dialog.Description className="mx-auto mt-2 max-w-[280px] text-xs leading-5 text-[#6B7A94]">
                      {t('recruitment.studentScreens.opportunityDetails.interestBody', {
                        title: item.title,
                        company: item.company,
                      })}
                    </Dialog.Description>
                    <div className="mt-5 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={handleConfirmInterest}
                        className="inline-flex min-h-[40px] w-full items-center justify-center rounded-xl bg-[linear-gradient(135deg,#3568D4_0%,#2553B8_100%)] px-4 text-xs font-semibold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                      >
                        {t('recruitment.studentScreens.opportunityDetails.confirmInterest')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDialog(null)}
                        className="inline-flex min-h-[40px] w-full items-center justify-center rounded-xl bg-[#EEF3FC] px-4 text-xs font-semibold text-[#111B33] transition hover:bg-[#E1EAF9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                      >
                        {t('recruitment.studentScreens.opportunityDetails.cancel')}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <Dialog.Title className="mt-2 text-base font-bold text-[#111B33]">
                      {t('recruitment.studentScreens.opportunityDetails.declineTitle')}
                    </Dialog.Title>
                    <Dialog.Description className="mx-auto mt-2 max-w-[270px] text-xs leading-5 text-[#6B7A94]">
                      {t('recruitment.studentScreens.opportunityDetails.declineBody')}
                    </Dialog.Description>
                    <div className="mt-5 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={handleConfirmDecline}
                        className="inline-flex min-h-[40px] w-full items-center justify-center rounded-xl bg-[#EEF3FC] px-4 text-xs font-semibold text-[#111B33] transition hover:bg-[#E1EAF9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                      >
                        {t('recruitment.studentScreens.opportunityDetails.yesDecline')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDialog(null)}
                        className="inline-flex min-h-[40px] w-full items-center justify-center rounded-xl bg-[linear-gradient(135deg,#3568D4_0%,#2553B8_100%)] px-4 text-xs font-semibold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                      >
                        {t('recruitment.studentScreens.opportunityDetails.keepConsidering')}
                      </button>
                    </div>
                  </>
                )}
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
