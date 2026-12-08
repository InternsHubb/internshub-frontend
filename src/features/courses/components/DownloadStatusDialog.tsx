import { Dialog } from 'radix-ui';
import { useTranslation } from 'react-i18next';
import { Check, X } from 'lucide-react';

type DownloadStatusDialogProps = {
  status: 'success' | 'failed' | null;
  onClose: () => void;
  onAction?: () => void;
};

// Figma 300:65512 "Download Successful!" and 300:65521 "Download Failed" dialogs.
export function DownloadStatusDialog({ status, onClose, onAction }: DownloadStatusDialogProps) {
  const { t } = useTranslation();
  const isSuccess = status === 'success';

  return (
    <Dialog.Root open={status !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-primary-deep/50 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed start-1/2 top-1/2 z-50 flex w-[min(560px,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-6 rounded-[36px] bg-background-card p-6 text-center shadow-[0_4px_4px_rgba(0,0,0,0.25)] outline-none rtl:translate-x-1/2 sm:p-10">
          <span
            aria-hidden="true"
            className={
              isSuccess
                ? 'flex size-[120px] items-center justify-center rounded-full bg-status-success-bg text-status-success'
                : 'flex size-[120px] items-center justify-center rounded-full bg-status-error-bg text-status-error'
            }
          >
            {isSuccess ? <Check className="size-16" strokeWidth={3} /> : <X className="size-16" strokeWidth={3} />}
          </span>

          <div className="space-y-4">
            <Dialog.Title className="font-display text-[32px] font-bold leading-8 text-text-on-light">
              {isSuccess ? t('courses.video.downloadSuccessTitle') : t('courses.video.downloadFailedTitle')}
            </Dialog.Title>
            <Dialog.Description className="font-display text-base font-normal leading-5 text-text-on-light-secondary">
              {isSuccess ? t('courses.video.downloadSuccessBody') : t('courses.video.downloadFailedBody')}
            </Dialog.Description>
          </div>

          <button
            type="button"
            onClick={onAction ?? onClose}
            className="flex h-[45px] w-full items-center justify-center rounded-pill bg-primary-dark px-8 font-display text-base font-semibold leading-6 text-white outline-none transition-colors hover:bg-primary-darker focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {isSuccess ? t('courses.video.viewCourse') : t('courses.video.tryAgain')}
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default DownloadStatusDialog;
