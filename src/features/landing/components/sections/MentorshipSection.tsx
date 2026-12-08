import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import { CircleArrowIcon } from '@/features/landing/components/icons/LandingIcons'
import { LANDING_UI_COPY } from '@/features/landing/constants/landingCopy'

const GitHubIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
)

const LinkedInIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
)

const FourPointSparkle = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
    <path
      d="M10 1.5L12.1 7.9L18.5 10L12.1 12.1L10 18.5L7.9 12.1L1.5 10L7.9 7.9L10 1.5Z"
      fill="currentColor"
    />
  </svg>
)

interface MentorCardData {
  id: string
  nameEn: string
  nameAr: string
  roleEn: string
  roleAr: string
  expEn: string
  expAr: string
  focusEn: string
  focusAr: string
  image: string
  theme: 'light' | 'dark'
  github: string
  linkedin: string
  photoClassName: string
}

const MENTORS: MentorCardData[] = [
  {
    id: 'nadia-1',
    nameEn: 'Nadia Moazz',
    nameAr: 'نادية معز',
    roleEn: 'Product Manager at SpaceTech',
    roleAr: 'مديرة منتج في SpaceTech',
    expEn: '+7 years of experience',
    expAr: '+7 سنوات من الخبرة',
    focusEn: 'Product Strategy · Roadmapping',
    focusAr: 'استراتيجية المنتج · خارطة الطريق',
    image: '/images/mentor-nadia-figma.webp',
    theme: 'light',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    photoClassName: 'h-[295px] w-auto max-w-[95%]',
  },
  {
    id: 'ahmed-1',
    nameEn: 'Ahmed Adel',
    nameAr: 'أحمد عادل',
    roleEn: 'Frontend Developer at SpaceTech',
    roleAr: 'مطور واجهات أمامية في SpaceTech',
    expEn: '+5 years of experience',
    expAr: '+5 سنوات من الخبرة',
    focusEn: 'React · Design Systems',
    focusAr: 'React · أنظمة التصميم',
    image: '/images/mentor-ahmed-figma.webp',
    theme: 'dark',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    photoClassName: 'h-[305px] w-auto max-w-full',
  },
  {
    id: 'nadia-2',
    nameEn: 'Nadia Moazz',
    nameAr: 'نادية معز',
    roleEn: 'Product Manager at SpaceTech',
    roleAr: 'مديرة منتج في SpaceTech',
    expEn: '+7 years of experience',
    expAr: '+7 سنوات من الخبرة',
    focusEn: 'Product Strategy · Roadmapping',
    focusAr: 'استراتيجية المنتج · خارطة الطريق',
    image: '/images/mentor-nadia-figma.webp',
    theme: 'light',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    photoClassName: 'h-[295px] w-auto max-w-[95%]',
  },
  {
    id: 'ahmed-2',
    nameEn: 'Ahmed Adel',
    nameAr: 'أحمد عادل',
    roleEn: 'Frontend Developer at SpaceTech',
    roleAr: 'مطور واجهات أمامية في SpaceTech',
    expEn: '+5 years of experience',
    expAr: '+5 سنوات من الخبرة',
    focusEn: 'React · Design Systems',
    focusAr: 'React · أنظمة التصميم',
    image: '/images/mentor-ahmed-figma.webp',
    theme: 'dark',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    photoClassName: 'h-[305px] w-auto max-w-full',
  },
]

export const MentorshipSection: React.FC = () => {
  const { t, i18n } = useTranslation()
  const lang: 'en' | 'ar' = i18n.language?.startsWith('ar') ? 'ar' : 'en'
  const isRtl = i18n.dir() === 'rtl'
  const copy = LANDING_UI_COPY[lang]
  const [activeMentorId, setActiveMentorId] = useState<string | null>(null)

  return (
    <section
      id="mentorship"
      className="w-full max-w-[1240px] xl:max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-20 select-none scroll-mt-24"
    >
      {/* Section Header matching Figma node 45:758 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 sm:mb-14 reveal-on-scroll">
        <div className="text-start max-w-2xl">
          <h2 className="text-[30px] sm:text-[36px] lg:text-[40px] font-extrabold text-[#0B1A3B] leading-tight mb-3">
            {t('mentorship.title')}
          </h2>
          <p className="text-[16px] sm:text-[18px] font-medium text-[#5A6B89] leading-[1.6]">
            {t('mentorship.subtitle')}
          </p>
        </div>

        <div className="shrink-0 text-start md:text-end">
          <Link
            to={ROUTES.mentorship}
            className="group inline-flex items-center gap-3 rounded-full border border-[#DCE6F5] bg-white ps-6 pe-3 py-2.5 text-[14.5px] font-bold text-[#0B1A3B] shadow-[0_6px_18px_-6px_rgba(11,26,59,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:shadow-[0_12px_24px_-8px_rgba(29,78,216,0.18)]"
          >
            <span>{copy.mentorship.cta}</span>
            <CircleArrowIcon
              circleFill="#0B1E46"
              arrowStroke="#FFFFFF"
              isRtl={isRtl}
              className="size-7 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
            />
          </Link>
        </div>
      </div>

      {/* 4 Figma Notched Ticket Mentor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch reveal-on-scroll reveal-delay-150">
        {MENTORS.map((mentor) => {
          const isDark = mentor.theme === 'dark'
          const isSelected = activeMentorId === mentor.id

          return (
            <div
              key={mentor.id}
              tabIndex={0}
              onClick={() => setActiveMentorId((prev) => (prev === mentor.id ? null : mentor.id))}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveMentorId((prev) => (prev === mentor.id ? null : mentor.id))
                }
              }}
              className={`group relative cursor-pointer transition-all duration-300 hover:-translate-y-1.5 drop-shadow-[0_12px_28px_rgba(11,26,59,0.1)] hover:drop-shadow-[0_20px_38px_rgba(11,26,59,0.2)] focus:outline-none`}
            >
              <div
                className={`landing-mentor-ticket relative flex h-[610px] sm:h-[630px] flex-col justify-between overflow-hidden rounded-[22px] pt-7 px-5 transition-colors ${
                  isDark
                    ? 'bg-[linear-gradient(180deg,#0A1F4D_0%,#133A85_55%,#1848A3_100%)] text-white'
                    : 'bg-[#EEF4FC] text-[#0B1A3B]'
                }`}
              >
                {/* Dashed inner top ticket frame */}
                <div
                  className={`mx-1 mb-2 rounded-2xl border border-dashed p-5 ${
                    isDark ? 'border-white/25' : 'border-[#BFD4F5]'
                  }`}
                >
                  {/* Top Centered Sparkle Badge */}
                  <div className="mb-4 flex justify-center">
                    <span
                      className={`inline-flex size-8 items-center justify-center rounded-full shadow-xs ${
                        isDark ? 'bg-[#1AD2E6] text-[#0A1F4D]' : 'bg-[#0B1E46] text-white'
                      }`}
                    >
                      <FourPointSparkle className="size-4" />
                    </span>
                  </div>

                  {/* Mentor Info */}
                  <div className="text-start">
                    <h3
                      className={`text-[21px] font-extrabold leading-tight mb-1.5 ${
                        isDark ? 'text-white' : 'text-[#0B1A3B]'
                      }`}
                    >
                      {isRtl ? mentor.nameAr : mentor.nameEn}
                    </h3>

                    <p
                      className={`text-[13px] font-semibold leading-snug mb-1.5 ${
                        isDark ? 'text-[#DCE9FC]' : 'text-[#334155]'
                      }`}
                    >
                      {isRtl ? mentor.roleAr : mentor.roleEn}
                    </p>

                    <p
                      className={`text-[12px] font-medium mb-1 ${
                        isDark ? 'text-[#A9C2EA]' : 'text-[#5A6B89]'
                      }`}
                    >
                      {isRtl ? mentor.expAr : mentor.expEn}
                    </p>

                    <p
                      className={`text-[12px] font-medium mb-4 ${
                        isDark ? 'text-[#90B1E3]' : 'text-[#64748B]'
                      }`}
                    >
                      {isRtl ? mentor.focusAr : mentor.focusEn}
                    </p>

                    {/* Badges Row */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          isDark
                            ? 'bg-[#1CD6EC] text-[#091B42]'
                            : 'bg-[#0B1E46] text-white'
                        }`}
                      >
                        {copy.mentorship.badgeExpert}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-bold border ${
                          isDark
                            ? 'bg-white text-[#0B1E46] border-white'
                            : 'bg-white text-[#0B1E46] border-[#D8E5F8]'
                        }`}
                      >
                        {copy.mentorship.badgeTopMentor}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Subtle Sparkles on Dark Cards */}
                {isDark && (
                  <>
                    <FourPointSparkle className="pointer-events-none absolute end-4 bottom-48 size-4 text-[#22D3EE]/55" />
                    <FourPointSparkle className="pointer-events-none absolute start-4 bottom-24 size-6 text-[#22D3EE]/35" />
                  </>
                )}

                {/* Grounded Mentor Cutout Photo */}
                <div className="relative mt-auto flex items-end justify-center overflow-hidden pt-2">
                  <img
                    src={mentor.image}
                    alt={isRtl ? mentor.nameAr : mentor.nameEn}
                    loading="lazy"
                    decoding="async"
                    className={`${mentor.photoClassName} max-w-none object-contain object-bottom pointer-events-none transition-transform duration-500 ease-out group-hover:scale-105`}
                  />

                  {/* Preserved Hover / Tap Reveal Social Links Drawer */}
                  <div
                    className={`absolute inset-x-3 bottom-3 z-20 transition-all duration-300 ease-out ${
                      isSelected
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 translate-y-3 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto'
                    }`}
                  >
                    <div
                      className={`rounded-2xl p-2.5 shadow-xl backdrop-blur-md border ${
                        isDark
                          ? 'bg-[#08173A]/90 border-white/20 text-white'
                          : 'bg-white/95 border-[#DCE7F8] text-[#0B1A3B]'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold mb-2">
                        <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>{t('mentorship.available')}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={mentor.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${mentor.nameEn} GitHub`}
                          className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-full text-[11px] font-bold transition-transform hover:scale-[1.03] ${
                            isDark
                              ? 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
                              : 'bg-[#0B1E46] hover:bg-[#13316E] text-white'
                          }`}
                        >
                          <GitHubIcon className="size-3.5 shrink-0" />
                          <span>GitHub</span>
                        </a>
                        <a
                          href={mentor.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${mentor.nameEn} LinkedIn`}
                          className="inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-full text-[11px] font-bold bg-[#1D4ED8] hover:bg-[#1E40AF] text-white transition-transform hover:scale-[1.03]"
                        >
                          <LinkedInIcon className="size-3.5 shrink-0" />
                          <span>LinkedIn</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default MentorshipSection
