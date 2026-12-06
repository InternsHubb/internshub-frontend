import './PhoneOTP.css';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '@/app/routes';
import { useAuth, postSignInPath, redirectFromState } from '@/shared/auth';
import { LanguageSwitcher } from '@/shared/components/navigation/LanguageSwitcher';
import {
  phoneOtpError,
  sendPhoneSignInCode,
  signInWithPhoneCode,
  type PhoneOtpError,
} from '@/features/authentication/services/authService';
import PhoneInputStep, {
  type PhoneAuthMode,
  type PhoneInputCopy,
} from '@/features/authentication/components/PhoneInputStep';
import OtpVerificationStep, {
  type OtpStepCopy,
} from '@/features/authentication/components/OtpVerificationStep';
import lockWhiteIcon from '@/assets/auth/lock-white.svg';
import shieldCheckGreenIcon from '@/assets/auth/shield-check-green.svg';

const CODE_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60;
const SECOND_MS = 1000;
// E.164: "+", a country code that does not start with 0, then up to 15 digits in total.
const E164_PATTERN = /^\+[1-9]\d{7,14}$/;

const COPY = {
  en: {
    phoneScreenTitle: 'Secure phone access',
    phoneScreenCaption: 'One-time verification',
    tooltipSub: 'Five attempts before temporary lockout',
    headlineLead: 'One code.',
    headlineAccent: 'One secure step.',
    footerWords: ['Private', 'Verified', 'Secure'],
    helpCenter: 'Visit Help Center',
    resentNotice: 'A new code is on its way.',
    incompleteCode: `Enter all ${CODE_LENGTH} digits of the code we sent.`,
    errors: {
      phoneInvalid: 'Enter a valid mobile number for the selected country.',
      codeInvalid: 'That code is not valid or has expired. Check the SMS or request a new code.',
      tooMany: 'Too many attempts. Please wait a few minutes and try again.',
      network: "We couldn't reach InternsHub. Check your connection and try again.",
      server: 'Something went wrong on our side. Please try again shortly.',
      rejected: "We couldn't complete that request. Please try again.",
    } satisfies Record<PhoneOtpError, string>,
    modes: {
      login: {
        tooltipTitle: 'Protected sign-in',
        brandEyebrow: 'SECURE PHONE LOGIN',
        brandDescription: 'Use your phone number to return to your InternsHub journey safely.',
        helpPrompt: 'Need help signing in?',
        input: {
          stepPhone: 'Phone number',
          stepVerify: 'Verification',
          eyebrow: 'PHONE LOGIN',
          title: 'Log in with your phone',
          subtitle: 'Enter your phone number to receive a verification code.',
          phoneLabel: 'Phone number',
          countryAriaLabel: 'Country calling code',
          sendCode: 'Send verification code',
          sendingCode: 'Sending code…',
          backLabel: 'Back to login',
          privacyNote: 'We use your number only to text you this sign-in verification code.',
        } satisfies PhoneInputCopy,
      },
      signup: {
        tooltipTitle: 'Protected sign-up',
        brandEyebrow: 'SECURE PHONE SIGN-UP',
        brandDescription: 'Create your InternsHub account with your phone number.',
        helpPrompt: 'Need help signing up?',
        input: {
          stepPhone: 'Phone number',
          stepVerify: 'Verification',
          eyebrow: 'PHONE SIGN-UP',
          title: 'Sign up with your phone',
          subtitle: 'Enter your phone number to receive a verification code.',
          phoneLabel: 'Phone number',
          countryAriaLabel: 'Country calling code',
          sendCode: 'Send verification code',
          sendingCode: 'Sending code…',
          backLabel: 'Back to sign up',
          privacyNote: 'We use your number only to text you this sign-up verification code.',
        } satisfies PhoneInputCopy,
      },
    },
    otp: {
      stepPhone: 'Phone number',
      stepVerify: 'Verification',
      eyebrow: 'VERIFY PHONE',
      title: 'Enter verification code',
      sentToPrefix: 'We sent a verification code to',
      errorTitle: 'Verification failed',
      codeLabel: '6-digit verification code',
      digitAria: (index: number) => `Verification digit ${index}`,
      verify: 'Verify and continue',
      verifying: 'Verifying…',
      resendAvailableIn: (formatted: string) => `Resend available in ${formatted}`,
      didntReceive: "Didn't receive a code?",
      resendCode: 'Resend code',
      resending: 'Sending…',
      changePhone: 'Change phone number',
    } satisfies OtpStepCopy,
  },
  ar: {
    phoneScreenTitle: 'وصول آمن عبر الهاتف',
    phoneScreenCaption: 'تحقق لمرة واحدة',
    tooltipSub: 'خمس محاولات قبل القفل المؤقت',
    headlineLead: 'رمز واحد.',
    headlineAccent: 'خطوة آمنة واحدة.',
    footerWords: ['خاص', 'موثّق', 'آمن'],
    helpCenter: 'زيارة مركز المساعدة',
    resentNotice: 'تم إرسال رمز جديد إلى هاتفك.',
    incompleteCode: `أدخل جميع الأرقام الـ ${CODE_LENGTH} للرمز الذي أرسلناه.`,
    errors: {
      phoneInvalid: 'أدخل رقم هاتف محمول صحيحًا للدولة المختارة.',
      codeInvalid: 'هذا الرمز غير صالح أو منتهي الصلاحية. راجع الرسالة أو اطلب رمزًا جديدًا.',
      tooMany: 'محاولات كثيرة. انتظر بضع دقائق ثم حاول مرة أخرى.',
      network: 'تعذّر الوصول إلى InternsHub. تحقّق من اتصالك وحاول مرة أخرى.',
      server: 'حدث خطأ من جهتنا. حاول مرة أخرى بعد قليل.',
      rejected: 'لم نتمكن من إكمال هذا الطلب. حاول مرة أخرى.',
    } satisfies Record<PhoneOtpError, string>,
    modes: {
      login: {
        tooltipTitle: 'تسجيل دخول محمي',
        brandEyebrow: 'دخول آمن عبر الهاتف',
        brandDescription: 'استخدم رقم هاتفك للعودة إلى رحلتك على InternsHub بأمان.',
        helpPrompt: 'تحتاج مساعدة في تسجيل الدخول؟',
        input: {
          stepPhone: 'رقم الهاتف',
          stepVerify: 'التحقق',
          eyebrow: 'الدخول بالهاتف',
          title: 'سجّل الدخول بهاتفك',
          subtitle: 'أدخل رقم هاتفك لاستلام رمز التحقق.',
          phoneLabel: 'رقم الهاتف',
          countryAriaLabel: 'رمز الدولة',
          sendCode: 'إرسال رمز التحقق',
          sendingCode: 'جارٍ إرسال الرمز…',
          backLabel: 'العودة لتسجيل الدخول',
          privacyNote: 'نستخدم رقمك فقط لإرسال رمز التحقق الخاص بتسجيل الدخول.',
        } satisfies PhoneInputCopy,
      },
      signup: {
        tooltipTitle: 'تسجيل محمي',
        brandEyebrow: 'تسجيل آمن عبر الهاتف',
        brandDescription: 'أنشئ حسابك على InternsHub باستخدام رقم هاتفك.',
        helpPrompt: 'تحتاج مساعدة في إنشاء الحساب؟',
        input: {
          stepPhone: 'رقم الهاتف',
          stepVerify: 'التحقق',
          eyebrow: 'التسجيل بالهاتف',
          title: 'أنشئ حسابًا بهاتفك',
          subtitle: 'أدخل رقم هاتفك لاستلام رمز التحقق.',
          phoneLabel: 'رقم الهاتف',
          countryAriaLabel: 'رمز الدولة',
          sendCode: 'إرسال رمز التحقق',
          sendingCode: 'جارٍ إرسال الرمز…',
          backLabel: 'العودة لإنشاء الحساب',
          privacyNote: 'نستخدم رقمك فقط لإرسال رمز التحقق الخاص بإنشاء الحساب.',
        } satisfies PhoneInputCopy,
      },
    },
    otp: {
      stepPhone: 'رقم الهاتف',
      stepVerify: 'التحقق',
      eyebrow: 'تأكيد الهاتف',
      title: 'أدخل رمز التحقق',
      sentToPrefix: 'أرسلنا رمز تحقق إلى',
      errorTitle: 'فشل التحقق',
      codeLabel: 'رمز التحقق المكوّن من 6 أرقام',
      digitAria: (index: number) => `رقم التحقق ${index}`,
      verify: 'تحقق وتابع',
      verifying: 'جارٍ التحقق…',
      resendAvailableIn: (formatted: string) => `إعادة الإرسال متاحة خلال ${formatted}`,
      didntReceive: 'لم يصلك الرمز؟',
      resendCode: 'إعادة إرسال الرمز',
      resending: 'جارٍ الإرسال…',
      changePhone: 'تغيير رقم الهاتف',
    } satisfies OtpStepCopy,
  },
} as const;

// The backend only accepts international format (+201001234567). Local numbers are usually typed
// with the trunk prefix (01001234567), which is dropped after the country code.
function toInternationalNumber(countryCode: string, localNumber: string): string | null {
  const digits = localNumber.replace(/\D/g, '').replace(/^0+/, '');
  const value = `${countryCode}${digits}`;
  return E164_PATTERN.test(value) ? value : null;
}

const emptyCode = () => Array<string>(CODE_LENGTH).fill('');

export default function PhoneOTP() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { reloadUser } = useAuth();

  const lang: 'en' | 'ar' =
    i18n.resolvedLanguage?.startsWith('ar') || i18n.language?.startsWith('ar') ? 'ar' : 'en';
  const mode: PhoneAuthMode = searchParams.get('mode') === 'signup' ? 'signup' : 'login';
  const t = COPY[lang];
  const modeCopy = t.modes[mode];

  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+20');
  // The number the code was sent to, in the exact format the backend received it.
  const [sentTo, setSentTo] = useState('');
  const [error, setError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpValues, setOtpValues] = useState<string[]>(emptyCode);
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const [resendNotice, setResendNotice] = useState('');

  useEffect(() => {
    if (resendIn <= 0) return undefined;
    const timer = window.setTimeout(() => setResendIn((seconds) => seconds - 1), SECOND_MS);
    return () => window.clearTimeout(timer);
  }, [resendIn]);

  const requestCode = async (number: string): Promise<boolean> => {
    setIsSending(true);
    try {
      await sendPhoneSignInCode(number);
      setResendIn(RESEND_COOLDOWN_SECONDS);
      return true;
    } catch (err) {
      const message = t.errors[phoneOtpError(err)];
      if (step === 'phone') setError(message);
      else setOtpError(message);
      return false;
    } finally {
      setIsSending(false);
    }
  };

  const handlePhoneSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    const number = toInternationalNumber(countryCode, phoneNumber);
    if (!number) {
      setError(t.errors.phoneInvalid);
      return;
    }

    setError('');
    if (!(await requestCode(number))) return;
    setSentTo(number);
    setOtpValues(emptyCode());
    setOtpError('');
    setResendNotice('');
    setStep('otp');
  };

  const handleOtpChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;

    const nextOtp = [...otpValues];
    nextOtp[index] = value.slice(-1);
    setOtpValues(nextOtp);
    setOtpError('');

    if (value && index < CODE_LENGTH - 1) {
      document.getElementById(`otp-input-${index + 1}`)?.focus();
    }
  };

  // Pasting the code from the SMS fills every box at once.
  const handleOtpPaste = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, CODE_LENGTH);
    if (!digits) return;
    setOtpValues(emptyCode().map((_, index) => digits[index] ?? ''));
    setOtpError('');
    document.getElementById(`otp-input-${Math.min(digits.length, CODE_LENGTH - 1)}`)?.focus();
  };

  const handleVerify = async () => {
    if (isVerifying) return;
    if (otpValues.some((digit) => digit === '')) {
      setOtpError(t.incompleteCode);
      return;
    }

    setOtpError('');
    setIsVerifying(true);
    try {
      await signInWithPhoneCode(sentTo, otpValues.join(''));
    } catch (err) {
      setIsVerifying(false);
      setOtpError(t.errors[phoneOtpError(err)]);
      return;
    }
    const user = await reloadUser();
    navigate(postSignInPath(user, redirectFromState(location.state)), { replace: true });
  };

  const handleResend = async () => {
    if (isSending || resendIn > 0) return;
    setOtpError('');
    setResendNotice('');
    if (await requestCode(sentTo)) {
      setOtpValues(emptyCode());
      setResendNotice(t.resentNotice);
    }
  };

  const handleChangePhone = () => {
    setOtpValues(emptyCode());
    setError('');
    setOtpError('');
    setResendNotice('');
    setStep('phone');
  };

  return (
    <main className="phone-auth-page">
      <section className="phone-brand-panel">
        <div className="brand-circle" />

        <header className="brand-header">
          <div className="brand-identity">
            <Link to={ROUTES.home} aria-label="InternsHub Home" dir="ltr" className="brand-lockup">
              <div className="brand-logo">ih</div>
              <span className="brand-name">
                Interns<span>Hub</span>
              </span>
            </Link>
            <span className="brand-badge">EDTECH</span>
          </div>
        </header>

        <div className="brand-content">
          <div className="phone-illustration-area" dir="ltr">
            <div className="phone-illustration">
              <div className="phone-ring phone-ring-solid" />
              <div className="phone-ring phone-ring-dashed" />

              <div className="phone-mockup">
                <div className="phone-speaker" />

                <div className="phone-screen">
                  <div className="phone-lock">
                    <img src={lockWhiteIcon} alt="" aria-hidden="true" width={29} height={29} />
                  </div>

                  <p className="phone-screen-title">{t.phoneScreenTitle}</p>

                  <div className="phone-code-preview">
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                      <span key={item} />
                    ))}
                  </div>

                  <p className="phone-screen-caption">{t.phoneScreenCaption}</p>
                </div>
              </div>

              <div className="security-tooltip">
                <img src={shieldCheckGreenIcon} alt="" aria-hidden="true" width={20} height={20} />

                <div className="security-copy">
                  <p>{modeCopy.tooltipTitle}</p>
                  <span>{t.tooltipSub}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="brand-message">
            <p className="brand-eyebrow">{modeCopy.brandEyebrow}</p>
            <h1>
              {t.headlineLead}{' '}
              <span className="brand-headline-accent">{t.headlineAccent}</span>
            </h1>
            <p className="brand-description">{modeCopy.brandDescription}</p>
          </div>
        </div>

        <footer className="brand-footer">
          <span>{t.footerWords[0]}</span>
          <i />
          <span>{t.footerWords[1]}</span>
          <i />
          <span>{t.footerWords[2]}</span>
        </footer>
      </section>

      <section className="phone-form-panel">
        <div className="phone-panel-topbar">
          <Link to={ROUTES.home} aria-label="InternsHub Home" dir="ltr" className="phone-mobile-brand">
            <span className="phone-mobile-logo">ih</span>
            <span className="phone-mobile-name">
              Interns<span>Hub</span>
            </span>
          </Link>
          <div className="phone-lang-slot">
            <LanguageSwitcher variant="auth" />
          </div>
        </div>

        <div className="auth-content">
          {step === 'phone' && (
            <PhoneInputStep
              phoneNumber={phoneNumber}
              setPhoneNumber={setPhoneNumber}
              countryCode={countryCode}
              setCountryCode={setCountryCode}
              error={error}
              isSending={isSending}
              copy={modeCopy.input}
              onSubmit={handlePhoneSubmit}
              onBack={() => navigate(mode === 'signup' ? ROUTES.register : ROUTES.login)}
            />
          )}

          {step === 'otp' && (
            <OtpVerificationStep
              phoneNumber={sentTo}
              otpValues={otpValues}
              error={otpError}
              notice={resendNotice}
              isVerifying={isVerifying}
              isResending={isSending}
              resendIn={resendIn}
              copy={t.otp}
              onOtpChange={handleOtpChange}
              onOtpPaste={handleOtpPaste}
              onVerify={handleVerify}
              onResend={handleResend}
              onChangePhone={handleChangePhone}
            />
          )}
        </div>

        <footer className="form-footer">
          <span>{modeCopy.helpPrompt}</span>
          <a href="/help">{t.helpCenter}</a>
        </footer>
      </section>
    </main>
  );
}
