import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

interface PasswordStrengthMeterProps {
  password: string;
}

type StrengthLevel = 0 | 1 | 2 | 3 | 4;

const LEVEL_COLORS: Record<StrengthLevel, { bar: string; text: string }> = {
  0: { bar: 'bg-[#e3e9f4]', text: 'text-[#7c8aa3]' },
  1: { bar: 'bg-[#d92d20]', text: 'text-[#b42318]' },
  2: { bar: 'bg-[#d97706]', text: 'text-[#b45309]' },
  3: { bar: 'bg-[#2e6bf0]', text: 'text-[#1b47a0]' },
  4: { bar: 'bg-[#157544]', text: 'text-[#157544]' },
};

export default function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  const { t } = useTranslation();

  const { level, rules } = useMemo(() => {
    const checks = [
      { id: 'length', met: password.length >= 8, label: t('auth.register.strength.ruleLength') },
      { id: 'upper', met: /[A-Z]/.test(password), label: t('auth.register.strength.ruleUpper') },
      { id: 'lower', met: /[a-z]/.test(password), label: t('auth.register.strength.ruleLower') },
      { id: 'number', met: /\d/.test(password), label: t('auth.register.strength.ruleNumber') },
      { id: 'symbol', met: /[^A-Za-z0-9]/.test(password), label: t('auth.register.strength.ruleSymbol') },
    ];

    const passed = checks.filter((c) => c.met).length;
    let computedLevel: StrengthLevel = 0;
    if (password.length > 0) {
      if (passed <= 2) computedLevel = 1;
      else if (passed === 3) computedLevel = 2;
      else if (passed === 4) computedLevel = 3;
      else computedLevel = 4;
    }

    return { level: computedLevel, rules: checks };
  }, [password, t]);

  const isOpen = password.length > 0;
  const palette = LEVEL_COLORS[level];
  const levelLabel =
    level === 1
      ? t('auth.register.strength.weak')
      : level === 2
        ? t('auth.register.strength.fair')
        : level === 3
          ? t('auth.register.strength.good')
          : level === 4
            ? t('auth.register.strength.strong')
            : '';

  return (
    <div
      className={`auth-collapse ${isOpen ? 'mt-0.5' : 'mt-0'}`}
      data-open={isOpen ? 'true' : 'false'}
      aria-live="polite"
    >
      <div>
        <div className="rounded-xl border border-[#e3e9f4] bg-[#f8fafd] px-3.5 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-[#46536b]">
              {t('auth.register.strength.label')}
            </span>
            <span className={`text-[11px] font-semibold transition-colors duration-200 ${palette.text}`}>
              {levelLabel}
            </span>
          </div>

          {/* 4-segment animated progress bar */}
          <div className="mt-2 grid grid-cols-4 gap-1.5" aria-hidden="true">
            {[1, 2, 3, 4].map((segment) => {
              const filled = level >= segment;
              return (
                <div key={segment} className="h-1.5 overflow-hidden rounded-full bg-[#e3e9f4]">
                  <div
                    className={`h-full rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      filled ? palette.bar : 'bg-transparent'
                    }`}
                    style={{ width: filled ? '100%' : '0%' }}
                  />
                </div>
              );
            })}
          </div>

          {/* Live requirement pills */}
          <ul className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
            {rules.map((rule) => (
              <li
                key={rule.id}
                className={`inline-flex items-center gap-1 text-[10px] font-medium transition-colors duration-200 ${
                  rule.met ? 'text-[#157544]' : 'text-[#7c8aa3]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`grid size-3.5 place-items-center rounded-full transition-colors duration-200 ${
                    rule.met ? 'bg-[#157544]/12 text-[#157544]' : 'bg-[#e3e9f4] text-[#7c8aa3]'
                  }`}
                >
                  {rule.met ? (
                    <svg
                      viewBox="0 0 12 12"
                      fill="none"
                      className="animate-checkmark-pop size-2.5"
                    >
                      <path
                        d="M2.5 6.2L4.8 8.5L9.5 3.6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <span className="size-1 rounded-full bg-current" />
                  )}
                </span>
                <span>{rule.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
