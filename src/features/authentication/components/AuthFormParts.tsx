import arrowRightWhite from '@/assets/auth/arrow-right-white.svg';
import googleIcon from '@/assets/auth/google.svg';

// Field shell shared by the Login and Register forms (Figma: #f3f6fc fill, #e3e9f4 border, 12px radius).
const FIELD_SHELL =
  'auth-field-shell relative flex h-[50px] w-full items-center overflow-hidden rounded-xl border transition-[border-color,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#c8d6ee] focus-within:border-[#2e6bf0] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#2e6bf0]/12';
export const FIELD_INPUT =
  'h-full w-full min-w-0 bg-transparent px-4 text-[13px] text-[#111b33] outline-none placeholder:text-[#46536b]/50 transition-colors duration-150';
export const FIELD_LABEL =
  'mb-2 block text-xs font-medium tracking-[-0.01em] text-[#46536b] transition-colors duration-200 group-focus-within:text-[#1b47a0]';
export const TEXT_LINK =
  'rounded-sm text-[#1b47a0] underline underline-offset-2 transition-colors duration-200 hover:text-[#143578] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e6bf0]';

// Outlined alternative sign-in button (Figma: #b9cdee border, 13px radius, 48px tall).
export const SOCIAL_BUTTON =
  'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[13px] border border-[#b9cdee] bg-white px-3.5 text-[11px] font-semibold tracking-[0.01em] text-[#12357c] transition-[transform,background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] hover:border-[#8fb0e8] hover:bg-[#f3f6fc] hover:shadow-[0_6px_16px_-6px_rgba(27,71,160,0.18)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e6bf0] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none';

export function fieldShellClass(hasError: boolean, extra = ''): string {
  const state = hasError
    ? 'border-[#e2aaa5] bg-[#fff8f7] hover:border-[#d98c86] focus-within:border-[#d92d20] focus-within:ring-[#d92d20]/12'
    : 'border-[#e3e9f4] bg-[#f3f6fc]';
  return `${FIELD_SHELL} ${state} ${extra}`;
}

/** Subtle bottom highlight bar inside focused input shells. */
export function FieldFocusAccent({ hasError = false }: { hasError?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`auth-field-bar pointer-events-none absolute inset-x-3 bottom-0 h-[2px] rounded-full ${
        hasError
          ? 'bg-gradient-to-r from-[#d92d20] via-[#ef4444] to-[#d92d20]'
          : 'bg-gradient-to-r from-[#1b47a0] via-[#2e6bf0] to-[#22d3e6]'
      }`}
    />
  );
}

type FieldErrorProps = {
  id: string;
  message?: string;
};

/** Smooth layout-safe collapsible validation error message. */
export function FieldError({ id, message }: FieldErrorProps) {
  const isOpen = Boolean(message);
  return (
    <div className={`auth-collapse ${isOpen ? 'mt-2' : 'mt-0'}`} data-open={isOpen ? 'true' : 'false'}>
      <div>
        {message ? (
          <p id={id} role="alert" className="text-xs leading-[1.4] text-[#b42318]">
            {message}
          </p>
        ) : null}
      </div>
    </div>
  );
}

type EyeIconProps = {
  isVisible: boolean;
};

// Figma eye icon; the slashed variant marks a password that is currently shown.
function EyeIcon({ isVisible }: EyeIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-5 transition-transform duration-200">
      <path
        d="M2.083 10S5 5 10 5s7.917 5 7.917 5S15 15 10 15s-7.917-5-7.917-5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.083 10a2.083 2.083 0 1 1-4.166 0 2.083 2.083 0 0 1 4.166 0Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 3l14 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className={`origin-center transition-opacity duration-150 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      />
    </svg>
  );
}

type PasswordToggleProps = {
  isVisible: boolean;
  onToggle: () => void;
  showLabel: string;
  hideLabel: string;
};

export function PasswordToggle({ isVisible, onToggle, showLabel, hideLabel }: PasswordToggleProps) {
  return (
    <button
      type="button"
      aria-label={isVisible ? hideLabel : showLabel}
      aria-pressed={isVisible}
      onClick={onToggle}
      className="inline-flex h-full min-w-11 shrink-0 cursor-pointer items-center justify-center text-[#46536b] transition-[color,transform] duration-150 hover:text-[#111b33] active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#2e6bf0]"
    >
      <EyeIcon isVisible={isVisible} />
    </button>
  );
}

type FormAlertProps = {
  title: string;
  message: string;
};

// Figma "Login · Wrong Credentials" banner with smooth entrance.
export function FormAlert({ title, message }: FormAlertProps) {
  return (
    <div
      role="alert"
      className="auth-alert-enter mb-5 flex items-start gap-3 rounded-xl border border-[#f6d2cd] bg-[#fef3f2] px-4 py-3.5 text-[#b42318]"
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="mt-0.5 size-5 shrink-0">
        <circle cx="10" cy="10" r="8.25" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 6v4.5M10 13.5h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <div>
        <p className="text-[13px] font-semibold leading-5">{title}</p>
        <p className="text-xs leading-5">{message}</p>
      </div>
    </div>
  );
}

type AuthDividerProps = {
  label: string;
  className?: string;
};

// Figma "OR CONTINUE WITH" / "OR SIGN UP WITH" rule between the form and the other sign-in options.
export function AuthDivider({ label, className = '' }: AuthDividerProps) {
  return (
    <div className={`flex items-center ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-[#e3e9f4]" />
      <span className="px-3 text-[10px] tracking-[0.12em] text-[#7c8aa3]">{label}</span>
      <span className="h-px flex-1 bg-[#e3e9f4]" />
    </div>
  );
}

type GoogleButtonProps = {
  label: string;
  isBusy: boolean;
  disabled: boolean;
  onClick: () => void;
  className?: string;
};

export function GoogleButton({ label, isBusy, disabled, onClick, className = '' }: GoogleButtonProps) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={`${SOCIAL_BUTTON} cursor-pointer ${className}`}>
      {isBusy ? (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-[#12357c] border-t-transparent"
        />
      ) : (
        <img alt="" src={googleIcon} className="size-4" />
      )}
      {label}
    </button>
  );
}

type SubmitButtonProps = {
  isSubmitting: boolean;
  label: string;
  submittingLabel: string;
};

export function SubmitButton({ isSubmitting, label, submittingLabel }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      aria-busy={isSubmitting}
      className="auth-btn-sheen group relative inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-[9px] overflow-hidden rounded-[13px] bg-[linear-gradient(173deg,#1b47a0_0%,#143578_100%)] px-6 text-[13px] font-semibold tracking-[-0.01em] text-white shadow-[0_10px_20px_rgba(27,71,160,0.22)] transition-[transform,filter,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1.5px] hover:brightness-110 hover:shadow-[0_14px_26px_-4px_rgba(27,71,160,0.34)] active:translate-y-0 active:scale-[0.992] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e6bf0] disabled:cursor-not-allowed disabled:opacity-80 disabled:hover:translate-y-0"
    >
      {isSubmitting ? <span aria-hidden="true" className="auth-btn-loading-shimmer" /> : null}
      {isSubmitting ? (
        <span aria-hidden="true" className="relative inline-flex size-4 items-center justify-center">
          <span className="absolute inset-0 rounded-full border-2 border-white/25" />
          <span className="size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
        </span>
      ) : null}
      <span className="relative">{isSubmitting ? submittingLabel : label}</span>
      {isSubmitting ? null : (
        <img
          alt=""
          src={arrowRightWhite}
          className="relative size-5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
        />
      )}
    </button>
  );
}
