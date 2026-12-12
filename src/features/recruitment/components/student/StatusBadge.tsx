import type { ReactNode } from 'react';

export type StatusTone = 'danger' | 'success' | 'neutral' | 'warning' | 'brand';

const TONE_CLASSES: Record<StatusTone, string> = {
  danger: 'bg-[#FEE2E2] text-[#DC2626]',
  success: 'bg-[#DCFCE7] text-[#15803D]',
  neutral: 'bg-[#EEF3FC] text-[#46536B]',
  warning: 'bg-[#FEF3C7] text-[#B45309]',
  brand: 'bg-[#E0EAFF] text-[#1B47A0]',
};

type StatusBadgeProps = {
  tone: StatusTone;
  children: ReactNode;
  dot?: boolean;
  className?: string;
};

export function StatusBadge({
  tone,
  children,
  dot = false,
  className = '',
}: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex min-h-[24px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold leading-[15px] ${TONE_CLASSES[tone]} ${className}`}
    >
      {dot ? <span className="size-1.5 rounded-full bg-current" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
