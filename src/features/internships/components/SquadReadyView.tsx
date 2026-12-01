import { useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';

import keyIcon from '@/assets/dashboard/ic-key.svg';
import peopleIcon from '@/assets/dashboard/ic-people.svg';
import { ProjectSummaryCard } from '@/features/internships/components/ProjectSummaryCard';
import { ACTION_BUTTON, CARD, IconHeading, Notice, ProgressBar, PRIMARY_FILL } from '@/features/internships/components/primitives';
import { MemberAvatar, SquadMemberCard } from '@/features/internships/components/SquadMemberCard';
import { EMPTY_SEAT_AVATAR, SQUAD_SEATS, type SquadState } from '@/features/internships/data/internshipDashboard';
import type { PlanMock } from '@/features/internships/data/plans/planJourney';
import type { SquadDetailsDto } from '@/features/internships/types/internships.types';
import { toSquadMembers } from '@/features/internships/utils/internship';
import { cn } from '@/shared/utils/cn';

// "pre start" frames (66:36603, 66:37454, 66:38305): the squad, the Senior and the readiness
// check. Pressing "Ready" marks the learner ready; the Senior starts the project once every
// seat is filled and every member is ready. Mock data while the backend is disconnected.

function SeniorCard({ name, photo }: { name: string | null; photo: string }) {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="senior-title" className={`${CARD} min-w-0 p-6`}>
      <IconHeading icon={peopleIcon}>
        <h2 id="senior-title" className="text-2xl font-bold">
          <Trans i18nKey="dashboard.squad.seniorTitle" components={{ purple: <span className="text-[#1b47a0]" /> }} />
        </h2>
      </IconHeading>
      <div className="mt-4 flex flex-wrap items-center gap-6">
        {name ? <MemberAvatar photo={photo} /> : <MemberAvatar src={EMPTY_SEAT_AVATAR} />}
        <div className="min-w-0 flex-1 basis-40">
          <p className="text-2xl font-bold uppercase"><bdi>{name || t('dashboard.squad.seniorPending')}</bdi></p>
          <p className="mt-6 text-xl font-semibold">{t('dashboard.squad.seniorRole')}</p>
        </div>
      </div>
    </section>
  );
}

function ReadinessRow({ label, value, max }: { label: string; value: number; max: number }) {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3 text-base">
        <p>{label}</p>
        <p className="text-[#828282]">{t('dashboard.squad.seats', { value, max })}</p>
      </div>
      <ProgressBar value={value} max={max} label={label} />
    </div>
  );
}

type SquadReadyViewProps = { state: SquadState; squad: SquadDetailsDto; people: PlanMock['people'] };

export function SquadReadyView({ state, squad, people }: SquadReadyViewProps) {
  const { t } = useTranslation();
  const [hasPressedReady, setHasPressedReady] = useState(state.hasPressedReady);
  // The API has no member avatars, tracks or GitHub names yet: the plan mock fills them in.
  const members = toSquadMembers(squad).map((member) => ({ ...member, ...people.members[member.id] }));
  const seats = Math.max(SQUAD_SEATS, members.length);
  const seatList = [...members, ...Array.from({ length: seats - members.length }, () => null)];
  const pressedNow = hasPressedReady && !state.hasPressedReady;
  const membersReady = state.membersReady + Number(pressedNow);
  const notice = pressedNow ? 'youAreReady' : state.notice;

  return (
    <>
      <Notice tone={notice === 'allSet' ? 'success' : 'warning'}>{t(`dashboard.squad.notice.${notice}`)}</Notice>
      <section aria-labelledby="squad-title" className={`${CARD} min-w-0 p-4 sm:p-6`}>
        <IconHeading icon={peopleIcon}>
          <h1 id="squad-title" className="text-2xl font-bold">
            <Trans i18nKey="dashboard.squad.title" components={{ purple: <span className="text-[#1b47a0]" /> }} />
          </h1>
        </IconHeading>
        <p className="mt-2 text-xs font-medium leading-[18px]">{t('dashboard.squad.description')}</p>
        <ul className="mt-10 grid grid-cols-2 justify-items-center gap-x-3 gap-y-8 md:grid-cols-4">
          {seatList.map((member, index) => <SquadMemberCard key={member?.id ?? `seat-${index}`} member={member} seatNumber={index + 1} />)}
        </ul>
      </section>
      <div className="grid min-w-0 gap-6 lg:grid-cols-2">
        <SeniorCard name={squad.seniorName} photo={people.seniorPhoto} />
        <section aria-labelledby="readiness-title" className={`${CARD} flex min-w-0 flex-col gap-4 p-6`}>
          <IconHeading icon={keyIcon} className="gap-2">
            <h2 id="readiness-title" className="text-xl font-bold">
              <Trans i18nKey="dashboard.squad.readinessTitle" components={{ purple: <span className="text-[#1b47a0]" /> }} />
            </h2>
          </IconHeading>
          <ReadinessRow label={t('dashboard.squad.seatsFilled')} value={state.seatsFilled} max={seats} />
          <ReadinessRow label={t('dashboard.squad.membersReady')} value={membersReady} max={seats} />
          <button
            type="button"
            onClick={() => setHasPressedReady(true)}
            disabled={hasPressedReady}
            aria-pressed={hasPressedReady}
            className={cn(
              ACTION_BUTTON,
              'mt-auto',
              hasPressedReady
                ? 'border-2 border-[#16794a] bg-white text-[#16794a]'
                : `${PRIMARY_FILL} text-white shadow-[0_10px_22px_rgba(13,36,84,0.2)] hover:brightness-110`,
            )}
          >
            {t('dashboard.squad.ready')}
          </button>
        </section>
      </div>
      <ProjectSummaryCard isActive={false} />
    </>
  );
}
