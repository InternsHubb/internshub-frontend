import { cn } from '@/shared/utils/cn';
import { initialsOf } from '@/shared/utils/initials';

export interface AvatarProps {
  name: string;
  src?: string | null;
  initials?: string;
  online?: boolean;
  verified?: boolean;
  className?: string;
  fallbackClassName?: string;
}

/**
 * Shared user/mentor avatar with initials fallback and optional online or verified status badge.
 */
export function Avatar({
  name,
  src,
  initials,
  online = false,
  verified = false,
  className,
  fallbackClassName,
}: AvatarProps) {
  const displayInitials = initials ?? initialsOf(name || '?', false);

  return (
    <span className="relative inline-flex shrink-0">
      {src ? (
        <img
          src={src}
          alt={name}
          className={cn(
            'rounded-full bg-[var(--ms-surface-tint,var(--color-info-soft))] object-cover text-[var(--ms-primary,var(--color-brand-primary))]',
            className,
          )}
        />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            'flex items-center justify-center rounded-full bg-brand-primary font-bold text-white',
            className,
            fallbackClassName,
          )}
        >
          {displayInitials}
        </span>
      )}
      {online && (
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 -end-0.5 size-3 rounded-full border-2 border-white bg-[var(--ms-online-dot,var(--color-success))]"
        />
      )}
      {verified && (
        <span
          aria-hidden="true"
          className="absolute -bottom-1 -end-1 flex size-5 items-center justify-center rounded-full border-2 border-white bg-[var(--ms-primary,var(--color-brand-primary))] text-[10px] font-bold text-white"
        >
          ✓
        </span>
      )}
    </span>
  );
}

export default Avatar;
