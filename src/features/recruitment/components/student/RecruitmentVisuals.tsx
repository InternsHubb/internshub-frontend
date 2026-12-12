import type { ReactNode } from 'react';
import { Bell, BriefcaseBusiness, CalendarDays, CheckCircle2, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Opportunity } from '@/features/recruitment/data/student/opportunities';

const OPPORTUNITY_TRANSLATION_KEYS: Record<string, string> = {
  'novatech-frontend': 'novatechFrontend',
  'designcraft-uiux': 'designcraftUiux',
  'designcraft-ui-ux': 'designcraftUiux',
  'startupflow-product': 'startupflowProduct',
  'cloudbase-react': 'cloudbaseReact',
};

export function useLocalizedOpportunity() {
  const { t } = useTranslation();

  const getField = (opportunityId: string, field: string, fallback: string) => {
    const key = OPPORTUNITY_TRANSLATION_KEYS[opportunityId];
    if (!key) return fallback;
    return t(`recruitment.studentScreens.opportunityData.${key}.${field}`, {
      defaultValue: fallback,
    });
  };

  const getTypeLabel = (type: Opportunity['type'] | string) => {
    const keyMap: Record<string, string> = {
      'Full-time': 'fullTime',
      Internship: 'internship',
      'Part-time': 'partTime',
    };
    const key = keyMap[type];
    return key ? t(`recruitment.studentScreens.common.${key}`, { defaultValue: type }) : type;
  };

  const getModeLabel = (mode: Opportunity['mode'] | string) => {
    const keyMap: Record<string, string> = {
      Remote: 'remote',
      Hybrid: 'hybrid',
      'On-site': 'onsite',
    };
    const key = keyMap[mode];
    return key ? t(`recruitment.studentScreens.common.${key}`, { defaultValue: mode }) : mode;
  };

  return { getField, getTypeLabel, getModeLabel };
}

export function ScoreRing({
  score,
  label,
  size = 112,
  variant = 'light-card',
  tone = 'blue',
}: {
  score: number;
  label: string;
  size?: number;
  variant?: 'hero' | 'light-card';
  tone?: 'blue' | 'warning';
}) {
  const radius = 42;
  const circumference = Math.PI * 2 * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const strokeOffset = circumference * (1 - clamped / 100);

  const trackColor =
    variant === 'hero' ? 'rgba(255, 255, 255, 0.2)' : tone === 'warning' ? '#FEF3C7' : '#E6ECF8';
  const strokeColor =
    variant === 'hero'
      ? '#FFFFFF'
      : tone === 'warning'
        ? '#D97706'
        : 'url(#recruitmentScoreRingGrad)';

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 100 100"
        className="size-full -rotate-90"
        role="img"
        aria-label={`${label}: ${clamped}%`}
      >
        <defs>
          <linearGradient id="recruitmentScoreRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1B47A0" />
            <stop offset="100%" stopColor="#5C86CF" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth="7.5"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeOffset}
        />
      </svg>
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center text-center ${
          variant === 'hero' ? 'text-white' : 'text-[#111B33]'
        }`}
      >
        <span className="text-[24px] font-bold leading-none tracking-tight">{clamped}%</span>
        <span
          className={`mt-1 text-[10px] font-medium leading-tight ${
            variant === 'hero' ? 'text-white/80' : 'text-[#6B7A94]'
          }`}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

/**
 * Decorative spotlight placeholder rendered in the second grid column when a
 * filter shows a single card or empty state, matching the Figma frames.
 */
export function SpotlightIllustrationCard({
  icon = 'briefcase',
  className = '',
}: {
  icon?: 'briefcase' | 'calendar' | 'document' | 'check' | 'bell';
  className?: string;
}) {
  const IconComp =
    icon === 'calendar'
      ? CalendarDays
      : icon === 'document'
        ? FileText
        : icon === 'check'
          ? CheckCircle2
          : icon === 'bell'
            ? Bell
            : BriefcaseBusiness;

  return (
    <div
      aria-hidden="true"
      className={`relative flex min-h-[164px] items-center justify-center overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#EEF4FF_0%,#E3ECFC_100%)] ${className}`}
    >
      <div className="relative flex size-36 items-center justify-center rounded-full border border-[#C9D8F3]">
        <div className="flex size-24 items-center justify-center rounded-full border border-[#D4E1F7]">
          <span className="flex size-14 items-center justify-center rounded-full bg-white text-[#111B33] shadow-[0_8px_20px_-6px_rgba(17,27,51,0.18)]">
            <IconComp className="size-6 stroke-[1.8]" />
          </span>
        </div>
        <span className="absolute end-3 top-3 size-2 rounded-full bg-[#14B8A6]" />
        <span className="absolute bottom-4 start-2 size-2 rounded-full bg-[#22C55E]" />
        <span className="absolute bottom-3 end-5 size-2 rounded-full bg-[#F59E0B]" />
      </div>
    </div>
  );
}

export function PanelCard({
  title,
  action,
  children,
  className = '',
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-[20px] border border-[#EDF0F5] bg-white p-5 shadow-[0_2px_10px_-4px_rgba(17,27,51,0.06)] ${className}`}
    >
      {title || action ? (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title ? <h2 className="text-[15px] font-bold text-[#111B33]">{title}</h2> : <span />}
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}
