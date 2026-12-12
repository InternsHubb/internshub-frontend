import { useCallback, useEffect, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { useForm, type UseFormRegisterReturn } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import chevronDown from '@/assets/auth/chevron-down-navy.svg';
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
import PasswordStrengthMeter from '@/features/authentication/components/PasswordStrengthMeter';
import RegisterCheckEmail, { type RegisterCheckEmailReason } from '@/features/authentication/components/RegisterCheckEmail';
import RegisterLayout from '@/features/authentication/components/RegisterLayout';
import { EMPLOYER_ROUTES, ROUTES } from '@/app/routes';
import { useAuth, postSignInPath } from '@/shared/auth';
import { isDevAuthBypassEnabled } from '@/shared/routing';
import { useGoogleSignIn } from '@/features/authentication/hooks/useSocialSignIn';
import { useAuthPageTransition } from '@/features/authentication/hooks/useAuthPageTransition';
import { isEmailNotConfirmedError, login, register as registerAccount, registerErrorResult } from '@/features/authentication/services/authService';
import LegalModal, { type LegalDocKind } from '@/features/authentication/components/LegalModal';
import { revealDelay } from '@/shared/utils/motion';
import type { AuthTransitionDirection } from '@/shared/layouts/AuthLayout';

const NATIONAL_ID_LENGTH = 14;
const PASSWORD_MIN_LENGTH = 8;
const PHONE_PATTERN = /^\d{10,11}$/;

// Mirrors the backend's ASP.NET Identity password policy (RequiredLength 8, upper, lower, digit,
// non-alphanumeric), so most weak passwords are caught before the request.
const passwordSchema = z
  .string()
  .min(1, 'auth.common.errors.passwordRequired')
  .min(PASSWORD_MIN_LENGTH, 'auth.register.errors.passwordWeak')
  .regex(/[A-Z]/, 'auth.register.errors.passwordWeak')
  .regex(/[a-z]/, 'auth.register.errors.passwordWeak')
  .regex(/\d/, 'auth.register.errors.passwordWeak')
  .regex(/[^A-Za-z0-9]/, 'auth.register.errors.passwordWeak');

// Messages are translation keys, resolved at render time so they follow the active language.
const registerSchema = z
  .object({
    fullName: z.string().trim().min(1, 'auth.register.errors.fullNameRequired'),
    email: z
      .string()
      .trim()
      .min(1, 'auth.common.errors.emailRequired')
      .email('auth.common.errors.emailInvalid'),
    phone: z
      .string()
      .trim()
      .min(1, 'auth.register.errors.phoneRequired')
      .refine((value) => PHONE_PATTERN.test(value.replace(/\s+/g, '')), 'auth.register.errors.phoneInvalid'),
    nationalId: z
      .string()
      .trim()
      .min(1, 'auth.register.errors.nationalIdRequired')
      .regex(/^\d+$/, 'auth.register.errors.nationalIdDigits')
      .length(NATIONAL_ID_LENGTH, 'auth.register.errors.nationalIdLength'),
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'auth.register.errors.confirmRequired'),
    agreeTerms: z.boolean().refine((value) => value, 'auth.register.errors.termsRequired'),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ['confirmPassword'],
    message: 'auth.register.errors.passwordMismatch',
    // Compare as soon as both passwords are typed, even if other fields are still invalid.
    when: (payload) => {
      const value = payload.value as { password?: unknown; confirmPassword?: unknown };
      return typeof value.password === 'string' && typeof value.confirmPassword === 'string' && value.confirmPassword.length > 0;
    },
  });
type RegisterForm = z.infer<typeof registerSchema>;

type RegisterLocationState = {
  authTransition?: AuthTransitionDirection;
};

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  isShaking?: boolean;
  className?: string;
  children: ReactNode;
};

function Field({ id, label, error, isShaking = false, className = '', children }: FieldProps) {
  const hasError = Boolean(error);
  return (
    <div className={`group ${className}`}>
      <label htmlFor={id} className={FIELD_LABEL}>
        {label}
      </label>
      <div className={`${fieldShellClass(hasError)} ${hasError && isShaking ? 'auth-field-shake' : ''}`}>
        {children}
        <FieldFocusAccent hasError={hasError} />
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  hasError: boolean;
  registration: UseFormRegisterReturn;
};

function TextInput({ id, hasError, registration, className = '', ...rest }: TextInputProps) {
  return (
    <input
      id={id}
      aria-invalid={hasError}
      aria-describedby={hasError ? `${id}-error` : undefined}
      className={`${FIELD_INPUT} ${className}`}
      {...rest}
      {...registration}
    />
  );
}

type CompletedRegistration = {
  email: string;
  reason: RegisterCheckEmailReason;
};

export default function RegisterScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, reloadUser } = useAuth();
  const { exitDirection, handleSwitch, preloadSibling } = useAuthPageTransition('login');
  const locationState = location.state as RegisterLocationState | null;

  useEffect(() => {
    if (user) {
      navigate(postSignInPath(user), { replace: true });
    }
  }, [user, navigate]);

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const [formErrorKey, setFormErrorKey] = useState<string | null>(null);
  const [alertVersion, setAlertVersion] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [openDoc, setOpenDoc] = useState<LegalDocKind | null>(null);
  const [completed, setCompleted] = useState<CompletedRegistration | null>(null);
  const closeDoc = useCallback(() => setOpenDoc(null), []);

  useEffect(() => {
    if (!isShaking) return undefined;
    const timer = window.setTimeout(() => setIsShaking(false), 360);
    return () => window.clearTimeout(timer);
  }, [isShaking]);

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: { agreeTerms: false, password: '' },
  });

  const watchedPassword = watch('password') ?? '';
  const watchedAgreeTerms = watch('agreeTerms');

  // Same Google flow as Login: the backend signs in an existing account or creates a new one.
  const google = useGoogleSignIn({
    onError: (key) => {
      setFormErrorKey(key);
      setAlertVersion((v) => v + 1);
    },
    onSignedIn: async () => {
      const signedUser = await reloadUser();
      navigate(postSignInPath(signedUser), { replace: true });
    },
  });

  const handleGoogle = () => {
    setFormErrorKey(null);
    void google.signIn();
  };

  // The register endpoint accepts only { email, password }. Full name, phone and national ID are
  // validated to match the design but are not sent: the API has no field for them at sign-up.
  const onSubmit = async (values: RegisterForm) => {
    setFormErrorKey(null);
    const credentials = { email: values.email, password: values.password };

    try {
      await registerAccount(credentials);
    } catch (error) {
      const result = registerErrorResult(error);
      if (result.formKey) {
        setFormErrorKey(result.formKey);
        setAlertVersion((v) => v + 1);
      }
      for (const [field, key] of Object.entries(result.fieldKeys)) {
        setError(field as 'email' | 'password', { message: key });
      }
      return;
    }

    // Registration does not sign the user in, so try a normal login with the same credentials.
    try {
      await login(credentials);
    } catch (error) {
      setCompleted({ email: values.email, reason: isEmailNotConfirmedError(error) ? 'confirm' : 'signInFailed' });
      return;
    }

    const loggedUser = await reloadUser();
    navigate(postSignInPath(loggedUser), { replace: true });
  };

  const onInvalid = () => {
    setIsShaking(false);
    window.requestAnimationFrame(() => setIsShaking(true));
  };

  if (completed) {
    return (
      <RegisterLayout enterDirection={locationState?.authTransition} exitDirection={exitDirection}>
        <RegisterCheckEmail email={completed.email} reason={completed.reason} />
      </RegisterLayout>
    );
  }

  const termsError = errors.agreeTerms?.message;
  const errorText = (key?: string) => (key ? t(key) : undefined);

  return (
    <RegisterLayout enterDirection={locationState?.authTransition} exitDirection={exitDirection}>
      {formErrorKey ? (
        <FormAlert key={`${formErrorKey}-${alertVersion}`} title={t('auth.register.errorTitle')} message={t(formErrorKey)} />
      ) : null}

      <form className="flex flex-col gap-3.5" onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
        <div className="auth-stagger grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-3" style={revealDelay(175)}>
          <Field
            id="register-full-name"
            label={t('auth.register.fullNameLabel')}
            error={errorText(errors.fullName?.message)}
            isShaking={isShaking}
          >
            <TextInput
              id="register-full-name"
              type="text"
              autoComplete="name"
              placeholder={t('auth.register.fullNamePlaceholder')}
              hasError={Boolean(errors.fullName)}
              registration={register('fullName')}
            />
          </Field>
          <Field
            id="register-email"
            label={t('auth.register.emailLabel')}
            error={errorText(errors.email?.message)}
            isShaking={isShaking}
          >
            <TextInput
              id="register-email"
              type="email"
              dir="ltr"
              autoComplete="email"
              placeholder={t('auth.register.emailPlaceholder')}
              hasError={Boolean(errors.email)}
              registration={register('email')}
              className="rtl:text-right"
            />
          </Field>
        </div>

        <div className="auth-stagger" style={revealDelay(220)}>
          <Field
            id="register-phone"
            label={t('auth.register.phoneLabel')}
            error={errorText(errors.phone?.message)}
            isShaking={isShaking}
          >
            {/* Egypt is the only supported country in the design; the code is shown, not selectable. */}
            <span className="flex h-full shrink-0 items-center gap-2 ps-4 pe-3 text-[11px] font-medium whitespace-nowrap text-[#111b33]">
              {t('auth.register.phoneCountry')}
              <img alt="" src={chevronDown} className="h-1.5 w-2.5" />
            </span>
            <span aria-hidden="true" className="h-[26px] w-px shrink-0 bg-[#e3e9f4]" />
            <TextInput
              id="register-phone"
              type="tel"
              dir="ltr"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder={t('auth.register.phonePlaceholder')}
              hasError={Boolean(errors.phone)}
              registration={register('phone')}
              className="px-3.5 rtl:text-right"
            />
          </Field>
        </div>

        <div className="auth-stagger" style={revealDelay(265)}>
          <Field
            id="register-national-id"
            label={t('auth.register.nationalIdLabel')}
            error={errorText(errors.nationalId?.message)}
            isShaking={isShaking}
          >
            <TextInput
              id="register-national-id"
              type="text"
              dir="ltr"
              inputMode="numeric"
              autoComplete="off"
              maxLength={NATIONAL_ID_LENGTH}
              placeholder={t('auth.register.nationalIdPlaceholder')}
              hasError={Boolean(errors.nationalId)}
              registration={register('nationalId')}
              className="rtl:text-right"
            />
          </Field>
        </div>

        <div className="auth-stagger flex flex-col gap-2" style={revealDelay(310)}>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-3">
            <Field
              id="register-password"
              label={t('auth.common.passwordLabel')}
              error={errorText(errors.password?.message)}
              isShaking={isShaking}
            >
              <TextInput
                id="register-password"
                type={isPasswordVisible ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder={t('auth.register.passwordPlaceholder')}
                hasError={Boolean(errors.password)}
                registration={register('password')}
              />
              <PasswordToggle
                isVisible={isPasswordVisible}
                onToggle={() => setIsPasswordVisible((visible) => !visible)}
                showLabel={t('auth.common.showPassword')}
                hideLabel={t('auth.common.hidePassword')}
              />
            </Field>
            <Field
              id="register-confirm-password"
              label={t('auth.register.confirmPasswordLabel')}
              error={errorText(errors.confirmPassword?.message)}
              isShaking={isShaking}
            >
              <TextInput
                id="register-confirm-password"
                type={isConfirmVisible ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder={t('auth.register.confirmPasswordPlaceholder')}
                hasError={Boolean(errors.confirmPassword)}
                registration={register('confirmPassword')}
              />
              <PasswordToggle
                isVisible={isConfirmVisible}
                onToggle={() => setIsConfirmVisible((visible) => !visible)}
                showLabel={t('auth.register.showConfirmPassword')}
                hideLabel={t('auth.register.hideConfirmPassword')}
              />
            </Field>
          </div>

          {/* Animated live password strength meter */}
          <PasswordStrengthMeter password={watchedPassword} />
        </div>

        {/* Figma "All Required Errors": animated terms checkbox & collapsible message */}
        <div className="auth-stagger" style={revealDelay(355)}>
          <div
            className={`rounded-xl border px-[13px] py-3 transition-[border-color,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              termsError
                ? `border-[#e2aaa5] bg-[#fff8f7] ${isShaking ? 'auth-field-shake' : ''}`
                : watchedAgreeTerms
                  ? 'border-[#93b4eb] bg-[#edf4fd]/75 shadow-[0_4px_14px_-8px_rgba(27,71,160,0.22)]'
                  : 'border-[#e3e9f4] bg-[#f3f6fc] hover:border-[#c8d6ee]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="register-terms"
                className="relative inline-flex size-[18px] shrink-0 cursor-pointer items-center justify-center"
              >
                <input
                  id="register-terms"
                  type="checkbox"
                  aria-invalid={Boolean(termsError)}
                  aria-describedby={termsError ? 'register-terms-error' : undefined}
                  className="peer sr-only"
                  {...register('agreeTerms')}
                />
                <span
                  aria-hidden="true"
                  className={`grid size-[18px] place-items-center rounded-[5px] border transition-[background-color,border-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] peer-focus-visible:ring-2 peer-focus-visible:ring-[#2e6bf0] peer-focus-visible:ring-offset-2 active:scale-90 ${
                    watchedAgreeTerms
                      ? 'border-[#1b47a0] bg-[#1b47a0] text-white shadow-[0_2px_6px_rgba(27,71,160,0.28)]'
                      : termsError
                        ? 'border-[#d92d20] bg-white'
                        : 'border-[#9fb2d4] bg-white hover:border-[#1b47a0]'
                  }`}
                >
                  {watchedAgreeTerms ? (
                    <svg viewBox="0 0 14 14" fill="none" className="size-3">
                      <path
                        d="M2.5 7.2L5.5 10.2L11.5 3.8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="auth-check-draw"
                      />
                    </svg>
                  ) : null}
                </span>
              </label>
              <p className="text-[11px] leading-[15.5px] text-[#46536b]">
                <label htmlFor="register-terms" className="cursor-pointer select-none">
                  {t('auth.register.agreePrefix')}
                </label>
                <button type="button" onClick={() => setOpenDoc('terms')} className={`${TEXT_LINK} cursor-pointer`}>
                  {t('auth.register.terms')}
                </button>
                {t('auth.register.agreeJoin')}
                <button type="button" onClick={() => setOpenDoc('privacy')} className={`${TEXT_LINK} cursor-pointer`}>
                  {t('auth.register.privacy')}
                </button>
                {t('auth.register.agreeSuffix')}
              </p>
            </div>
            <div
              className={`auth-collapse ${termsError ? 'mt-2' : 'mt-0'}`}
              data-open={termsError ? 'true' : 'false'}
            >
              <div>
                {termsError ? (
                  <p id="register-terms-error" role="alert" className="text-xs leading-[1.4] text-[#b42318]">
                    {t(termsError)}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="auth-stagger" style={revealDelay(395)}>
          <SubmitButton
            isSubmitting={isSubmitting}
            label={t('auth.register.submit')}
            submittingLabel={t('auth.register.submitting')}
          />
        </div>
      </form>

      {/* Figma "Register · Default": alternative sign-up below the form, Google and phone side by side. */}
      <div className="auth-stagger" style={revealDelay(425)}>
        <AuthDivider label={t('auth.register.divider')} className="mt-3.5" />
      </div>
      <div className="auth-stagger mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2" style={revealDelay(455)}>
        <GoogleButton
          label={t('auth.register.google')}
          isBusy={google.isBusy}
          disabled={isSubmitting || google.isBusy}
          onClick={handleGoogle}
        />
        <Link to={`${ROUTES.phoneOtp}?mode=signup`} className={SOCIAL_BUTTON}>
          <img alt="" src={phoneIcon} className="size-4" />
          {t('auth.register.phoneOtp')}
        </Link>
      </div>

      {isDevAuthBypassEnabled() ? (
        <nav
          aria-label="Local recruitment previews"
          className="auth-stagger mt-4 rounded-xl border border-[#c8d6ee] bg-[#f3f6fc] p-3.5"
          style={revealDelay(470)}
        >
          <p className="text-center text-[11px] font-semibold text-[#46536b]">Preview recruitment without an account</p>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Link
              to={ROUTES.recruitment}
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#10275D] px-3 text-xs font-semibold text-white transition hover:bg-[#1B47A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8] focus-visible:ring-offset-2"
            >
              Student flow
            </Link>
            <Link
              to={EMPLOYER_ROUTES.pipeline}
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[#c8d6ee] bg-white px-3 text-xs font-semibold text-[#10275D] transition hover:bg-[#eaf0fb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3973C8] focus-visible:ring-offset-2"
            >
              Employer flow
            </Link>
          </div>
        </nav>
      ) : null}

      <p className="auth-stagger mt-[15px] text-center text-[11px] text-[#46536b]" style={revealDelay(485)}>
        {t('auth.register.haveAccount')}{' '}
        <Link
          to={ROUTES.login}
          onMouseEnter={preloadSibling}
          onFocus={preloadSibling}
          onClick={(event) => handleSwitch(event, ROUTES.login, 'to-login')}
          className={TEXT_LINK}
        >
          {t('auth.register.login')}
        </Link>
      </p>

      <LegalModal
        isOpen={openDoc !== null}
        activeDoc={openDoc ?? 'terms'}
        onSelectDoc={setOpenDoc}
        onClose={closeDoc}
      />
    </RegisterLayout>
  );
}
