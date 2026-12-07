import { useTranslation } from 'react-i18next';
import { Check, Rocket } from 'lucide-react';

import { cn } from '@/shared/utils/cn';

import { UPGRADE_PLANS } from '@/features/courses/data/coursesScreensData';

type UpgradePlansProps = {
  onSelect?: (planId: string) => void;
  onUpgrade?: () => void;
  busyPlanId?: string | null;
  error?: string | null;
};

// Figma 300:65085 "Choose Your Growth Plan" (6 months / 12 months).
export function UpgradePlans({ onSelect, onUpgrade, busyPlanId, error }: UpgradePlansProps) {
  const { t } = useTranslation();

  return (
    <section aria-labelledby="growth-plan-title" className="flex flex-col items-center text-center">
      <h2 id="growth-plan-title" className="font-display text-2xl font-semibold leading-8 text-text-on-light sm:text-[30px]">
        {t('courses.plans.title')}
      </h2>
      <p className="mt-4 max-w-[640px] font-display text-base leading-6 text-text-on-light-secondary">
        {t('courses.plans.subtitle')}
      </p>

      <div className="mt-9 grid w-full max-w-[720px] grid-cols-1 items-start gap-x-6 gap-y-8 md:grid-cols-2">
        {UPGRADE_PLANS.map((plan) => {
          const isPopular = plan.popular;
          const featureKeys = plan.months === 6
            ? ['plan6mFeature1', 'plan6mFeature2', 'plan6mFeature3', 'plan6mFeature4']
            : ['plan12mFeature1', 'plan12mFeature2', 'plan12mFeature3', 'plan12mFeature4'];
          const isBusy = busyPlanId === plan.id;

          return (
            <div key={plan.id} className="relative flex flex-col">
              {isPopular && (
                <span className="absolute -top-3 start-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-pill bg-secondary px-4 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.04em] text-primary-darker rtl:translate-x-1/2">
                  {t('courses.plans.mostPopular')}
                </span>
              )}

              <div
                className={cn(
                  'flex min-h-[340px] flex-col rounded-[20px] p-6 text-start shadow-[0_10px_26px_rgba(10,28,70,0.16)]',
                  isPopular ? 'bg-primary-darker text-white' : 'border border-border-default bg-background-card text-text-on-light',
                )}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      'flex size-8 items-center justify-center rounded-full',
                      isPopular ? 'bg-white/15 text-secondary' : 'bg-primary-lightest text-primary',
                    )}
                  >
                    <Rocket className="size-4" aria-hidden="true" />
                  </span>
                  <p className={cn('font-display text-[22px] font-semibold leading-7', isPopular ? 'text-white' : 'text-text-on-light')}>
                    {t('courses.plans.months', { count: plan.months })}
                  </p>
                </div>

                <div className="mt-5 flex items-end gap-2">
                  <span className={cn('font-display text-[40px] font-bold leading-none', isPopular ? 'text-white' : 'text-primary')}>
                    {plan.pricePerMonth}
                  </span>
                  <span className={cn('pb-1 font-display text-xs leading-4', isPopular ? 'text-white/80' : 'text-text-on-light-muted')}>
                    {t('courses.plans.perMonth')}
                  </span>
                </div>

                <div className={cn('my-5 h-px w-full', isPopular ? 'bg-white/15' : 'bg-gray-hairline')} />

                <ul className="space-y-2.5">
                  {featureKeys.map((key) => (
                    <li key={key} className="flex items-start gap-2.5">
                      <span
                        className={cn(
                          'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full',
                          isPopular ? 'bg-secondary/20 text-secondary' : 'bg-status-success-bg text-status-success-dark',
                        )}
                      >
                        <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span className={cn('font-display text-sm leading-5', isPopular ? 'text-white/90' : 'text-text-on-light-secondary')}>
                        {t(`courses.plans.${key}`)}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => onSelect?.(plan.id)}
                  className={cn(
                    'mt-auto flex h-11 w-full items-center justify-center rounded-[10px] font-display text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60',
                    isPopular
                      ? 'bg-background-card text-primary-dark hover:bg-white focus-visible:ring-secondary'
                      : 'border border-primary bg-background-card text-primary hover:bg-primary-lightest focus-visible:ring-primary',
                  )}
                >
                  {isBusy ? '…' : isPopular ? t('courses.plans.startNow') : t('courses.plans.choosePlan')}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {error && (
        <p role="alert" className="mt-6 w-full max-w-[720px] rounded-[12px] bg-status-error-bg px-4 py-3 text-center font-display text-sm text-status-error-dark">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={onUpgrade}
        className="mt-8 flex h-11 w-full max-w-[720px] items-center justify-center rounded-[12px] bg-primary-dark px-6 font-display text-sm font-semibold text-white outline-none transition-colors hover:bg-primary-darker focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        {t('courses.plans.upgradeNow')}
      </button>
    </section>
  );
}

export default UpgradePlans;
