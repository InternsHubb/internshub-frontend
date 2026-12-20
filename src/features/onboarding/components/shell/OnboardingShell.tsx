import { type ReactNode, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, Check, HelpCircle, Info, RotateCcw } from 'lucide-react';
import { ROUTES } from '@/app/routes';
import { LanguageSwitcher } from '@/shared/components/navigation/LanguageSwitcher';
import { Modal } from '@/shared/components/ui';
import { cn } from '@/shared/utils/cn';
import { STEPPER_NODES, useOnboarding } from '@/features/onboarding/store/onboarding.store';

export function OnboardingGlyph({ className = 'size-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 6.5A2.5 2.5 0 016.5 4h11A2.5 2.5 0 0120 6.5v7A2.5 2.5 0 0117.5 16H10l-4.2 3.4c-.5.4-1.3 0-1.3-.7V6.5z"
        fill="currentColor"
        opacity=".18"
      />
      <path
        d="M9 10.2c.6-1 1.6-1.6 3-1.6 1.6 0 2.7.8 2.7 2 0 1-.6 1.5-1.6 2-1.1.5-1.6.9-1.6 1.7 0 .6.4 1 1.1 1 .8 0 1.4-.4 1.9-1.1"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function OnboardingLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <div
      className={cn(
        'grid place-items-center rounded-lg shrink-0',
        inverse
          ? 'size-7 bg-white text-[var(--ob-blue-700)]'
          : 'size-9 bg-[var(--ob-blue-700)] text-white',
      )}
    >
      <OnboardingGlyph className={inverse ? 'size-4' : 'size-5'} />
    </div>
  );
}

export function OnboardingShellHeader({ onOpenHelp }: { onOpenHelp: () => void }) {
  const { t } = useTranslation();
  const { isPreviewMode, resetPreview } = useOnboarding();

  return (
    <header className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 pt-5 pb-2 sm:px-8 lg:px-20 lg:pt-6">
      <Link
        to={ROUTES.home}
        className="flex items-center gap-2.5 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ob-blue-700)] rounded-lg"
      >
        <OnboardingLogo />
        <span dir="ltr" className="text-[20px] font-extrabold tracking-tight text-[var(--ob-navy)] sm:text-[22px]">
          Interns <span className="text-[var(--ob-blue-700)]">HUB</span>
        </span>
      </Link>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {isPreviewMode && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ob-amber-100)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ob-amber-800)]">
            <Info className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{t('onboarding.shell.devPreviewBadge')}</span>
          </span>
        )}
        {isPreviewMode && (
          <button
            type="button"
            onClick={resetPreview}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ob-border)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--ob-navy)] transition hover:bg-[var(--ob-input-fill)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ob-blue-700)]"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{t('onboarding.shell.resetPreview')}</span>
          </button>
        )}
        <LanguageSwitcher variant="subtle" />
        <button
          type="button"
          onClick={onOpenHelp}
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--ob-blue-700)] hover:underline sm:text-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ob-blue-700)] rounded px-1.5 py-1"
        >
          <HelpCircle className="size-4 sm:hidden" aria-hidden="true" />
          <span>{t('onboarding.shell.needHelp')}</span>
        </button>
      </div>
    </header>
  );
}

export function OnboardingStepper({
  activeIndex,
  completedIndices,
}: {
  activeIndex: number;
  completedIndices: ReadonlyArray<number>;
}) {
  const { t } = useTranslation();

  return (
    <nav aria-label={t('onboarding.shell.stepperLabel')} className="mx-auto mt-2 w-full max-w-[1120px] px-4 sm:px-6 xl:px-0">
      <div className="no-scrollbar flex items-center justify-between gap-2 overflow-x-auto rounded-[16px] border border-[#E6EBF5] bg-white px-4 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:px-8 lg:px-10">
        {STEPPER_NODES.map((node, index) => {
          const isDone = completedIndices.includes(index);
          const isActive = index === activeIndex && !isDone;
          const label = t(node.labelKey);

          return (
            <div key={node.id} className="flex min-w-0 flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1 shrink-0">
                <div
                  aria-current={isActive ? 'step' : undefined}
                  className={cn(
                    'grid size-8 place-items-center rounded-full text-[11px] font-bold transition-colors sm:size-9 sm:text-[12px]',
                    isDone
                      ? 'bg-[var(--ob-green-600)] text-white'
                      : isActive
                        ? 'bg-[var(--ob-blue-700)] text-white ring-4 ring-[var(--ob-chip-blue)]'
                        : 'border border-[#CBD5E1] bg-white text-[var(--ob-slate-400)]',
                  )}
                >
                  {isDone ? (
                    <Check className="size-4 stroke-[2.6]" aria-hidden="true" />
                  ) : (
                    String(index + 1).padStart(2, '0')
                  )}
                </div>
                <span
                  className={cn(
                    'whitespace-nowrap text-[11px] font-semibold sm:text-[12px]',
                    isDone || isActive ? 'text-[var(--ob-navy)]' : 'text-[var(--ob-slate-400)]',
                  )}
                >
                  {label}
                </span>
              </div>

              {index < STEPPER_NODES.length - 1 && (
                <div
                  aria-hidden="true"
                  className={cn(
                    'mx-2 mt-[-18px] min-w-[16px] flex-1 border-t border-dashed sm:mx-3',
                    isDone ? 'border-[var(--ob-green-600)]/55' : 'border-[#CBD5E1]',
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}

export function StepChip({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-center pt-6 sm:pt-8">
      <span className="rounded-full bg-[var(--ob-chip-blue)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--ob-blue-600)]">
        {children}
      </span>
    </div>
  );
}

export function OnboardingHeading({
  lead,
  accent,
  solid = false,
}: {
  lead: string;
  accent?: string;
  solid?: boolean;
}) {
  return (
    <h1 className="mt-4 text-center text-[30px] font-extrabold leading-[1.1] tracking-tight text-[var(--ob-navy)] sm:text-[38px] lg:text-[44px]">
      {lead}
      {accent && (
        <>
          {' '}
          {solid ? (
            <span>{accent}</span>
          ) : (
            <span className="bg-gradient-to-r from-[var(--ob-blue-700)] to-[var(--ob-cyan-600)] bg-clip-text text-transparent">
              {accent}
            </span>
          )}
        </>
      )}
    </h1>
  );
}

export function OnboardingSubheading({ children }: { children: ReactNode }) {
  return (
    <p className="mx-auto mt-2 max-w-[620px] text-center text-[14px] leading-6 text-[var(--ob-slate-500)] sm:text-[15px]">
      {children}
    </p>
  );
}

export function OnboardingCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'rounded-[16px] border border-[var(--ob-hairline)] bg-[var(--ob-card)] shadow-[var(--ob-shadow-card)]',
        className,
      )}
    >
      {children}
    </div>
  );
}

export type ChipTone = 'blue' | 'green' | 'amber' | 'grey' | 'mint' | 'red';

const CHIP_TONES: Record<ChipTone, string> = {
  blue: 'bg-[var(--ob-chip-blue)] text-[var(--ob-blue-600)]',
  green: 'bg-[var(--ob-green-100)] text-[var(--ob-green-700)]',
  amber: 'bg-[var(--ob-amber-100)] text-[var(--ob-amber-800)]',
  grey: 'bg-[#F1F5F9] text-[var(--ob-slate-500)]',
  mint: 'bg-[var(--ob-mint-300)] text-[var(--ob-navy)]',
  red: 'bg-[var(--ob-red-100)] text-[var(--ob-red-700)]',
};

export function OnboardingChip({
  tone = 'blue',
  className,
  children,
}: {
  tone?: ChipTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold',
        CHIP_TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function OnboardingProgressBar({
  value,
  tone = 'navy',
  heightClass = 'h-1.5',
  label,
}: {
  value: number;
  tone?: 'navy' | 'green' | 'mint';
  heightClass?: string;
  label?: string;
}) {
  const clamped = Math.min(100, Math.max(0, value));
  const fill =
    tone === 'green'
      ? 'bg-[var(--ob-green-600)]'
      : tone === 'mint'
        ? 'bg-[var(--ob-mint-300)]'
        : 'bg-[var(--ob-blue-700)]';

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      className={cn('w-full overflow-hidden rounded-full bg-[var(--ob-border)]', heightClass)}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-300', fill)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}

export function OnboardingActions({
  backLabel,
  onBack,
  showBack = true,
  nextLabel,
  onNext,
  nextDisabled = false,
  nextLoading = false,
  caption,
  wide = false,
}: {
  backLabel?: string;
  onBack?: () => void;
  showBack?: boolean;
  nextLabel: string;
  onNext: () => void;
  nextDisabled?: boolean;
  nextLoading?: boolean;
  caption?: string;
  wide?: boolean;
}) {
  const { t } = useTranslation();

  return (
    <div className="mt-8 sm:mt-10">
      <div
        className={cn(
          'flex flex-col-reverse gap-3 sm:flex-row sm:items-center',
          wide ? 'justify-between' : 'justify-end',
        )}
      >
        {showBack && onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-[12px] border border-[var(--ob-border)] bg-white px-6 text-[14px] font-semibold text-[var(--ob-navy)] transition hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ob-blue-700)]"
          >
            <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
            <span>{backLabel ?? t('onboarding.common.back')}</span>
          </button>
        )}

        <div className={cn(wide && 'sm:flex-1')}>
          <button
            type="button"
            disabled={nextDisabled || nextLoading}
            onClick={onNext}
            className={cn(
              'inline-flex h-11 w-full items-center justify-center gap-2 rounded-[12px] px-6 text-[14px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ob-blue-700)] focus-visible:ring-offset-2 sm:w-auto',
              wide && 'sm:w-full',
              nextDisabled || nextLoading
                ? 'cursor-not-allowed bg-[var(--ob-border)] text-[var(--ob-slate-400)]'
                : 'bg-[var(--ob-blue-700)] text-white hover:bg-[#173B85]',
            )}
          >
            {nextLoading && (
              <span
                aria-hidden="true"
                className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
              />
            )}
            <span>{nextLabel}</span>
            {!nextLoading && <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {caption && (
        <p className={cn('mt-2 text-[11px] text-[var(--ob-slate-400)]', wide ? 'text-center' : 'sm:text-end')}>
          {caption}
        </p>
      )}
    </div>
  );
}

export function OnboardingFooterBand() {
  const { t } = useTranslation();

  return (
    <footer className="mt-auto bg-[var(--ob-navy)] px-4 py-5 text-white sm:px-8 lg:px-20">
      <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-2.5">
        <OnboardingLogo inverse />
        <span dir="ltr" className="text-[15px] font-bold text-white">
          Interns HUB
        </span>
        <span className="text-[12px] text-white/80">
          {t('onboarding.shell.footerTagline')}
        </span>
      </div>
    </footer>
  );
}

export function OnboardingFrame({
  children,
  showFooter = true,
  className,
}: {
  children: ReactNode;
  showFooter?: boolean;
  className?: string;
}) {
  const { t } = useTranslation();
  const { activeStepperIndex, completedStepperIndices } = useOnboarding();
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <div
      className={cn(
        'onboarding-app flex min-h-screen flex-col bg-[var(--ob-page)] text-[var(--ob-navy)]',
        className,
      )}
    >
      <OnboardingShellHeader onOpenHelp={() => setHelpOpen(true)} />
      <OnboardingStepper
        activeIndex={activeStepperIndex}
        completedIndices={completedStepperIndices}
      />
      <main className="mx-auto w-full max-w-[1120px] flex-1 px-4 pb-10 sm:px-6 xl:px-0">
        {children}
      </main>
      {showFooter && <OnboardingFooterBand />}

      <Modal
        open={helpOpen}
        onOpenChange={setHelpOpen}
        title={t('onboarding.helpModal.title')}
        description={t('onboarding.helpModal.subtitle')}
        closeLabel={t('onboarding.common.close')}
      >
        <div className="space-y-3 text-sm text-[var(--ob-slate-500)]">
          <p>{t('onboarding.helpModal.body1')}</p>
          <p className="rounded-xl border border-[var(--ob-border)] bg-[var(--ob-amber-50)] px-3.5 py-2.5 text-xs text-[var(--ob-amber-800)]">
            {t('onboarding.helpModal.previewNote')}
          </p>
        </div>
      </Modal>
    </div>
  );
}
