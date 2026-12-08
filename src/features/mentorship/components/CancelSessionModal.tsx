import React from 'react';
import { useTranslation } from 'react-i18next';
import { Dialog } from 'radix-ui';
import { AlertTriangle, CalendarX2, Check, Clock, X } from 'lucide-react';

import { Button } from '@/shared/components/ui';
import { MentorAvatar } from '@/features/mentorship/components/MentorshipParts';
import type { MentorshipSession } from '@/features/mentorship/types/mentorship';

interface CancelSessionModalProps {
  isOpen: boolean;
  isLate?: boolean;
  isLateCancellation?: boolean;
  isSubmitting?: boolean;
  session?: MentorshipSession | null;
  onClose: () => void;
  onConfirm: () => void;
}

export const CancelSessionModal: React.FC<CancelSessionModalProps> = ({
  isOpen,
  isLate = false,
  isLateCancellation,
  isSubmitting = false,
  session,
  onClose,
  onConfirm,
}) => {
  const { t } = useTranslation();
  const late = isLateCancellation !== undefined ? isLateCancellation : isLate;

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && !isSubmitting) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-xs" />
        <Dialog.Content className="mentorship-app fixed start-1/2 top-1/2 z-50 w-[min(360px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--ms-border)] bg-[var(--ms-surface)] p-6 shadow-[var(--ms-shadow-elevated)] outline-none rtl:translate-x-1/2">
          <Dialog.Close
            disabled={isSubmitting}
            aria-label={t('mentorship.cancelModal.close')}
            className="absolute end-4 top-4 flex size-7 items-center justify-center rounded-full text-[var(--ms-muted)] transition hover:bg-[var(--ms-surface-muted)] hover:text-[var(--ms-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)] disabled:opacity-50"
          >
            <X className="size-4" aria-hidden="true" />
          </Dialog.Close>

          {/* Header Icon Tile with Green Standard or Amber Late Badge */}
          <div className="mx-auto mb-4 flex justify-center">
            <div className="relative flex size-13 items-center justify-center rounded-2xl bg-[var(--ms-primary)] text-white shadow-sm">
              <CalendarX2 className="size-6" aria-hidden="true" />
              {late ? (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -end-1 flex size-5 items-center justify-center rounded-full border-2 border-white bg-warning text-white"
                >
                  <Clock className="size-3" />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -end-1 flex size-5 items-center justify-center rounded-full border-2 border-white bg-success text-white"
                >
                  <Check className="size-3 stroke-[3]" />
                </span>
              )}
            </div>
          </div>

          <div className="text-center">
            <Dialog.Title className="text-lg font-extrabold text-[var(--ms-ink)]">
              {t(late ? 'mentorship.cancelModal.lateTitle' : 'mentorship.cancelModal.standardTitle')}
            </Dialog.Title>
            <Dialog.Description className="mt-1 text-xs text-[var(--ms-muted)]">
              {t(
                late
                  ? 'mentorship.cancelModal.lateSubtitle'
                  : 'mentorship.cancelModal.standardSubtitle',
              )}
            </Dialog.Description>
          </div>

          {/* Session Summary Row */}
          {session && (
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] px-3.5 py-2.5 text-xs">
              <div className="flex min-w-0 items-center gap-2.5">
                <MentorAvatar
                  name={session.mentorName}
                  avatarUrl={session.mentorAvatarUrl}
                  className="size-8 rounded-full text-[11px]"
                />
                <div className="min-w-0">
                  <p className="truncate font-bold text-[var(--ms-ink)]">
                    <bdi>{session.mentorName}</bdi>
                  </p>
                  <p className="truncate text-[10px] text-[var(--ms-muted)]">
                    <bdi>{session.mentorTitle || session.trackName}</bdi>
                  </p>
                </div>
              </div>
              <div className="shrink-0 text-end">
                <p className="font-semibold text-[var(--ms-ink)]">{session.shortDate}</p>
                <p className="text-[10px] text-[var(--ms-muted)]">{session.time}</p>
              </div>
            </div>
          )}

          {/* Policy Notice Row */}
          {late ? (
            <div className="mt-3.5 flex items-start gap-2.5 rounded-xl border border-warning/25 bg-warning-soft px-3.5 py-2.5 text-start text-xs text-warning">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold">{t('mentorship.cancelModal.lateInfoTitle')}</p>
                <p className="mt-0.5 text-[11px] opacity-90">
                  {t('mentorship.cancelModal.lateInfoBody')}
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-3.5 flex items-center gap-2.5 rounded-xl border border-success/25 bg-success-soft px-3.5 py-2.5 text-start text-xs font-medium text-success">
              <Check className="size-4 shrink-0" aria-hidden="true" />
              <span>{t('mentorship.cancelModal.standardInfo')}</span>
            </div>
          )}

          <div className="mt-5 space-y-2">
            <Button
              variant="danger"
              size="md"
              isLoading={isSubmitting}
              leftIcon={<CalendarX2 className="size-3.5" />}
              onClick={onConfirm}
              className="w-full !h-10 !text-xs"
            >
              {isSubmitting
                ? t('mentorship.cancelModal.cancelling')
                : t('mentorship.cancelModal.confirm')}
            </Button>
            <Button
              variant="outline"
              size="md"
              disabled={isSubmitting}
              onClick={onClose}
              className="w-full !h-10 !border-[var(--ms-border)] !text-xs !text-[var(--ms-ink)]"
            >
              {t('mentorship.cancelModal.keep')}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default CancelSessionModal;
