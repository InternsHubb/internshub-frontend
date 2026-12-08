import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import phoneIcon from '@/assets/auth/phone-blue.svg';
import {
  AuthDivider,
  FIELD_INPUT,
  FIELD_LABEL,
  FieldError,
  FieldFocusAccent,
  FormAlert,
  GoogleButton,
  PasswordToggle,
  SOCIAL_BUTTON,
  SubmitButton,
  TEXT_LINK,
  fieldShellClass,
} from '@/features/authentication/components/AuthFormParts';
import LoginLayout from '@/features/authentication/components/LoginLayout';
import ResendConfirmation from '@/features/authentication/components/ResendConfirmation';
import { ROUTES } from '@/app/routes';
import { useAuth, postSignInPath, redirectFromState } from '@/shared/auth';
import { useGoogleSignIn } from '@/features/authentication/hooks/useSocialSignIn';
import { useAuthPageTransition } from '@/features/authentication/hooks/useAuthPageTransition';
import { isEmailNotConfirmedError, login, loginErrorKey } from '@/features/authentication/services/authService';
import { revealDelay } from '@/shared/utils/motion';
import type { AuthTransitionDirection } from '@/shared/layouts/AuthLayout';

// Messages are translation keys, resolved at render time so they follow the active language.
const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'auth.common.errors.emailRequired')
    .email('auth.common.errors.emailInvalid'),
  password: z.string().min(1, 'auth.common.errors.passwordRequired'),
});
type LoginForm = z.infer<typeof loginSchema>;

// Shown when the Microsoft callback page sends the user back here with a failure, or when
// transitioning smoothly from the Register page.
export type LoginLocationState = {
  from?: string;
  errorKey?: string;
  authTransition?: AuthTransitionDirection;
};

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { status, user, reloadUser } = useAuth();
  const { exitDirection, handleSwitch, preloadSibling } = useAuthPageTransition('register');
  const locationState = location.state as LoginLocationState | null;

  useEffect(() => {
    if (status === 'authenticated' && user) {
      navigate(postSignInPath(user, redirectFromState(location.state)), { replace: true });
    }
  }, [status, user, navigate, location.state]);

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [formErrorKey, setFormErrorKey] = useState<string | null>(() => locationState?.errorKey ?? null);
  const [unconfirmedEmail, setUnconfirmedEmail] = useState<string | null>(null);
  const [alertVersion, setAlertVersion] = useState(0);
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    if (!isShaking) return undefined;
    const timer = window.setTimeout(() => setIsShaking(false), 360);
    return () => window.clearTimeout(timer);
  }, [isShaking]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema), mode: 'onSubmit', reValidateMode: 'onChange' });

  const finishSignIn = async () => {
    const loggedUser = await reloadUser();
    navigate(postSignInPath(loggedUser, redirectFromState(location.state)), { replace: true });
  };

  const google = useGoogleSignIn({ onError: setFormErrorKey, onSignedIn: finishSignIn });

  const onSubmit = async (values: LoginForm) => {
    setFormErrorKey(null);
    setUnconfirmedEmail(null);
    try {
      await login({ email: values.email, password: values.password });
    } catch (error) {
      setFormErrorKey(loginErrorKey(error));
      setAlertVersion((v) => v + 1);
      if (isEmailNotConfirmedError(error)) setUnconfirmedEmail(values.email);
      return;
    }
    await finishSignIn();
  };

  const onInvalid = () => {
    setIsShaking(false);
    window.requestAnimationFrame(() => setIsShaking(true));
  };

  const handleGoogle = () => {
    setFormErrorKey(null);
    void google.signIn();
  };

  const isBusy = isSubmitting || google.isBusy;
  const emailError = errors.email?.message;
  const passwordError = errors.password?.message;

  return (
    <LoginLayout enterDirection={locationState?.authTransition} exitDirection={exitDirection}>
      {formErrorKey ? (
        <FormAlert key={`${formErrorKey}-${alertVersion}`} title={t('auth.login.errorTitle')} message={t(formErrorKey)} />
      ) : null}
      {unconfirmedEmail ? (
        <div className="auth-alert-enter mb-4">
          <ResendConfirmation key={unconfirmedEmail} email={unconfirmedEmail} />
        </div>
      ) : null}

      <form className="flex flex-col" onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
        <div className="auth-stagger group" style={revealDelay(190)}>
          <label htmlFor="login-email" className={FIELD_LABEL}>
            {t('auth.common.emailLabel')}
          </label>
          <div
            className={`${fieldShellClass(Boolean(emailError), 'h-[54px]')} ${emailError && isShaking ? 'auth-field-shake' : ''}`}
          >
            <input
              id="login-email"
              type="email"
              dir="ltr"
              autoComplete="username"
              placeholder={t('auth.common.emailPlaceholder')}
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? 'login-email-error' : undefined}
              className={`${FIELD_INPUT} rtl:text-right`}
              {...register('email')}
            />
            <FieldFocusAccent hasError={Boolean(emailError)} />
          </div>
          <FieldError id="login-email-error" message={emailError ? t(emailError) : undefined} />
        </div>

        <div className="auth-stagger group mt-[15px]" style={revealDelay(245)}>
          <div className="mb-2 flex items-center justify-between gap-3">
            <label
              htmlFor="login-password"
              className="text-xs font-medium text-[#111b33] transition-colors duration-200 group-focus-within:text-[#1b47a0]"
            >
              {t('auth.common.passwordLabel')}
            </label>
            <Link to={ROUTES.forgotPassword} className={`${TEXT_LINK} text-[11px]`}>
              {t('auth.login.forgotPassword')}
            </Link>
          </div>
          <div
            className={`${fieldShellClass(Boolean(passwordError), 'h-[54px]')} ${passwordError && isShaking ? 'auth-field-shake' : ''}`}
          >
            <input
              id="login-password"
              type={isPasswordVisible ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder={t('auth.login.passwordPlaceholder')}
              aria-invalid={Boolean(passwordError)}
              aria-describedby={passwordError ? 'login-password-error' : undefined}
              className={FIELD_INPUT}
              {...register('password')}
            />
            <PasswordToggle
              isVisible={isPasswordVisible}
              onToggle={() => setIsPasswordVisible((visible) => !visible)}
              showLabel={t('auth.common.showPassword')}
              hideLabel={t('auth.common.hidePassword')}
            />
            <FieldFocusAccent hasError={Boolean(passwordError)} />
          </div>
          <FieldError id="login-password-error" message={passwordError ? t(passwordError) : undefined} />
        </div>

        <div className="auth-stagger mt-5" style={revealDelay(300)}>
          <SubmitButton
            isSubmitting={isSubmitting}
            label={t('auth.login.submit')}
            submittingLabel={t('auth.login.submitting')}
          />
        </div>
      </form>

      <div className="auth-stagger" style={revealDelay(345)}>
        <AuthDivider label={t('auth.login.divider')} className="pt-[23px]" />
      </div>

      <div className="auth-stagger grid grid-cols-1 gap-2.5 pt-[17px] sm:grid-cols-2" style={revealDelay(385)}>
        <GoogleButton
          label={t('auth.login.google')}
          isBusy={google.isBusy}
          disabled={isBusy}
          onClick={handleGoogle}
        />
        <Link to={ROUTES.phoneOtp} className={SOCIAL_BUTTON}>
          <img alt="" src={phoneIcon} className="size-4" />
          {t('auth.login.phoneOtp')}
        </Link>
      </div>

      {/* Figma "Login · Default" (175:50422): dashed unavailable Microsoft row */}
      <div className="auth-stagger mt-2.5" style={revealDelay(415)}>
        <button
          type="button"
          disabled
          className="flex min-h-[50px] w-full cursor-not-allowed items-center gap-[11px] rounded-[13px] border border-dashed border-[#c4d1ea] bg-[#f3f6fc] px-[15px] text-start"
        >
          <span className="grid size-[28px] shrink-0 place-items-center rounded-[7px] bg-[#e3e9f4] text-[10px] font-semibold text-[#7c8aa3]">
            MS
          </span>
          <span className="text-[11px] font-medium text-[#7c8aa3]">{t('auth.login.microsoft')}</span>
          <span className="ms-auto rounded-[6px] bg-[#e3e9f4] px-2 py-1 text-[10px] font-medium text-[#7c8aa3]">
            {t('auth.login.notAvailableYet')}
          </span>
        </button>
      </div>

      <p className="auth-stagger pt-[22px] text-center text-[11px] text-[#46536b]" style={revealDelay(445)}>
        {t('auth.login.newHere')}{' '}
        <Link
          to={ROUTES.register}
          onMouseEnter={preloadSibling}
          onFocus={preloadSibling}
          onClick={(event) => handleSwitch(event, ROUTES.register, 'to-register')}
          className={TEXT_LINK}
        >
          {t('auth.login.createAccount')}
        </Link>
      </p>
    </LoginLayout>
  );
}
