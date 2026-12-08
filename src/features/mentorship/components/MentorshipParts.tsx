import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertCircle } from 'lucide-react';

import { Avatar, Button, EmptyState, ErrorState, Loader } from '@/shared/components/ui';
import { getLocalTimeZone, getShortTimezoneLabel } from '@/shared/utils';

// Feature-local UI helpers for the mentorship screens (consumes shared primitives + --ms-* tokens).

export function MentorAvatar({
  name,
  avatarUrl,
  online,
  verified,
  className = '',
}: {
  name: string;
  avatarUrl?: string | null;
  online?: boolean;
  verified?: boolean;
  className?: string;
}) {
  return (
    <Avatar
      name={name}
      src={avatarUrl}
      online={online}
      verified={verified}
      className={className}
      fallbackClassName="bg-[var(--ms-primary)] text-white"
    />
  );
}

export function MentorshipLoadState({ errorKey, onRetry }: { errorKey: string | null; onRetry?: () => void }) {
  const { t } = useTranslation();
  if (!onRetry) {
    return <Loader label={t('mentorship.live.loading')} />;
  }
  return (
    <div className="mx-auto max-w-md py-6">
      <ErrorState
        title={t('mentorship.live.loadError')}
        message={errorKey ? t(errorKey) : t('common.errors.unknown')}
        onRetry={onRetry}
        retryLabel={t('mentorship.live.retry')}
      />
    </div>
  );
}

export function MentorshipNotice({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-lg py-6">
      <EmptyState title={title} description={description} action={children} />
    </div>
  );
}

export function ActionError({ messageKey }: { messageKey: string | null }) {
  const { t } = useTranslation();
  if (!messageKey) return null;
  return (
    <p
      role="alert"
      className="flex items-center gap-2 rounded-[var(--radius-control)] border border-danger/25 bg-danger-soft px-3.5 py-2.5 text-xs font-medium text-danger"
    >
      <AlertCircle aria-hidden="true" className="size-4 shrink-0" />
      <span>{t(messageKey)}</span>
    </p>
  );
}

export function MentorshipPrimaryButton({
  className = '',
  children,
  ...rest
}: React.ComponentProps<typeof Button>) {
  return (
    <Button
      className={`!bg-[var(--ms-primary)] hover:!bg-[var(--ms-primary-hover)] !text-white !rounded-[10px] ${className}`}
      {...rest}
    >
      {children}
    </Button>
  );
}

export function useTimeZoneLabel(): string {
  const { t } = useTranslation();
  return t('mentorship.live.timeZone', { zone: getLocalTimeZone() });
}

export { getShortTimezoneLabel };
