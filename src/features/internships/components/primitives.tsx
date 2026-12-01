import type { ReactNode } from 'react';

import dangerIcon from '@/assets/dashboard/ic-danger.svg';
import ctaArrow from '@/features/internships/assets/journey/ic-arrow-cta.svg';
import pillArrow from '@/features/internships/assets/journey/ic-arrow-pill.svg';
import { cn } from '@/shared/utils/cn';

// Building blocks shared by the internship and project dashboards. Colours follow the blue
// palette of the "internship 6 and 12 months" / "3 months" Figma sections (66:35097, 66:46461):
// primary #1b47a0, primary-light #5c86cf, navy #0d2455, gray-icon #8593ab.
// shortcut: Figma colours are inline values; move them to src/styles/tokens.css once the team
// adds the new blue palette there.

// Figma sub-card inside the journey's main card (e.g. "Your Senior", 66:36840).
export const CARD = 'rounded-[20px] border border-[#edf0f5] bg-white shadow-[0_6px_18px_rgba(13,36,84,0.06)]';
// The big panel every journey frame sits in (66:35237) and the Profile panel (66:35325).
export const MAIN_CARD = 'rounded-[28px] bg-[#fbfcff] shadow-[0_24px_60px_rgba(3,12,36,0.45)]';
// Figma "Button/Primary" (66:35324): navy, 16px radius, cyan arrow circle (see CtaArrow).
export const CTA_BUTTON =
  'flex h-[52px] w-full items-center justify-center gap-3 rounded-[16px] bg-[#1b3f8a] px-5 text-center text-[15px] font-semibold text-[#f3f6fc] drop-shadow-[0_8px_10px_rgba(13,36,85,0.3)] outline-none transition focus-visible:ring-2 focus-visible:ring-[#1b47a0] focus-visible:ring-offset-2';
export const CARD_LARGE = 'rounded-[36px] bg-white shadow-[0_4px_4px_rgba(0,0,0,0.25)]';
export const OUTLINE_CARD = 'rounded-[36px] border border-[#5c86cf]';
// Figma "Button/Sign Up": solid navy.
export const PRIMARY_FILL = 'bg-[#0d2455]';
// Old purple fill, still used by the Dashboard home (not part of the new Figma).
export const PURPLE_GRADIENT =
  'bg-[linear-gradient(172deg,rgba(106,42,138,0.92)_0%,rgba(59,4,84,0.96)_71.43%)]';
// Figma "Button" (14px radius, 47px min height) used by every action in these frames.
export const ACTION_BUTTON =
  'flex min-h-[47px] w-full items-center justify-center rounded-[14px] px-6 text-center text-[15px] font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-[#1b47a0] focus-visible:ring-offset-2';

// Grey-blue "In progress →" pill (Figma "Button/Apply", 66:36481).
export function StatusPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-[26px] min-w-[95px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#8593ab] px-3 text-[10px] font-semibold uppercase text-white">
      {children}
      <img src={pillArrow} alt="" aria-hidden="true" className="size-[10px] rtl:-scale-x-100" />
    </span>
  );
}

// Cyan arrow circle at the end of CTA_BUTTON.
export function CtaArrow() {
  return (
    <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-[14px] bg-[#22d3e6]">
      <img src={ctaArrow} alt="" className="size-[15px] rtl:-scale-x-100" />
    </span>
  );
}

// Icon + heading row ("My Internship", "Your Squad", "Your Senior"...).
export function IconHeading({ icon, children, className }: { icon: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-center gap-[3px]', className)}>
      <img src={icon} alt="" aria-hidden="true" className="size-6 shrink-0" />
      {children}
    </div>
  );
}

// 55px lilac tile holding a section icon (project page headings).
export function IconTile({ icon }: { icon: string }) {
  return <img src={icon} alt="" aria-hidden="true" className="size-[55px] shrink-0 rounded-2xl bg-[#e3e9f4]" />;
}

// Number tile (project links, top tasks).
export function NumberTile({ value }: { value: number }) {
  return (
    <span className="flex size-[55px] shrink-0 items-center justify-center rounded-2xl bg-[#e3e9f4] text-xl tracking-[0.13px] text-black">
      {value}
    </span>
  );
}

type ProgressBarProps = {
  value: number;
  max: number;
  label: string;
  className?: string;
  trackClassName?: string;
  fillClassName?: string;
};

export function ProgressBar({ value, max, label, className, trackClassName, fillClassName }: ProgressBarProps) {
  const percent = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn('h-1.5 w-full overflow-hidden rounded-full', trackClassName ?? 'bg-[#e3e9f4]', className)}
    >
      <div
        className={cn('h-full rounded-full', fillClassName ?? 'bg-[#1b47a0]')}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

// Figma "Notice" / "Alert / Notice" (66:36736, 66:38438): amber warning with the danger icon,
// green success with a ✓ badge, red error with a ! badge.
const NOTICE_TONES = {
  warning: { box: 'border-[0.8px] border-[rgba(27,71,160,0.07)] bg-[#fff7e6]', text: 'text-[#9a5700]', badge: null },
  success: { box: 'border border-[#a8e3c6] bg-[#e3f6ec]', text: 'text-[#00c707]', badge: { mark: '✓', color: 'bg-[#167545]' } },
  error: { box: 'border border-red-100 bg-[#fde5e5]', text: 'text-[#a10000]', badge: { mark: '!', color: 'bg-[#d93a3a]' } },
} as const;

export function Notice({ tone, children }: { tone: keyof typeof NOTICE_TONES; children: ReactNode }) {
  const { box, text, badge } = NOTICE_TONES[tone];
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={cn('flex items-center gap-3 rounded-[14px] p-4', box)}>
      {badge ? (
        <span aria-hidden="true" className={cn('flex size-[18px] shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white', badge.color)}>
          {badge.mark}
        </span>
      ) : (
        <img src={dangerIcon} alt="" aria-hidden="true" className="size-6 shrink-0" />
      )}
      <p className={cn('text-xs font-medium leading-[18px]', text)}>{children}</p>
    </div>
  );
}
