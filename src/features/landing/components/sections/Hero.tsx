import type { CSSProperties } from 'react'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import { revealDelay } from '@/shared/utils/motion'
import {
  CircleArrowIcon,
  CirclePlayIcon,
  SparkleCluster,
  StarRatingIcon,
  WavyUnderline,
} from '@/features/landing/components/icons/LandingIcons'
import { LANDING_UI_COPY } from '@/features/landing/constants/landingCopy'

const SOCIAL_PROOF_AVATARS = [
  { letter: 'A', bg: '#22D3EE', text: '#0B1A3B' },
  { letter: 'M', bg: '#93C5FD', text: '#0B1A3B' },
  { letter: 'S', bg: '#818CF8', text: '#FFFFFF' },
  { letter: 'N', bg: '#FBBF24', text: '#0B1A3B' },
] as const

export const Hero: React.FC = () => {
  const { t, i18n } = useTranslation()
  const lang: 'en' | 'ar' = i18n.language?.startsWith('ar') ? 'ar' : 'en'
  const isRtl = i18n.dir() === 'rtl'
  const copy = LANDING_UI_COPY[lang]

  const heroSteps = useMemo(
    () => [
      {
        num: '1',
        label: t('journey.step1Title'),
        href: '#courses',
        accent: 'navy' as const,
      },
      {
        num: '2',
        label: t('journey.step2Title'),
        href: '#mentorship',
        accent: 'cyan' as const,
      },
      {
        num: '3',
        label: t('journey.step3Title'),
        href: '#experience',
        accent: 'navy' as const,
      },
      {
        num: '4',
        label: t('journey.step4Title'),
        href: '#internships',
        accent: 'cyan' as const,
      },
    ],
    [t],
  )

  const scrollToTarget = (selector: string) => {
    const el = document.querySelector<HTMLElement>(selector)
    if (!el) return
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section className="relative w-full pb-8 lg:pb-12 select-none">
      {/* Main Full-Bleed Dark Navy / Royal Blue Hero Banner matching Figma node 45:22 */}
      <div className="relative w-full overflow-hidden rounded-b-[24px] lg:rounded-b-[28px] bg-[linear-gradient(115deg,#08173A_0%,#0F2C6B_48%,#1A4B9C_100%)] text-white shadow-[0_24px_64px_-20px_rgba(11,26,59,0.28)]">
        {/* Subtle Dot Grid Pattern (Top-Start) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-6 start-6 w-[560px] opacity-[0.16] z-0"
          style={{
            backgroundImage: 'radial-gradient(#93C5FD 1.35px, transparent 1.35px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Ambient Radial Blue Glow Behind Right Organic Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 end-[22%] size-[580px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.24)_0%,rgba(29,78,216,0.18)_45%,transparent_72%)] blur-2xl z-0"
        />

        {/* Curved Orbital Arc + Floating Cyan Dots behind the white cutout so lines stay on navy side */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-y-0 end-[10%] w-[56%] overflow-visible z-[5]"
        >
          <div
            className="ih-float absolute -end-[10%] -top-[14%] size-[760px] rounded-full border border-dashed border-cyan-300/30"
            style={{ '--ih-float-duration': '12s' } as CSSProperties}
          />
          <div className="absolute -end-[7%] -top-[10%] size-[720px] rounded-full border-[1.5px] border-cyan-400/55" />
          <span
            className="ih-float absolute start-[19%] top-[8%] size-3 rounded-full bg-[#1CD6EC] shadow-[0_0_16px_rgba(28,214,236,0.9)]"
            style={{ '--ih-float-duration': '7s' } as CSSProperties}
          />
          <span
            className="ih-float absolute start-[16.5%] top-[28%] size-2.5 rounded-full bg-[#091A3B] ring-2 ring-white"
            style={{ '--ih-float-duration': '9s' } as CSSProperties}
          />
          <span
            className="ih-float absolute start-[15%] top-[54%] size-3 rounded-full bg-[#1CD6EC] shadow-[0_0_18px_rgba(28,214,236,0.9)]"
            style={{ '--ih-float-duration': '8s' } as CSSProperties}
          />
          <span
            className="ih-float absolute start-[4%] bottom-[16%] size-2.5 rounded-full bg-[#1CD6EC]/85"
            style={{ '--ih-float-duration': '10s' } as CSSProperties}
          />
        </div>

        {/* Desktop Right Organic Curved White Photo Frame — directly anchored end-0 to full browser width */}
        <div className="pointer-events-none hidden lg:flex items-end justify-end absolute inset-y-0 end-0 w-[50%] xl:w-[49%] bg-white rounded-ss-[500px] rounded-es-[220px] overflow-hidden z-10">
          <img
            src="/images/hero-students-figma.png"
            alt={copy.hero.heroAlt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="ih-enter-zoom block w-[96%] max-w-[780px] max-h-[600px] object-contain object-bottom ms-auto"
            style={revealDelay(250)}
          />
        </div>

        {/* Centered 1440px Inner Content Container aligned with LandingNavbar */}
        <div className="relative z-20 mx-auto max-w-[1440px] px-4 sm:px-8 xl:px-[120px] pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-24 min-h-[540px] lg:min-h-[640px] flex flex-col lg:flex-row lg:items-center gap-10">
            {/* Left Column: Headline, Copy, Dual CTAs, Social Proof */}
            <div className="w-full lg:w-[53%] xl:w-[50%] flex flex-col items-start text-start">
              <h1 className="text-[36px] min-[400px]:text-[42px] sm:text-[50px] xl:text-[56px] font-extrabold leading-[1.14] tracking-[-0.025em] text-white">
                <span className="block">{copy.hero.line1}</span>
                <span className="block">{copy.hero.line2}</span>
                <span className="relative inline-flex items-center gap-3 mt-1">
                  <span className="relative inline-block text-[#1CD6EC]">
                    {copy.hero.highlight}
                    <span className="block mt-1 w-full">
                      <WavyUnderline className="w-full h-2.5" />
                    </span>
                  </span>
                  <span
                    className="ih-float -mt-3 inline-flex shrink-0"
                    style={{ '--ih-float-duration': '6s' } as CSSProperties}
                  >
                    <SparkleCluster className="w-12 h-11 sm:w-14 sm:h-12" />
                  </span>
                </span>
              </h1>

              <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.65] font-medium text-[#CBD8F0] max-w-[500px]">
                {t('hero.subtitle')}
              </p>

              {/* Dual Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={ROUTES.register}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#1CD6EC] hover:bg-[#12C5DB] ps-6 pe-3 py-3 text-[15.5px] font-bold text-white shadow-[0_12px_28px_-6px_rgba(28,214,236,0.45)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>{t('hero.cta')}</span>
                  <CircleArrowIcon
                    circleFill="#FFFFFF"
                    arrowStroke="#14B8CE"
                    isRtl={isRtl}
                    className="size-7 transition-transform duration-200 group-hover:scale-105"
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => scrollToTarget('#courses')}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-[#EEF4FD] px-6 py-3.5 text-[15px] font-bold text-[#0B1A3B] shadow-[0_10px_25px_-8px_rgba(8,22,58,0.28)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1CD6EC]"
                >
                  <span>{copy.hero.exploreCourses}</span>
                  <CirclePlayIcon className="size-5 text-[#0B1A3B] transition-transform duration-200 group-hover:scale-110" />
                </button>
              </div>

              {/* Social Proof Row */}
              <div className="mt-9 flex items-center gap-4">
                <div className="flex items-center -space-x-2.5 rtl:space-x-reverse">
                  {SOCIAL_PROOF_AVATARS.map((av) => (
                    <span
                      key={av.letter}
                      style={{ backgroundColor: av.bg, color: av.text }}
                      className="inline-flex size-8 sm:size-9 items-center justify-center rounded-full text-xs font-extrabold ring-2 ring-[#0E2761] shadow-xs"
                    >
                      {av.letter}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col text-start">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarRatingIcon key={i} className="size-3.5" />
                    ))}
                    <span className="ms-1 text-[13px] font-bold text-white">
                      {copy.hero.ratingScore}
                    </span>
                  </div>
                  <p className="text-[12.5px] font-medium text-[#B8CAE8] mt-0.5">
                    {copy.hero.lovedBy}
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile / Tablet Responsive Photo Card */}
            <div className="lg:hidden w-full max-w-[520px] mx-auto rounded-[24px] bg-white pt-4 px-4 overflow-hidden shadow-xl">
              <img
                src="/images/hero-students-figma.png"
                alt={copy.hero.heroAlt}
                loading="eager"
                decoding="async"
                className="ih-enter-zoom block w-full h-auto max-h-[340px] object-contain object-bottom mx-auto"
                style={revealDelay(250)}
              />
            </div>
        </div>
      </div>

      {/* Overlapping Floating White Steps Strip (Figma node 45:515) */}
      <div className="relative z-30 mx-auto max-w-[1440px] px-4 sm:px-8 xl:px-[120px] -mt-6 lg:-mt-11">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center rounded-[18px] bg-white border border-[#E6EEF9] shadow-[0_18px_45px_-12px_rgba(11,26,59,0.12)] divide-y sm:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-[#E8EFF8]">
          {heroSteps.map((step) => (
            <button
              key={step.num}
              type="button"
              onClick={() => scrollToTarget(step.href)}
              className="group flex items-center justify-start lg:justify-center gap-3.5 px-6 py-4 sm:py-5 text-start transition-colors hover:bg-[#F7FAFE] first:rounded-t-[18px] last:rounded-b-[18px] sm:first:rounded-t-none sm:last:rounded-b-none lg:first:rounded-s-[18px] lg:last:rounded-e-[18px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <span
                className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold text-white shadow-xs transition-transform duration-200 group-hover:scale-110 ${
                  step.accent === 'navy' ? 'bg-[#0B1E46]' : 'bg-[#19CFE6]'
                }`}
              >
                {step.num}
              </span>
              <span className="text-[15.5px] font-bold text-[#0B1A3B] group-hover:text-[#1D4ED8] transition-colors">
                {step.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
