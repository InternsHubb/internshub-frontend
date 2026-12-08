import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import brandImage from '@/assets/auth-brand-image.webp';
import AuthLayout, { type AuthTransitionDirection } from '@/shared/layouts/AuthLayout';
import { revealDelay } from '@/shared/utils/motion';

type LoginLayoutProps = {
  children: ReactNode;
  enterDirection?: AuthTransitionDirection;
  exitDirection?: AuthTransitionDirection | null;
};

type StepChipProps = {
  index: string;
  label: string;
  className: string;
  floatClassName: string;
  delayMs: number;
};

// Floating glass chips over the brand image (Figma "Login · Default").
function StepChip({ index, label, className, floatClassName, delayMs }: StepChipProps) {
  return (
    <div className={`auth-stagger absolute ${className}`} style={revealDelay(delayMs)}>
      <div
        className={`${floatClassName} flex min-w-[152px] items-center gap-2.5 rounded-[14px] border border-white/70 bg-white/92 px-3.5 py-3 shadow-[0_14px_34px_rgba(11,31,77,0.18)] backdrop-blur-md transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(11,31,77,0.24)]`}
      >
        <span className="grid size-[30px] place-items-center rounded-[9px] bg-[#143578] text-[10px] font-medium text-white">
          {index}
        </span>
        <span className="text-[11px] font-medium text-[#111b33]">{label}</span>
      </div>
    </div>
  );
}

export default function LoginLayout({ children, enterDirection, exitDirection }: LoginLayoutProps) {
  const { t } = useTranslation();

  return (
    <AuthLayout
      enterDirection={enterDirection}
      exitDirection={exitDirection}
      brand={{
        eyebrow: t('auth.login.brandEyebrow'),
        title: t('auth.login.brandTitle'),
        titleAccent: t('auth.login.brandTitleAccent'),
        description: t('auth.login.brandDescription'),
        highlights: t('auth.login.brandHighlights', { returnObjects: true }) as string[],
      }}
      brandImage={{ src: brandImage, alt: t('auth.login.imageAlt') }}
      brandExtra={
        <>
          <StepChip
            index="01"
            label={t('auth.login.brandStepOne')}
            className="-start-[18px] top-[228px]"
            floatClassName="auth-chip-float-1"
            delayMs={260}
          />
          <StepChip
            index="02"
            label={t('auth.login.brandStepTwo')}
            className="-end-[9px] top-[30px]"
            floatClassName="auth-chip-float-2"
            delayMs={340}
          />
        </>
      }
      header={{
        eyebrow: t('auth.login.eyebrow'),
        title: t('auth.login.title'),
        description: t('auth.login.description'),
      }}
      help={{
        text: t('auth.login.helpText'),
        linkLabel: t('auth.common.helpCenter'),
        href: '/help',
      }}
    >
      {children}
    </AuthLayout>
  );
}
