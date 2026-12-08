import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { ROUTES } from '@/app/routes';
import ResendConfirmation from '@/features/authentication/components/ResendConfirmation';

// Why the new account could not be signed in straight away:
// - confirm: the backend answered "NotAllowed", i.e. the email must be confirmed first.
// - signInFailed: the account was created but the follow-up login failed for another reason.
export type RegisterCheckEmailReason = 'confirm' | 'signInFailed';

type RegisterCheckEmailProps = {
  email: string;
  reason: RegisterCheckEmailReason;
};

export default function RegisterCheckEmail({ email, reason }: RegisterCheckEmailProps) {
  const { t } = useTranslation();
  const isConfirm = reason === 'confirm';

  return (
    <section aria-live="polite" className="auth-success-enter flex flex-col gap-4">
      <div className="rounded-xl border border-[#cfe8da] bg-[#f3faf6] px-4 py-3.5">
        <p className="text-[13px] font-bold text-[#157544]">
          {t(isConfirm ? 'auth.register.successTitle' : 'auth.register.createdTitle')}
        </p>
        <p className="mt-1 text-xs leading-5 text-[#111b33]">
          {t(isConfirm ? 'auth.register.successBody' : 'auth.register.createdBody', { email })}
        </p>
      </div>

      <ResendConfirmation email={email} />

      <Link
        to={ROUTES.login}
        className="auth-btn-sheen inline-flex min-h-[50px] w-full items-center justify-center rounded-[13px] bg-[linear-gradient(173deg,#1b47a0_0%,#143578_100%)] px-6 text-[13px] font-semibold text-white shadow-[0_10px_20px_rgba(27,71,160,0.22)] transition-[transform,filter,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1.5px] hover:brightness-110 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e6bf0]"
      >
        {t('auth.register.goToLogin')}
      </Link>
    </section>
  );
}
