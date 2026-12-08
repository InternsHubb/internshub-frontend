import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import checkWhite from '@/assets/auth/check-white.svg';
import brandImage from '@/assets/auth-brand-image.webp';
import AuthLayout, { type AuthTransitionDirection } from '@/shared/layouts/AuthLayout';
import { revealDelay } from '@/shared/utils/motion';

type RegisterLayoutProps = {
  children: ReactNode;
  enterDirection?: AuthTransitionDirection;
  exitDirection?: AuthTransitionDirection | null;
};

type StepProps = {
  marker: ReactNode;
  label: string;
  isDone?: boolean;
};

function Step({ marker, label, isDone = false }: StepProps) {
  return (
    <li className="flex min-w-0 items-center gap-[7px]">
      <span
        className={`grid size-[27px] shrink-0 place-items-center rounded-[9px] border text-[10px] font-medium text-[#111b33] transition-transform duration-200 ${
          isDone ? 'border-[#157544] bg-[#157544]' : 'border-[#c4d1ea] bg-white'
        }`}
      >
        {marker}
      </span>
      {/* Labels may wrap instead of overflowing the pill on narrow panels or in Arabic. */}
      <span className="min-w-0 text-[10px] leading-3 text-[#111b33]">{label}</span>
    </li>
  );
}

function StepConnector() {
  return <li aria-hidden="true" className="mx-[9px] h-px min-w-3 flex-1 bg-[#c4d1ea]" />;
}

// Figma "Register · Default": glass progress pill overlapping the bottom of the brand image.
function ProgressPill() {
  const { t } = useTranslation();

  return (
    <div className="auth-stagger absolute inset-x-[18px] top-[240px]" style={revealDelay(260)}>
      <ol
        aria-label={t('auth.register.progressLabel')}
        className="flex min-h-[70px] items-center rounded-[17px] border border-white/65 bg-white/92 px-4 py-[13px] shadow-[0_15px_35px_rgba(11,31,77,0.18)] backdrop-blur-md transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(11,31,77,0.24)]"
      >
        <Step
          marker={<img alt="" src={checkWhite} className="animate-checkmark-pop h-5 w-[13px]" />}
          label={t('auth.register.stepCreate')}
          isDone
        />
        <StepConnector />
        <Step marker="2" label={t('auth.register.stepProfile')} />
        <StepConnector />
        <Step marker="3" label={t('auth.register.stepPath')} />
      </ol>
    </div>
  );
}

export default function RegisterLayout({ children, enterDirection, exitDirection }: RegisterLayoutProps) {
  const { t } = useTranslation();

  return (
    <AuthLayout
      variant="register"
      enterDirection={enterDirection}
      exitDirection={exitDirection}
      brand={{
        eyebrow: t('auth.register.brandEyebrow'),
        title: t('auth.register.brandTitle'),
        titleAccent: t('auth.register.brandTitleAccent'),
        description: t('auth.register.brandDescription'),
        highlights: t('auth.register.brandHighlights', { returnObjects: true }) as string[],
      }}
      brandImage={{ src: brandImage, alt: t('auth.register.imageAlt') }}
      brandExtra={<ProgressPill />}
      header={{
        eyebrow: t('auth.register.eyebrow'),
        title: t('auth.register.title'),
        description: t('auth.register.description'),
      }}
      help={{
        text: t('auth.register.helpText'),
        linkLabel: t('auth.common.helpCenter'),
        href: '/help',
      }}
    >
      {children}
    </AuthLayout>
  );
}
