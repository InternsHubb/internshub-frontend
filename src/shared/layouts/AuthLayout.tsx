import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { ROUTES } from '@/app/routes';
import defaultBrandImage from '@/assets/auth-brand-image.webp';
import { LanguageSwitcher } from '@/shared/components/navigation/LanguageSwitcher';
import { revealDelay } from '@/shared/utils/motion';

export type AuthLayoutBrand = {
  eyebrow: string;
  title: string;
  /** Optional trailing phrase highlighted in Figma cyan (#22d3e6). */
  titleAccent?: string;
  description: string;
  highlights?: string[];
};

export type AuthLayoutHeader = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export type AuthLayoutHelp = {
  text: string;
  linkLabel: string;
  href: string;
};

export type AuthLayoutBrandImage = {
  src: string;
  alt: string;
};

// Login and Register share this layout; Figma gives them different column split, image shape and
// form width.
export type AuthLayoutVariant = 'login' | 'register';

export type AuthTransitionDirection = 'to-register' | 'to-login';

type VariantStyles = {
  grid: string;
  // Panel padding: Figma puts the logo 34px (login) / 32px (register) from the top.
  panel: string;
  // Figma's brand fill: deep navy-to-royal-blue diagonal gradient with cyan top-right glow and
  // cobalt bottom-left glow.
  background: string;
  // Right panel subtle blue radial glow in the top-end corner.
  formBackground: string;
  // The image + copy column. Figma centres it in the panel; the logo and the bottom labels stay
  // on the panel's padding.
  column: string;
  imageWrap: string;
  image: string;
  heading: string;
  // Login's concentric ring behind the copy; Register has none.
  hasRing: boolean;
  form: string;
};

const VARIANT_STYLES: Record<AuthLayoutVariant, VariantStyles> = {
  login: {
    grid: 'lg:grid-cols-[54fr_46fr]',
    panel: 'lg:pt-[34px] lg:pb-8',
    background:
      'radial-gradient(circle 960px at 88% 14%, rgba(34,211,230,0.22) 0%, rgba(34,211,230,0) 37%), radial-gradient(circle 931px at 12% 82%, rgba(46,107,240,0.42) 0%, rgba(46,107,240,0) 55%), linear-gradient(135.66deg, #0a1c46 6.17%, #143578 62.27%, #1b47a0 93.83%)',
    formBackground:
      'radial-gradient(circle 614px at 100% 0%, rgba(46,107,240,0.10) 0%, rgba(46,107,240,0) 58%), #ffffff',
    column: 'max-w-[549px]',
    imageWrap: 'lg:mt-[50px]',
    image: 'rounded-ss-[120px] rounded-se-[28px] rounded-es-[28px] rounded-ee-[100px] lg:h-[320px]',
    heading: 'lg:text-[45px]',
    hasRing: true,
    form: 'max-w-[430px]',
  },
  register: {
    grid: 'lg:grid-cols-[48fr_52fr]',
    panel: 'lg:pt-8 lg:pb-[30px]',
    background:
      'radial-gradient(circle 924px at 88% 14%, rgba(34,211,230,0.22) 0%, rgba(34,211,230,0) 42%), radial-gradient(circle 915px at 10% 84%, rgba(46,107,240,0.45) 0%, rgba(46,107,240,0) 64%), linear-gradient(132.29deg, #0a1c46 6.17%, #143578 62.27%, #1b47a0 93.83%)',
    formBackground:
      'radial-gradient(circle 640px at 100% 0%, rgba(46,107,240,0.09) 0%, rgba(46,107,240,0) 52%), #ffffff',
    column: 'max-w-[481px]',
    imageWrap: 'lg:mt-[38px] lg:mb-[51px]',
    image: 'rounded-ss-[100px] rounded-se-[26px] rounded-es-[26px] rounded-ee-[82px] lg:h-[255px]',
    heading: 'lg:text-[41px]',
    hasRing: false,
    form: 'max-w-[526px]',
  },
};

export type AuthLayoutProps = {
  variant?: AuthLayoutVariant;
  /** Optional directional entrance when switching between Sign In and Sign Up. */
  enterDirection?: AuthTransitionDirection;
  /** Optional directional exit right before navigating to the sibling auth page. */
  exitDirection?: AuthTransitionDirection | null;
  brand: AuthLayoutBrand;
  /**
   * undefined → default project brand image; null → no image;
   * object → custom image. Forgot/OTP screens should pass null.
   */
  brandImage?: AuthLayoutBrandImage | null;
  brandExtra?: ReactNode;
  header: AuthLayoutHeader;
  progress?: ReactNode;
  help?: AuthLayoutHelp;
  children: ReactNode;
};

const DEFAULT_BRAND_IMAGE_ALT = 'Students collaborating on a tech project';

function BrandPanel({
  styles,
  brand,
  brandImage,
  brandExtra,
}: {
  styles: VariantStyles;
  brand: AuthLayoutBrand;
  brandImage: AuthLayoutBrandImage | null;
  brandExtra?: ReactNode;
}) {
  const highlights = brand.highlights ?? [];

  return (
    <aside
      aria-label="InternsHub brand"
      className="relative isolate overflow-hidden"
      style={{ background: styles.background }}
    >
      {/* Subtle hero-matched dot grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-6 start-6 w-[380px] opacity-[0.11] -z-10"
        style={{
          backgroundImage: 'radial-gradient(#93C5FD 1.25px, transparent 1.25px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Ambient drifting cyan & cobalt radial glows */}
      <div
        aria-hidden="true"
        className="auth-ambient-orb-1 pointer-events-none absolute -top-20 -end-16 size-[360px] rounded-full bg-[radial-gradient(circle,rgba(34,211,230,0.22)_0%,transparent_70%)] blur-2xl -z-10"
      />
      <div
        aria-hidden="true"
        className="auth-ambient-orb-2 pointer-events-none absolute -bottom-24 -start-20 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(46,107,240,0.34)_0%,transparent_70%)] blur-2xl -z-10"
      />

      <div className={`relative flex h-full flex-col gap-8 p-5 sm:p-8 lg:gap-0 lg:px-12 ${styles.panel}`}>
        <div
          className="auth-brand-enter flex flex-wrap items-center gap-x-3.5 gap-y-2"
          style={revealDelay(40)}
        >
          <Link
            to={ROUTES.home}
            aria-label="InternsHub Home"
            dir="ltr"
            className="group inline-flex items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22d3e6]"
          >
            <span
              aria-hidden="true"
              className="grid size-[38px] place-items-center rounded-[13px] rounded-bl-[4px] bg-white text-sm font-bold tracking-[-0.08em] text-[#143578] shadow-[0_10px_12px_rgba(11,31,77,0.18)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
            >
              ih
            </span>
            <span className="text-xl font-bold tracking-[-0.02em] text-white transition-opacity duration-200 group-hover:opacity-95">
              Interns<span className="text-[#b9cdee]">Hub</span>
            </span>
          </Link>
          <span className="rounded-full border border-white/15 bg-white/10 px-[11px] py-[6px] text-[10px] font-semibold tracking-[0.12em] text-[#e9f0fb]">
            EDTECH
          </span>
        </div>

        <div className={`relative isolate flex w-full flex-col gap-8 lg:mx-auto lg:gap-0 ${styles.column}`}>
          {styles.hasRing ? (
            <div
              aria-hidden="true"
              className="auth-ring-pulse pointer-events-none absolute start-[407px] top-[348px] -z-10 hidden size-[360px] rounded-full border border-white/10 shadow-[0_0_0_54px_rgba(255,255,255,0.02),0_0_0_108px_rgba(255,255,255,0.02)] lg:block"
            />
          ) : null}

          {brandImage ? (
            <div className={`auth-image-enter hidden w-full sm:block ${styles.imageWrap}`} style={revealDelay(110)}>
              <div className="relative">
                <img
                  src={brandImage.src}
                  alt={brandImage.alt}
                  className={`h-52 w-full -rotate-1 border border-white/25 object-cover shadow-[0_28px_65px_rgba(11,31,77,0.28)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-rotate-[0.4deg] sm:h-64 ${styles.image}`}
                />
                {brandExtra ? (
                  <div className="absolute inset-0 hidden lg:block">{brandExtra}</div>
                ) : null}
              </div>
            </div>
          ) : brandExtra ? (
            <div className="hidden lg:block">{brandExtra}</div>
          ) : null}

          <div className="flex flex-col gap-3 lg:mt-8 lg:gap-3.5">
            <p
              className="auth-brand-enter text-[11px] font-semibold uppercase tracking-[0.14em] text-[#22d3e6]"
              style={revealDelay(180)}
            >
              {brand.eyebrow}
            </p>
            <h2
              className={`auth-brand-enter max-w-[22ch] whitespace-pre-line text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl ${styles.heading}`}
              style={revealDelay(240)}
            >
              {brand.title}
              {brand.titleAccent ? (
                <>
                  {' '}
                  <span className="text-[#22d3e6]">{brand.titleAccent}</span>
                </>
              ) : null}
            </h2>
            <p
              className="auth-brand-enter hidden max-w-[48ch] text-xs leading-[1.7] text-[#c4d1ea] sm:block sm:text-[13px]"
              style={revealDelay(300)}
            >
              {brand.description}
            </p>
          </div>
        </div>

        {highlights.length > 0 ? (
          <ul
            className="auth-brand-enter mt-auto hidden flex-wrap items-center gap-[11px] pt-6 text-[11px] tracking-[0.06em] text-[#c4d1ea] sm:flex lg:pt-8"
            style={revealDelay(360)}
          >
            {highlights.map((word, index) => (
              <li key={word} className="flex items-center gap-[11px]">
                {index > 0 ? <span aria-hidden="true" className="h-px w-[34px] bg-white/20" /> : null}
                {word}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </aside>
  );
}

function HelpRow({ help, width }: { help: AuthLayoutHelp; width: string }) {
  return (
    <div
      className={`auth-stagger mx-auto mt-[18px] flex w-full ${width} flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[#e3e9f4] pt-[18px] text-[11px]`}
      style={revealDelay(460)}
    >
      <span className="text-[#46536b]">{help.text}</span>
      <a
        href={help.href}
        className="rounded-sm font-medium text-[#1b47a0] underline-offset-4 transition-colors duration-200 hover:text-[#143578] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e6bf0]"
      >
        {help.linkLabel}
      </a>
    </div>
  );
}

export function AuthLayout({
  variant = 'login',
  enterDirection,
  exitDirection = null,
  brand,
  brandImage,
  brandExtra,
  header,
  progress,
  help,
  children,
}: AuthLayoutProps) {
  const styles = VARIANT_STYLES[variant];
  const resolvedBrandImage =
    brandImage === null
      ? null
      : (brandImage ?? {
          src: defaultBrandImage,
          alt: DEFAULT_BRAND_IMAGE_ALT,
        });

  const transitionClass = exitDirection
    ? exitDirection === 'to-register'
      ? 'auth-panel-exit-to-register'
      : 'auth-panel-exit-to-login'
    : enterDirection === 'to-register'
      ? 'auth-switch-to-register'
      : enterDirection === 'to-login'
        ? 'auth-switch-to-login'
        : 'auth-page-enter';

  return (
    <div className={`flex min-h-dvh flex-col lg:grid ${styles.grid} ${transitionClass}`}>
      <BrandPanel
        styles={styles}
        brand={brand}
        brandImage={resolvedBrandImage}
        brandExtra={brandExtra}
      />

      <main
        className="relative isolate flex flex-1 flex-col overflow-hidden bg-white"
        style={{ background: styles.formBackground }}
      >
        {/* Subtle ambient top-end radial highlight matching the website motion style */}
        <div
          aria-hidden="true"
          className="auth-ambient-form-glow pointer-events-none absolute -top-24 -end-20 -z-10 size-[340px] rounded-full bg-[radial-gradient(circle,rgba(46,107,240,0.08)_0%,rgba(34,211,230,0.04)_45%,transparent_72%)] blur-2xl"
        />

        <div className="relative flex flex-1 flex-col px-5 pt-6 pb-6 sm:px-10 lg:px-[59px] lg:pt-8 lg:pb-8">
          <div className="auth-stagger mb-4 flex justify-end" style={revealDelay(40)}>
            <LanguageSwitcher variant="auth" />
          </div>
          <div className={`mx-auto flex w-full ${styles.form} flex-1 flex-col justify-center`}>
            {progress ? (
              <div className="auth-stagger mb-7" style={revealDelay(60)}>
                {progress}
              </div>
            ) : null}

            {header.eyebrow ? (
              <p
                className="auth-stagger self-start rounded-lg bg-[#e0fafd] px-2.5 py-[7px] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0b7f8e]"
                style={revealDelay(70)}
              >
                {header.eyebrow}
              </p>
            ) : null}

            <h1
              className="auth-stagger mt-3 text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#111b33] sm:text-[32px] lg:text-[34px]"
              style={revealDelay(115)}
            >
              {header.title}
            </h1>

            {header.description ? (
              <p
                className="auth-stagger mt-2 text-xs leading-relaxed text-[#46536b]"
                style={revealDelay(155)}
              >
                {header.description}
              </p>
            ) : null}

            <div className="mt-[26px]">{children}</div>
          </div>

          {help ? <HelpRow help={help} width={styles.form} /> : null}
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
