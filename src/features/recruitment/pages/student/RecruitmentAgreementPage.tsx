import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  ShieldCheck,
  Clock3,
  AlertTriangle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/app/routes';
import { useRecruitment } from '@/features/recruitment/context/RecruitmentContext';
import { PageHeader } from '@/features/recruitment/components/student/PageHeader';
import {
  RECRUITMENT_NAVY_BUTTON,
  RECRUITMENT_PRIMARY_BUTTON,
  RECRUITMENT_SECONDARY_BUTTON,
  RECRUITMENT_SHELL_CARD,
} from '@/features/recruitment/components/student/ui';

export function StudentRecruitmentAgreement() {
  const { t } = useTranslation();
  const { studentProfile, agreementSigned, signedAt, signAgreement } = useRecruitment();
  const [searchParams] = useSearchParams();
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);
  const waitingForEmployer = searchParams.get('status') === 'waiting-employer';

  if (waitingForEmployer) {
    return <WaitingForEmployerSignature studentName={studentProfile.name} t={t} />;
  }

  const clauses = [
    {
      title: t('recruitment.studentScreens.agreementScreen.sectionConfidentiality'),
      text: t('recruitment.studentScreens.agreementScreen.sectionConfidentialityText'),
    },
    {
      title: t('recruitment.studentScreens.agreementScreen.sectionIntellectualProperty'),
      text: t('recruitment.studentScreens.agreementScreen.sectionIntellectualPropertyText'),
    },
    {
      title: t('recruitment.studentScreens.agreementScreen.sectionConduct'),
      text: t('recruitment.studentScreens.agreementScreen.sectionConductText'),
    },
    {
      title: t('recruitment.studentScreens.agreementScreen.sectionHours'),
      text: t('recruitment.studentScreens.agreementScreen.sectionHoursText'),
    },
    {
      title: t('recruitment.studentScreens.agreementScreen.sectionTermination'),
      text: t('recruitment.studentScreens.agreementScreen.sectionTerminationText'),
    },
  ];

  const keyPoints = [
    t('recruitment.studentScreens.agreementScreen.confidentiality'),
    t('recruitment.studentScreens.agreementScreen.ip'),
    t('recruitment.studentScreens.agreementScreen.hours'),
    t('recruitment.studentScreens.agreementScreen.conduct'),
    t('recruitment.studentScreens.agreementScreen.termination'),
  ];

  return (
    <div>
      <PageHeader
        title={t('recruitment.studentScreens.agreementScreen.title')}
        subtitle={t('recruitment.studentScreens.agreementScreen.subtitle')}
        status={
          agreementSigned ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3.5 py-1.5 text-xs font-bold text-[#15803D]">
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              {t('recruitment.studentScreens.agreementScreen.signed')}
            </span>
          ) : (
            <span className="inline-flex items-center rounded-full bg-[#FEF3C7] px-3.5 py-1.5 text-xs font-bold text-[#B45309]">
              {t('recruitment.studentScreens.agreementScreen.pending')}
            </span>
          )
        }
      />

      <div className={`${RECRUITMENT_SHELL_CARD} space-y-4`}>
        {/* Signed Confirmation Hero (when signed) */}
        {agreementSigned ? (
          <section className="rounded-[20px] border border-[#BBF7D0] bg-[#F0FDF4] p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#16A34A] text-white shadow-sm">
                  <CheckCircle2 className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-lg font-bold text-[#111B33]">
                    {t('recruitment.studentScreens.agreementScreen.signed')}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[#46536B]">
                    {t('recruitment.studentScreens.agreementScreen.agreementName')}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-0.5 text-[11px] font-bold text-[#15803D]">
                    {t('recruitment.studentScreens.agreementScreen.statusCompleted')}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsExpanded((v) => !v)}
                  className={RECRUITMENT_SECONDARY_BUTTON}
                >
                  {isExpanded
                    ? t('recruitment.studentScreens.agreementScreen.hideFull')
                    : t('recruitment.studentScreens.agreementScreen.view')}
                </button>
                <Link to={ROUTES.recruitmentCompletion} className={RECRUITMENT_NAVY_BUTTON}>
                  {t('recruitment.studentScreens.agreementScreen.continue')}
                  <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        ) : (
          <div className="flex items-center gap-3 rounded-[18px] border border-[#B9CDEE] bg-[#EEF4FF] px-4 py-3 text-xs font-medium text-[#111B33]">
            <ShieldCheck className="size-4 shrink-0 text-[#1B47A0]" aria-hidden="true" />
            <span>{t('recruitment.studentScreens.agreementScreen.bothSign')}</span>
          </div>
        )}

        {/* Signature Progress Card */}
        <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#1B47A0]">
                {t('recruitment.agreement.signatureProgress')}
              </p>
              <h2 className="mt-1 text-[15px] font-bold text-[#111B33]">
                {agreementSigned
                  ? t('recruitment.agreement.allSigned')
                  : t('recruitment.agreement.oneRemaining')}
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#6B7A94]">
              {t('recruitment.agreement.completedCount', {
                completed: agreementSigned ? 2 : 1,
                total: 2,
              })}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl bg-[#F8FAFF] p-3.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-xs font-bold text-[#15803D]">
                <Check className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-[#111B33]">DesignCraft Agency</p>
                <p className="text-[11px] text-[#6B7A94]">
                  {t('recruitment.agreement.role.employer')} ·{' '}
                  {t('recruitment.agreement.signedOn', { date: 'Oct 28, 2026' })}
                </p>
              </div>
              <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                {t('recruitment.agreement.signed')}
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-[#F8FAFF] p-3.5">
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  agreementSigned
                    ? 'bg-[#DCFCE7] text-[#15803D]'
                    : 'bg-[#FEF3C7] text-[#B45309]'
                }`}
              >
                {agreementSigned ? <Check className="size-4" aria-hidden="true" /> : '2'}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-[#111B33]">{studentProfile.name}</p>
                <p className="text-[11px] text-[#6B7A94]">
                  {t('recruitment.agreement.role.student')} ·{' '}
                  {agreementSigned
                    ? t('recruitment.agreement.signedOn', { date: signedAt ?? 'Oct 28, 2026' })
                    : t('recruitment.agreement.signatureRequested')}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  agreementSigned
                    ? 'bg-[#DCFCE7] text-[#15803D]'
                    : 'bg-[#FEF3C7] text-[#B45309]'
                }`}
              >
                {agreementSigned ? t('recruitment.agreement.signed') : t('recruitment.agreement.pending')}
              </span>
            </div>
          </div>
        </section>

        {/* Agreement Document Card (Collapsed / Expanded) */}
        {(!agreementSigned || isExpanded) ? (
          <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EDF0F5] pb-4">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF3FC] text-[#1B47A0]">
                  <FileText className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-[15px] font-bold text-[#111B33]">
                    {t('recruitment.studentScreens.agreementScreen.documentTitle')}
                  </h2>
                  <p className="mt-0.5 text-[11px] text-[#6B7A94]">
                    {t('recruitment.studentScreens.agreementScreen.version')}
                  </p>
                </div>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                  agreementSigned
                    ? 'bg-[#DCFCE7] text-[#15803D]'
                    : 'bg-[#FEF3C7] text-[#B45309]'
                }`}
              >
                {agreementSigned
                  ? t('recruitment.agreement.signed')
                  : t('recruitment.studentScreens.agreementScreen.pending')}
              </span>
            </div>

            <p className="mt-4 text-xs leading-5 text-[#46536B]">
              {t('recruitment.studentScreens.agreementScreen.summary')}
            </p>

            {/* Key Summary Points */}
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 rounded-xl bg-[#F8FAFF] px-3 py-2 text-xs font-medium text-[#111B33]"
                >
                  <Check className="size-3.5 shrink-0 text-[#1B47A0]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Expand / Collapse Full Agreement Toggle */}
            <div className="mt-4">
              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setIsExpanded((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF3FC] px-4 py-2 text-xs font-bold text-[#1B47A0] transition hover:bg-[#E1EAF9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
              >
                {isExpanded ? (
                  <>
                    <ChevronUp className="size-4" aria-hidden="true" />
                    {t('recruitment.studentScreens.agreementScreen.hideFull').replace(/^[⌃⌄]\s*/, '')}
                  </>
                ) : (
                  <>
                    <ChevronDown className="size-4" aria-hidden="true" />
                    {t('recruitment.studentScreens.agreementScreen.viewFull').replace(/^[⌃⌄]\s*/, '')}
                  </>
                )}
              </button>
            </div>

            {/* Expanded Full Clauses */}
            {isExpanded ? (
              <div className="mt-4 space-y-3 rounded-2xl border border-[#DCE3F0] bg-[#F8FAFF] p-4 sm:p-5">
                {clauses.map((clause, index) => (
                  <article key={clause.title} className="border-b border-[#E3E9F4] pb-3 last:border-b-0 last:pb-0">
                    <h3 className="text-xs font-bold text-[#111B33]">
                      {index + 1}. {clause.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#46536B]">{clause.text}</p>
                  </article>
                ))}
              </div>
            ) : null}

            {/* Signing Controls (only before signing) */}
            {!agreementSigned ? (
              <div className="mt-5 border-t border-[#EDF0F5] pt-4">
                <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-[#F8FAFF] p-3.5">
                  <input
                    type="checkbox"
                    checked={hasAcceptedTerms}
                    onChange={(e) => setHasAcceptedTerms(e.target.checked)}
                    className="mt-0.5 size-4 rounded border-[#C3CBD9] text-[#1B47A0] focus:ring-[#1B47A0]"
                  />
                  <span className="text-xs leading-5 text-[#111B33]">
                    {t(
                      'recruitment.studentScreens.agreementScreen.confirmCheckbox',
                      'I have reviewed the Student–Employer Liability Agreement terms and agree to sign electronically.',
                    )}
                  </span>
                </label>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={!hasAcceptedTerms}
                    onClick={signAgreement}
                    className={RECRUITMENT_PRIMARY_BUTTON}
                  >
                    <ShieldCheck className="size-4" aria-hidden="true" />
                    {t('recruitment.studentScreens.agreementScreen.sign')}
                  </button>
                  {!hasAcceptedTerms ? (
                    <span className="text-[11px] text-[#6B7A94]">
                      {t(
                        'recruitment.studentScreens.agreementScreen.checkToSignHint',
                        'Confirm the agreement checkbox above to enable signing.',
                      )}
                    </span>
                  ) : null}
                </div>
              </div>
            ) : null}
          </section>
        ) : null}
      </div>
    </div>
  );
}

function WaitingForEmployerSignature({
  studentName,
  t,
}: {
  studentName: string;
  t: ReturnType<typeof useTranslation>['t'];
}) {
  const copy = 'recruitment.agreement';

  return (
    <div>
      <PageHeader
        title={t(`${copy}.title`)}
        subtitle={t(`${copy}.subtitle`)}
        status={(
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3.5 py-1.5 text-xs font-bold text-[#A95100]">
            <Clock3 className="size-3.5" aria-hidden="true" />
            {t(`${copy}.badge.waiting-employer`)}
          </span>
        )}
      />

      <div className={`${RECRUITMENT_SHELL_CARD} space-y-4`}>
        <section className="flex flex-col gap-4 rounded-[20px] border border-[#EDF0F5] bg-white p-5 sm:flex-row sm:items-center">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#0796B4] text-base font-bold text-white">D</span>
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-bold text-[#111B33]">UI/UX Designer</h2>
            <p className="mt-0.5 text-xs text-[#6B7A94]">DesignCraft Agency · Alexandria</p>
            <p className="mt-1 text-xs text-[#6B7A94]">UI/UX Designer · Internship · Hybrid · 3 months · starts Nov 1, 2026</p>
          </div>
          <div className="flex items-center gap-2 border-t border-[#E8ECF3] pt-3 sm:border-s sm:border-t-0 sm:ps-4 sm:pt-0">
            <span className="flex size-9 items-center justify-center rounded-full bg-[#4F78C5] text-xs font-bold text-white">{studentName.split(/\s+/).map((part) => part[0]).slice(0, 2).join('')}</span>
            <div>
              <p className="text-xs font-bold text-[#111B33]">{studentName}</p>
              <p className="text-[11px] text-[#6B7A94]">87% · Cohort 12</p>
            </div>
          </div>
        </section>

        <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#1B47A0]">{t(`${copy}.signatureProgress`)}</p>
              <h2 className="mt-1 text-[18px] font-bold text-[#111B33]">{t(`${copy}.oneRemaining`)}</h2>
            </div>
            <span className="text-xs font-semibold text-[#6B7A94]">{t(`${copy}.completedCount`, { completed: 1, total: 2 })}</span>
          </div>
          <div className="mt-4 divide-y divide-[#E5EAF4] rounded-2xl border border-[#E6ECF8] bg-[#F5F8FE] px-4">
            <SignatureRow name={studentName} meta={t(`${copy}.signedOn`, { date: 'Oct 28, 2026' })} state={t(`${copy}.signed`)} signed />
            <SignatureRow name="DesignCraft Agency" meta={t(`${copy}.signatureRequested`)} state={t(`${copy}.pending`)} />
          </div>
        </section>

        <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EEF3FC] px-3 py-1 text-[11px] font-semibold text-[#6B7A94]">
            <FileText className="size-3.5" aria-hidden="true" />{t(`${copy}.legalBadge`)}
          </span>
          <h2 className="mt-3 text-sm font-bold text-[#111B33]">{t(`${copy}.legalTitle`)}</h2>
          <p className="mt-1 text-xs leading-5 text-[#6B7A94]">{t(`${copy}.legalBody`)}</p>
        </section>

        <section role="status" className="rounded-[20px] border border-[#F3D9A4] bg-[#FFF9ED] p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#A95100]">
            <AlertTriangle className="size-4" aria-hidden="true" />{t(`${copy}.blockedTitle`)}
          </h2>
          <p className="mt-1 text-xs leading-5 text-[#8D6B36]">{t(`${copy}.blockedBody`, { student: studentName, company: 'DesignCraft Agency' })}</p>
        </section>
      </div>
    </div>
  );
}

function SignatureRow({
  name,
  meta,
  state,
  signed = false,
}: {
  name: string;
  meta: string;
  state: string;
  signed?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 py-3 first:pt-3 last:pb-3">
      <span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${signed ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-[#FEF3C7] text-[#A95100]'}`}>
        {signed ? <Check className="size-4" aria-hidden="true" /> : '—'}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-bold text-[#111B33]">{name}</p>
        <p className="text-[11px] text-[#6B7A94]">{meta}</p>
      </div>
      <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${signed ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-[#FEF3C7] text-[#A95100]'}`}>{state}</span>
    </div>
  );
}
