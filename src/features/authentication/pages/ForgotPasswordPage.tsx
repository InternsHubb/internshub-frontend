import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ROUTES } from "@/app/routes";
import { LanguageSwitcher } from "@/shared/components/navigation/LanguageSwitcher";
import { passwordResetError, requestPasswordReset } from "@/features/authentication/services/authService";
import { C, buttonBg, buttonShadow } from "@/features/authentication/components/forgot-password/tokens";
import ResetCodeStep from "@/features/authentication/components/forgot-password/ResetCodeStep";
import type { ResetCodeError } from "@/features/authentication/components/forgot-password/ResetCodeStep";
import NewPasswordStep from "@/features/authentication/components/forgot-password/NewPasswordStep";

// Layered gradients recreate the deep navy-to-royal-blue Figma background (node 175:50765).
const leftBg = [
  "radial-gradient(circle 938px at 86% 16%, rgba(34, 211, 230, 0.20) 0%, transparent 37%)",
  "radial-gradient(circle 905px at 8% 76%, rgba(46, 107, 240, 0.44) 0%, transparent 55%)",
  "linear-gradient(135.66deg, #0A1C46 6.17%, #143578 62.27%, #1B47A0 93.83%)",
].join(", ");

const rightBg = [
  "radial-gradient(circle 614px at 100% 0%, rgba(46, 107, 240, 0.10) 0%, transparent 58%)",
  "#FFFFFF",
].join(", ");

// ---------- [1] Validation Rules ----------
const forgotSchema = z.object({
  email: z.string().trim().min(1, "required").email("invalid"),
});
type ForgotForm = z.infer<typeof forgotSchema>;
// idle = Default / Email Required / Invalid Email (Determined from errors)
type Status = "idle" | "submitting" | "success" | "error";
// Which banner text to show when the request fails.
type SubmitError = "network" | "tooMany" | "server";

// ---------- [2] Texts (Arabic/English) ----------
const text = {
  en: {
    brand: "InternsHub",
    brandTag: "EDTECH",
    heroLabel: "SECURE ACCOUNT RECOVERY",
    heroTitleLead: "Get back to building",
    heroTitleAccent: "your future.",
    heroBody:
      "A simple, privacy-safe recovery flow designed to help you return to your InternsHub journey.",
    cardTitle: "Your account stays protected",
    cardBody: "Reset codes never reveal whether an account exists.",
    footerWords: ["Secure", "Private", "Simple"],

    label: "ACCOUNT RECOVERY",
    title: "Forgot your password?",
    subtitle:
      "Enter the email address associated with your account and we'll send a one-time reset code to your inbox.",
    emailLabel: "Email address",
    emailPlaceholder: "Enter your email",
    send: "Send reset code",
    sending: "Sending...",
    back: "Back to login",
    securityNote:
      "For your security, the response is the same whether or not the email is registered.",
    trouble: "Still having trouble?",
    help: "Visit Help Center",

    submitErrorTitle: "We couldn't submit your request",
    submitErrorBody:
      "Something went wrong. No email was sent. Please try again.",
    submitErrorNetwork:
      "We couldn't reach the server. Check your connection and try again.",
    submitErrorTooMany:
      "Too many requests. No email was sent. Please wait a few minutes and try again.",

    successLabel: "REQUEST SENT",
    successTitle: "Check your email",
    successBefore: "If an account matches ",
    successAfter:
      ", a one-time reset code will be sent to that inbox. For privacy, we don't confirm whether an address is registered.",
    tryAnother: "Try another email address",
    enterCode: "Enter reset code",

    errors: {
      required: "Email address is required.",
      invalid: "Enter a valid email address.",
    },
  },
  ar: {
    brand: "InternsHub",
    brandTag: "EDTECH",
    heroLabel: "استعادة آمنة للحساب",
    heroTitleLead: "ارجع وكمّل بناء",
    heroTitleAccent: "مستقبلك.",
    heroBody:
      "خطوات استعادة بسيطة تحافظ على خصوصيتك، لتعود إلى رحلتك على InternsHub.",
    cardTitle: "حسابك محمي",
    cardBody: "رموز إعادة التعيين لا تكشف أبدًا إن كان الحساب موجودًا.",
    footerWords: ["آمن", "خاص", "بسيط"],

    label: "استعادة الحساب",
    title: "نسيت كلمة المرور؟",
    subtitle:
      "اكتب البريد الإلكتروني المرتبط بحسابك وسنرسل رمز إعادة تعيين لمرة واحدة إلى بريدك.",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "أدخل بريدك الإلكتروني",
    send: "إرسال رمز الاستعادة",
    sending: "جارٍ الإرسال...",
    back: "العودة لتسجيل الدخول",
    securityNote: "لأمانك، الرد واحد سواء كان البريد مسجلًا أو لا.",
    trouble: "ما زلت تواجه مشكلة؟",
    help: "زيارة مركز المساعدة",

    submitErrorTitle: "لم نتمكن من إرسال طلبك",
    submitErrorBody: "حدث خطأ ما. لم يتم إرسال أي بريد. حاول مرة أخرى.",
    submitErrorNetwork:
      "تعذّر الوصول إلى الخادم. تحقّق من اتصالك وحاول مرة أخرى.",
    submitErrorTooMany:
      "طلبات كثيرة. لم يتم إرسال أي بريد. انتظر بضع دقائق ثم حاول مرة أخرى.",

    successLabel: "تم إرسال الطلب",
    successTitle: "تحقق من بريدك الإلكتروني",
    successBefore: "إذا كان هناك حساب مرتبط بـ ",
    successAfter:
      "، سيصل رمز إعادة تعيين لمرة واحدة إلى هذا البريد. حفاظًا على الخصوصية، لا نؤكد ما إذا كان البريد مسجلًا.",
    tryAnother: "جرّب بريدًا إلكترونيًا آخر",
    enterCode: "إدخال رمز الاستعادة",

    errors: {
      required: "البريد الإلكتروني مطلوب.",
      invalid: "أدخل بريدًا إلكترونيًا صحيحًا.",
    },
  },
};
type Text = typeof text.en;

// ---------- [3] Icons ----------
const ShieldIcon = ({
  size = 16,
  color = "currentColor",
}: {
  size?: number;
  color?: string;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    aria-hidden="true"
  >
    <path
      d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z"
      strokeLinejoin="round"
    />
    <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ArrowIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    className="rtl:rotate-180"
    aria-hidden="true"
  >
    <path
      d="M5 12h14M13 6l6 6-6 6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const BackArrowIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    className="rtl:rotate-180"
    aria-hidden="true"
  >
    <path
      d="M19 12H5M11 6l-6 6 6 6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const AlertIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    className="mt-[2px] shrink-0"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v6M12 16v1" strokeLinecap="round" />
  </svg>
);

// ---------- [4] Left (brand) panel ----------
function BrandPanel({ t }: { t: Text }) {
  return (
    <aside
      className="relative hidden flex-col justify-between overflow-hidden px-12 pb-8 pt-[34px] text-white lg:flex"
      style={{ background: leftBg }}
    >
      {/* decorative bottom-right concentric ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute start-[70%] top-[420px] size-[360px] rounded-full border border-white/10 shadow-[0_0_0_54px_rgba(255,255,255,0.02),0_0_0_108px_rgba(255,255,255,0.02)]"
      />

      {/* logo */}
      <div className="relative z-10 flex items-center gap-3.5">
        <Link
          to={ROUTES.home}
          aria-label="InternsHub Home"
          dir="ltr"
          className="group inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3E6]"
        >
          <span
            className="grid size-[38px] place-items-center rounded-[13px] rounded-bl-[4px] bg-white text-[14px] font-bold tracking-[-0.08em] shadow-[0_10px_12px_rgba(11,31,77,0.18)] transition-transform duration-200 group-hover:scale-[1.03]"
            style={{ color: C.brandDeep }}
          >
            ih
          </span>
          <span className="text-[20px] font-bold tracking-[-0.02em] text-white">
            Interns<span className="text-[#B9CDEE]">Hub</span>
          </span>
        </Link>
        <span className="rounded-full border border-white/15 bg-white/10 px-[11px] py-[6px] text-[10px] font-semibold tracking-[0.12em] text-[#E9F0FB]">
          {t.brandTag}
        </span>
      </div>

      {/* illustration matching Figma 175:50781 */}
      <div
        className="relative z-10 mx-auto my-6 h-[320px] w-[520px] max-w-full"
        dir="ltr"
      >
        {/* concentric solid & dashed rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[80px] top-[-15px] size-[360px] rounded-full border border-white/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[30px] top-[-65px] size-[460px] rounded-full border border-dashed border-white/15"
        />

        {/* envelope */}
        <div
          className="absolute left-[118px] top-[64px] h-[180px] w-[270px] overflow-hidden rounded-[28px] rounded-bl-[8px] border border-white/35"
          style={{
            transform: "rotate(-3deg)",
            background: "linear-gradient(155deg, #FFFFFF 6%, #E9F0FB 94%)",
            boxShadow: "0 30px 65px rgba(11, 31, 77, 0.28)",
          }}
        >
          <svg
            className="absolute inset-0"
            width="270"
            height="180"
            viewBox="0 0 270 180"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 10 L135 104 L262 10"
              stroke="#B9CDEE"
              strokeWidth="1.2"
            />
            <path
              d="M8 172 L104 94 M262 172 L166 94"
              stroke="#D6E2F5"
              strokeWidth="1.2"
            />
          </svg>
          <div className="absolute left-[43px] top-[24px] h-[9px] w-[184px] rounded-full bg-[#E3E9F4]" />
          <div className="absolute left-[43px] top-[46px] h-[9px] w-[184px] rounded-full bg-[#E3E9F4]" />
          <div className="absolute left-[43px] top-[68px] h-[9px] w-[144px] rounded-full bg-[#E3E9F4]" />
          <div
            className="absolute left-[102px] top-[85px] flex size-[66px] items-center justify-center rounded-[22px] rounded-bl-[7px] border-[4.5px] border-[#E9F0FB]"
            style={{
              background: "linear-gradient(145deg, #2E6BF0 6%, #143578 94%)",
              boxShadow: "0 12px 18px rgba(27, 71, 160, 0.28)",
            }}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 018 0v3" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* floating card */}
        <div
          className="absolute left-[245px] top-[244px] flex w-[275px] items-center gap-3 rounded-[15px] border border-white/65 px-4 py-3 backdrop-blur-md"
          style={{
            background: "rgba(255, 255, 255, 0.92)",
            boxShadow: "0 14px 34px rgba(11, 31, 77, 0.2)",
          }}
        >
          <span className="shrink-0">
            <ShieldIcon size={20} color={C.green} />
          </span>
          <div className="min-w-0">
            <p
              className="text-[11px] font-semibold leading-[15px]"
              style={{ color: C.ink }}
            >
              {t.cardTitle}
            </p>
            <p
              className="mt-0.5 text-[9px] leading-[13px]"
              style={{ color: C.gray600 }}
            >
              {t.cardBody}
            </p>
          </div>
        </div>
      </div>

      {/* hero copy */}
      <div className="relative z-10">
        <p
          className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em]"
          style={{ color: C.cyan }}
        >
          {t.heroLabel}
        </p>
        <h2 className="max-w-[540px] text-[43px] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
          {t.heroTitleLead}{" "}
          <span style={{ color: C.cyan }}>{t.heroTitleAccent}</span>
        </h2>
        <p className="mt-3.5 max-w-[530px] text-[13px] leading-[1.7] text-[#C4D1EA]">
          {t.heroBody}
        </p>

        <div className="mt-10 flex items-center gap-3 text-[11px] leading-[16px] tracking-[0.06em] text-[#C4D1EA]">
          {t.footerWords.map((w, i) => (
            <span key={w} className="flex items-center gap-3">
              {w}
              {i < t.footerWords.length - 1 && (
                <span className="h-px w-[34px] bg-white/20" />
              )}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}

// ---------- [5] Success screen ----------
function SuccessView({
  email,
  t,
  onRetry,
  onEnterCode,
}: {
  email: string;
  t: Text;
  onRetry: () => void;
  onEnterCode: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="text-center">
      <div
        className="mx-auto flex h-[116px] w-[116px] items-center justify-center rounded-[34px] bg-white"
        style={{
          boxShadow: "0 12px 28px rgba(21, 117, 68, 0.14)",
          border: "1px solid #DCF2E4",
        }}
      >
        <div
          className="flex h-[88px] w-[88px] items-center justify-center rounded-[26px] rounded-bl-[8px]"
          style={{
            background: "linear-gradient(160deg, #1E9E5A 0%, #157544 100%)",
            boxShadow: "0 10px 20px rgba(21, 117, 68, 0.28)",
          }}
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <p
        className="mx-auto mt-4 inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em]"
        style={{ background: "#E6F6EC", color: C.green }}
      >
        {t.successLabel}
      </p>

      <h1
        ref={headingRef}
        tabIndex={-1}
        className="mt-3 text-[34px] font-extrabold leading-[1.15] tracking-[-0.025em] outline-none"
        style={{ color: C.ink }}
      >
        {t.successTitle}
      </h1>

      <p
        className="mx-auto mt-3 max-w-[440px] text-[13px] leading-[1.7]"
        style={{ color: C.gray600 }}
      >
        {t.successBefore}
        <span className="font-semibold" style={{ color: C.ink }} dir="ltr">
          {email}
        </span>
        {t.successAfter}
      </p>
      <button
        type="button"
        onClick={onEnterCode}
        className="mx-auto mt-10 flex h-[50px] w-full max-w-[260px] cursor-pointer items-center justify-center gap-2 rounded-[13px] text-[13px] font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#2E6BF0]/30"
        style={{ background: buttonBg, boxShadow: buttonShadow }}
      >
        {t.enterCode}
        <ArrowIcon />
      </button>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 cursor-pointer text-[12px] font-medium underline underline-offset-2 hover:opacity-80"
        style={{ color: C.brand }}
      >
        {t.tryAnother}
      </button>
    </div>
  );
}

// ---------- [6] Page ----------
export default function ForgotPassword() {
  const { i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl";
  const lang = i18n.resolvedLanguage?.startsWith("ar") || i18n.language?.startsWith("ar") ? "ar" : "en";
  const t = text[lang];

  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<SubmitError>("server");

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<ForgotForm>({ resolver: zodResolver(forgotSchema) });
  const navigate = useNavigate();
  const [step, setStep] = useState<"email" | "code" | "newPassword">("email");
  const [sentEmail, setSentEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [codeError, setCodeError] = useState<ResetCodeError | null>(null);

  // POST /api/auth/forgotPassword. The backend answers the same way for registered and unknown
  // emails, so success only means the request was accepted.
  const onSubmit = async ({ email }: ForgotForm) => {
    setStatus("submitting");
    try {
      await requestPasswordReset(email);
      setSentEmail(email);
      setStatus("success");
    } catch (error) {
      const kind = passwordResetError(error);
      setSubmitError(kind === "network" || kind === "tooMany" ? kind : "server");
      setStatus("error");
    }
  };

  // The code is only checked by POST /api/auth/resetPassword, so a rejected code returns here.
  const handleInvalidCode = () => {
    setResetCode("");
    setCodeError("invalid");
    setStep("code");
  };

  const tryAnother = () => {
    reset({ email: "" });
    setStatus("idle");
  };

  const errorMessage = errors.email
    ? t.errors[errors.email.message as "required" | "invalid"]
    : null;

  return (
    <main
      className="grid min-h-screen bg-white lg:grid-cols-[54fr_46fr]"
      style={{
        fontFamily: isRtl
          ? "'Cairo', 'Plus Jakarta Sans', sans-serif"
          : "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
      }}
    >
      <BrandPanel t={t} />

      <section
        className="flex min-h-screen flex-col px-6 py-8 sm:px-10 lg:px-[60px] xl:px-[72px]"
        style={{ background: rightBg }}
      >
        {/* mobile logo + language switcher */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <Link
            to={ROUTES.home}
            aria-label="InternsHub Home"
            dir="ltr"
            className="flex items-center gap-2.5 lg:hidden"
          >
            <span
              className="grid size-10 place-items-center rounded-[12px] rounded-bl-[4px] text-[14px] font-bold text-white"
              style={{ background: C.brandDeep }}
            >
              ih
            </span>
            <span className="text-[20px] font-bold" style={{ color: C.ink }}>
              Interns<span style={{ color: C.brand }}>Hub</span>
            </span>
          </Link>
          <div className="ms-auto">
            <LanguageSwitcher variant="auth" />
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col">
          <div className="flex flex-1 items-center">
            <div className="w-full">
              {step === "code" ? (
                <ResetCodeStep
                  email={sentEmail}
                  lang={lang}
                  initialCode={resetCode}
                  initialError={codeError}
                  onSubmit={(code) => {
                    setResetCode(code);
                    setCodeError(null);
                    setStep("newPassword");
                  }}
                />
              ) : step === "newPassword" ? (
                <NewPasswordStep
                  email={sentEmail}
                  code={resetCode}
                  lang={lang}
                  onInvalidCode={handleInvalidCode}
                  onDone={() => navigate(ROUTES.login, { replace: true })}
                />
              ) : status === "success" ? (
                <SuccessView
                  email={getValues("email")}
                  t={t}
                  onRetry={tryAnother}
                  onEnterCode={() => setStep("code")}
                />
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <p
                    className="inline-block rounded-[8px] px-[10px] py-[7px] text-[10px] font-semibold uppercase leading-none tracking-[0.12em]"
                    style={{
                      background: C.pillBg,
                      color: C.pillText,
                    }}
                  >
                    {t.label}
                  </p>
                  <h1
                    className="mt-3.5 text-[32px] font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-[36px]"
                    style={{ color: C.ink }}
                  >
                    {t.title}
                  </h1>
                  <p
                    className="mt-2.5 text-[12px] leading-[1.7]"
                    style={{ color: C.gray600 }}
                  >
                    {t.subtitle}
                  </p>

                  {/* Submission error banner */}
                  {status === "error" && (
                    <div
                      role="alert"
                      className="mt-6 flex gap-3 rounded-xl border p-4"
                      style={{
                        background: "#FEF2F2",
                        borderColor: "#FECACA",
                        color: C.redDark,
                      }}
                    >
                      <AlertIcon />
                      <div>
                        <p className="text-[13px] font-semibold leading-[20px]">
                          {t.submitErrorTitle}
                        </p>
                        <p className="text-[12px] leading-[16px]">
                          {submitError === "network"
                            ? t.submitErrorNetwork
                            : submitError === "tooMany"
                              ? t.submitErrorTooMany
                              : t.submitErrorBody}
                        </p>
                      </div>
                    </div>
                  )}

                  <label
                    htmlFor="email"
                    className="mb-2 mt-7 block text-[12px] font-medium leading-[18px]"
                    style={{ color: C.gray700 }}
                  >
                    {t.emailLabel}
                  </label>
                  <input
                    id="email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    placeholder={t.emailPlaceholder}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="h-[54px] w-full rounded-[12px] border px-4 text-[13px] text-[#111B33] outline-none transition placeholder:text-[#46536B]/50 focus:border-[#2E6BF0] focus:bg-white focus:ring-4 focus:ring-[#2E6BF0]/12 rtl:text-right"
                    style={{
                      background: errors.email ? "#FFF8F7" : C.fieldBg,
                      borderColor: errors.email ? "#E2AAA5" : C.border,
                    }}
                    {...register("email")}
                  />
                  {errorMessage && (
                    <p
                      id="email-error"
                      role="alert"
                      className="mt-2 text-[11px] leading-[16px]"
                      style={{ color: C.red }}
                    >
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-[18px] flex h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-[13px] text-[13px] font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#2E6BF0]/30 disabled:cursor-not-allowed disabled:opacity-60"
                    style={{ background: buttonBg, boxShadow: buttonShadow }}
                  >
                    {status === "submitting" ? t.sending : t.send}
                    {status !== "submitting" && <ArrowIcon />}
                  </button>

                  <div className="mt-5 text-center">
                    <Link
                      to={ROUTES.login}
                      className="inline-flex items-center gap-2 text-[12px] font-medium leading-[16px] hover:underline"
                      style={{ color: C.brand }}
                    >
                      <BackArrowIcon />
                      {t.back}
                    </Link>
                  </div>

                  <div
                    className="mt-6 flex items-center gap-3 rounded-[13px] border px-4 py-3.5"
                    style={{ background: C.noteBg, borderColor: C.noteBorder }}
                  >
                    <span className="shrink-0" style={{ color: C.brand }}>
                      <ShieldIcon size={18} />
                    </span>
                    <p
                      className="text-[11px] leading-[16px]"
                      style={{ color: C.gray600 }}
                    >
                      {t.securityNote}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>

          <footer
            className="flex items-center justify-between border-t pb-2 pt-[18px] text-[11px] leading-[16px]"
            style={{ borderColor: C.border }}
          >
            <span style={{ color: C.gray600 }}>{t.trouble}</span>
            <a
              href="/help"
              className="font-medium hover:underline"
              style={{ color: C.brand }}
            >
              {t.help}
            </a>
          </footer>
        </div>
      </section>
    </main>
  );
}
