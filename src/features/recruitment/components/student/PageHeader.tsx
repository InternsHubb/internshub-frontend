import type { ReactNode } from 'react';

type PageHeaderProps = {
  title: string;
  subtitle: string;
  action?: ReactNode;
  status?: ReactNode;
  eyebrow?: string;
};

/**
 * Hero page header displayed directly over the blue gradient background,
 * matching the Figma student recruitment screens.
 */
export function PageHeader({ title, subtitle, action, status, eyebrow }: PageHeaderProps) {
  const rightSlot = action ?? status;

  return (
    <header className="mb-5 flex flex-wrap items-center justify-between gap-4">
      <div className="min-w-0">
        {eyebrow ? <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#B9D4F3]">{eyebrow}</p> : null}
        <h1 className="text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-white sm:text-[30px]">
          {title}
        </h1>
        <p className="mt-1.5 max-w-[720px] text-[13px] leading-5 text-[#C4D1EA] sm:text-sm">
          {subtitle}
        </p>
      </div>
      {rightSlot ? <div className="flex shrink-0 flex-wrap items-center gap-2.5">{rightSlot}</div> : null}
    </header>
  );
}
