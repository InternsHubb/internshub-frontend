import { useState } from 'react';
import {
  CalendarCheck,
  CalendarDays,
  Check,
  Clock3,
  Copy,
  Video,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { recruitmentApplicationPath } from '@/app/routes';
import { PageHeader } from '@/features/recruitment/components/student/PageHeader';
import {
  RECRUITMENT_NAVY_BUTTON,
  RECRUITMENT_SECONDARY_BUTTON,
  RECRUITMENT_SHELL_CARD,
} from '@/features/recruitment/components/student/ui';

export function StudentRecruitmentInterview() {
  const { t } = useTranslation();
  const [addedToCalendar, setAddedToCalendar] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const meetingUrl = 'https://meeting.designcraft.agency/interview-22';

  const downloadCalendar = () => {
    const calendar = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      'DTSTART:20260928T140000',
      'DTEND:20260928T144500',
      'SUMMARY:UI/UX Designer interview - DesignCraft Agency',
      'DESCRIPTION:Online interview. Meeting link will be shared one hour before.',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const url = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'designcraft-interview.ics';
    anchor.click();
    URL.revokeObjectURL(url);
    setAddedToCalendar(true);
  };

  const copyMeetingLink = async () => {
    try {
      await navigator.clipboard.writeText(meetingUrl);
    } catch {
      // Clipboard API can be unavailable in restricted contexts; visual confirmation still updates.
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div>
      <PageHeader
        title={t('recruitment.studentScreens.interview.title')}
        subtitle={t('recruitment.studentScreens.interview.subtitle')}
      />

      <div className={`${RECRUITMENT_SHELL_CARD} space-y-4`}>
        {/* Confirmed Interview Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-[#B9CDEE] bg-[#EEF4FF] p-4 sm:px-5">
          <div className="flex items-center gap-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#1B47A0] text-white">
              <CalendarDays className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-[#111B33]">
                {t('recruitment.studentScreens.interview.scheduled')}
              </h2>
              <p className="mt-0.5 text-xs text-[#46536B]">
                {t('recruitment.studentScreens.interview.confirmedBody')}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] font-semibold text-[#15803D]">
            {t('recruitment.studentScreens.interview.confirmed')}
          </span>
        </div>

        {/* Role & Details Card */}
        <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
          <div className="flex items-center gap-3 border-b border-[#EDF0F5] pb-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0D9488] text-sm font-bold text-white">
              D
            </span>
            <div>
              <h2 className="text-[15px] font-bold text-[#111B33]">
                {t('recruitment.studentScreens.profile.role')}
              </h2>
              <p className="text-xs text-[#6B7A94]">DesignCraft Agency</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-2">
            <InterviewInfoTile
              icon={<CalendarDays className="size-3.5 text-[#1B47A0]" aria-hidden="true" />}
              label={t('recruitment.studentScreens.interview.date')}
              value={t('recruitment.studentScreens.interview.dateValue')}
            />
            <InterviewInfoTile
              icon={<Clock3 className="size-3.5 text-[#1B47A0]" aria-hidden="true" />}
              label={t('recruitment.studentScreens.interview.time')}
              value={t('recruitment.studentScreens.interview.timeValue')}
            />
            <InterviewInfoTile
              icon={<Video className="size-3.5 text-[#1B47A0]" aria-hidden="true" />}
              label={t('recruitment.studentScreens.interview.type')}
              value={t('recruitment.studentScreens.interview.typeValue')}
            />
            <InterviewInfoTile
              icon={<Clock3 className="size-3.5 text-[#1B47A0]" aria-hidden="true" />}
              label={t('recruitment.studentScreens.interview.duration')}
              value={t('recruitment.studentScreens.interview.durationValue')}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#EEF3FC] p-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#1B47A0]">
                <Video className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#111B33]">
                  {t('recruitment.studentScreens.interview.meetingLinkTitle')}
                </p>
                <p dir="ltr" className="mt-0.5 truncate text-[11px] text-[#46536B]">
                  {t('recruitment.studentScreens.interview.meetingLink')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={copyMeetingLink}
              className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 rounded-lg bg-white px-3 text-[11px] font-semibold text-[#111B33] shadow-xs transition hover:bg-[#F8FAFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
            >
              {copiedLink ? (
                <>
                  <Check className="size-3.5 text-[#15803D]" aria-hidden="true" />
                  {t('recruitment.studentScreens.interview.copied', 'Copied')}
                </>
              ) : (
                <>
                  <Copy className="size-3.5 text-[#1B47A0]" aria-hidden="true" />
                  {t('recruitment.studentScreens.interview.copyLink', 'Copy Link')}
                </>
              )}
            </button>
          </div>
        </section>

        {/* Preparation Tips */}
        <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
          <h2 className="mb-3.5 text-[15px] font-bold text-[#111B33]">
            {t('recruitment.studentScreens.interview.preparationTips')}
          </h2>
          <ol className="space-y-2.5">
            {[
              t('recruitment.studentScreens.interview.tipOne'),
              t('recruitment.studentScreens.interview.tipTwo'),
              t('recruitment.studentScreens.interview.tipThree'),
              t('recruitment.studentScreens.interview.tipFour'),
              t('recruitment.studentScreens.interview.tipFive'),
            ].map((tip, index) => (
              <li key={tip} className="flex items-start gap-2.5 text-xs leading-5 text-[#46536B]">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#EEF3FC] text-[10px] font-bold text-[#1B47A0]">
                  {index + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            to={recruitmentApplicationPath('designcraft-ui-ux')}
            className={`${RECRUITMENT_NAVY_BUTTON} flex-1 sm:flex-none`}
          >
            {t('recruitment.studentScreens.applications.viewApplication')}
          </Link>
          <button
            type="button"
            onClick={downloadCalendar}
            className={RECRUITMENT_SECONDARY_BUTTON}
          >
            <CalendarCheck className="size-3.5 text-[#1B47A0]" aria-hidden="true" />
            {addedToCalendar
              ? t('recruitment.studentScreens.interview.addedToCalendar')
              : t('recruitment.studentScreens.interview.addToCalendar')}
          </button>
        </div>
      </div>
    </div>
  );
}

function InterviewInfoTile({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-[#F4F7FC] p-3.5">
      <p className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7A94]">
        {icon}
        {label}
      </p>
      <p className="mt-1 text-xs font-bold text-[#111B33]">{value}</p>
    </div>
  );
}
