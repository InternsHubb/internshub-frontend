import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

import dislikeIcon from '@/assets/dashboard/ic-dislike.svg';
import githubIcon from '@/assets/dashboard/ic-github.svg';
import { ACTION_BUTTON, IconHeading, OUTLINE_CARD, PRIMARY_FILL } from '@/features/internships/components/primitives';
import type { GithubStatus } from '@/features/internships/data/internshipDashboard';
import { BackendError, getBackendErrorKey } from '@/backend';
import { updateGithubUsername } from '@/features/internships/services/internshipsService';
import { cn } from '@/shared/utils/cn';

// GitHub username card on the waiting screens. Saving sends PUT /api/me/github. The API has no
// way to read the saved username back, so the card always opens in its "add" state.

const VALID_USERNAME = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

type GithubUsernameCardProps = {
  initialStatus?: GithubStatus;
  initialUsername?: string;
  onStatusChange?: (status: GithubStatus) => void;
};

export function GithubUsernameCard({ initialStatus = 'add', initialUsername = '', onStatusChange }: GithubUsernameCardProps) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<GithubStatus>(initialStatus);
  const [username, setUsername] = useState(initialUsername);
  const [isSaving, setIsSaving] = useState(false);
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const invalid = status === 'invalid';
  // `missing` is the add form outlined in red ("missed user name", 66:40862).
  const isEditing = status === 'add' || status === 'missing';
  const copyKey = status === 'missing' ? 'add' : status;

  const changeStatus = (next: GithubStatus) => {
    setStatus(next);
    onStatusChange?.(next);
  };

  async function saveUsername(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedUsername = username.trim();
    setUsername(trimmedUsername);
    setErrorKey(null);
    if (!VALID_USERNAME.test(trimmedUsername)) {
      changeStatus('invalid');
      return;
    }
    setIsSaving(true);
    try {
      await updateGithubUsername(trimmedUsername);
      changeStatus('saved');
    } catch (error) {
      // The API rejects usernames it can't use with 400.
      if (error instanceof BackendError && error.status === 400) changeStatus('invalid');
      else setErrorKey(getBackendErrorKey(error));
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section aria-labelledby="github-title" className={cn(OUTLINE_CARD, 'p-6', (invalid || status === 'missing') && 'border-[3px] border-[#c53131]')}>
      <IconHeading icon={githubIcon} className="gap-2">
        <h2 id="github-title" className={cn('text-base font-semibold', invalid ? 'text-[#d93a3a]' : status === 'missing' ? 'text-[#0d2455]' : 'text-[#1b47a0]')}>
          {t(`dashboard.github.${copyKey}.title`)}
        </h2>
      </IconHeading>
      <p role={invalid ? 'alert' : 'status'} id="github-feedback" className="mt-2 ps-8 text-xs font-semibold leading-[18px] text-[#828282]">
        {t(`dashboard.github.${copyKey}.hint`)}
      </p>
      <form onSubmit={(event) => void saveUsername(event)} className="mt-3 flex flex-col gap-4 sm:ps-[30px]">
        <div className={cn(!isEditing && 'flex flex-wrap items-center justify-between gap-2 py-2')}>
          <label htmlFor="github-username" className={cn('font-semibold', isEditing ? 'sr-only' : invalid ? 'flex items-center gap-2 text-[13px] text-[#d93a3a]' : 'text-[15px] text-[#828282]')}>
            {invalid && <img src={dislikeIcon} alt="" className="h-auto w-6" />}
            {t('dashboard.github.usernameLabel')}
          </label>
          <input
            id="github-username"
            dir="ltr"
            value={username}
            placeholder={t('dashboard.github.placeholder')}
            onChange={(event) => setUsername(event.target.value)}
            readOnly={!isEditing || isSaving}
            aria-invalid={invalid}
            aria-describedby={invalid ? 'github-feedback github-error' : 'github-feedback'}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className={cn('min-w-0 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#1b47a0]', isEditing ? 'h-[50px] w-full rounded-[12px] border border-[#e3e9f4] bg-[#f3f6fc] px-4 placeholder:text-[#979797]' : 'w-full rounded-sm bg-transparent text-end text-lg text-black sm:w-1/2', invalid && 'text-base text-[#d93a3a]')}
          />
          {invalid && <p id="github-error" className="w-full text-xs font-medium text-[#828282]">{t('dashboard.github.invalid.error')}</p>}
        </div>
        {errorKey && <p role="alert" className="text-xs font-semibold text-[#a10000]">{t('dashboard.github.saveError')} {t(errorKey)}</p>}
        {isEditing ? (
          // Keys stop React from reusing one <button> for both, which would flip `type` mid-click.
          // Disabled until there's a username, but keeps Figma's navy (66:36567).
          <button key="save" type="submit" disabled={isSaving || !username.trim()} className={`${ACTION_BUTTON} ${PRIMARY_FILL} text-white shadow-[0_10px_22px_rgba(13,36,84,0.2)] disabled:cursor-not-allowed disabled:opacity-85`}>
            {t(isSaving ? 'dashboard.github.saving' : 'dashboard.github.save')}
          </button>
        ) : (
          <button
            key="edit"
            type="button"
            onClick={() => changeStatus('add')}
            className={cn(ACTION_BUTTON, invalid ? 'bg-[#d93a3a] text-white shadow-[0_10px_22px_rgba(13,36,84,0.2)]' : 'border-2 border-[#1b47a0] text-black')}
          >
            {t('dashboard.github.edit')}
          </button>
        )}
      </form>
    </section>
  );
}
