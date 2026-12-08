import React, { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CardCornerFold,
  CircleArrowIcon,
  ExperienceServiceIcon,
  LearnServiceIcon,
  MentoredServiceIcon,
  OpportunitiesServiceIcon,
} from '@/features/landing/components/icons/LandingIcons'
import { LANDING_UI_COPY } from '@/features/landing/constants/landingCopy'

export const LearningJourney: React.FC = () => {
  const { t, i18n } = useTranslation()
  const lang: 'en' | 'ar' = i18n.language?.startsWith('ar') ? 'ar' : 'en'
  const isRtl = i18n.dir() === 'rtl'
  const copy = LANDING_UI_COPY[lang]

  const cards = useMemo(
    () => [
      {
        id: 'learn',
        icon: LearnServiceIcon,
        title: t('journey.step1Title'),
        desc: t('journey.step1Desc'),
        href: '#courses',
        delayClass: 'reveal-delay-100',
      },
      {
        id: 'mentored',
        icon: MentoredServiceIcon,
        title: t('journey.step2Title'),
        desc: t('journey.step2Desc'),
        href: '#mentorship',
        delayClass: 'reveal-delay-200',
      },
      {
        id: 'experience',
        icon: ExperienceServiceIcon,
        title: t('journey.step3Title'),
        desc: t('journey.step3Desc'),
        href: '#experience',
        delayClass: 'reveal-delay-300',
      },
      {
        id: 'opportunities',
        icon: OpportunitiesServiceIcon,
        title: t('journey.step4Title'),
        desc: t('journey.step4Desc'),
        href: '#internships',
        delayClass: 'reveal-delay-400',
      },
    ],
    [t],
  )

  const handleLearnMore = (href: string) => {
    const target = document.querySelector<HTMLElement>(href)
    if (!target) return
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section
      id="journey"
      className="w-full max-w-[1240px] xl:max-w-[1280px] mx-auto px-4 sm:px-6 pt-8 pb-14 lg:pt-12 lg:pb-20 select-none scroll-mt-24"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 reveal-on-scroll">
        <div className="inline-flex items-center justify-center rounded-full bg-[#E3FAFD] border border-[#B9F0F8] px-4 py-1 text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#0891B2] mb-4">
          {copy.services.chip}
        </div>

        <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold leading-[1.2] tracking-tight text-[#0B1A3B] mb-3.5">
          {copy.services.title}
        </h2>

        <p className="text-[16px] sm:text-[18px] font-medium text-[#5A6B89]">
          {copy.services.subtitle}
        </p>
      </div>

      {/* 4 Folded-Corner Service Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => {
          const ServiceIcon = card.icon
          return (
            <div
              key={card.id}
              onClick={() => handleLearnMore(card.href)}
              className={`group relative flex flex-col justify-between rounded-[22px] rounded-tr-none rtl:rounded-tr-[22px] rtl:rounded-tl-none bg-[#EEF4FD] border border-[#DCE7F8] p-6 sm:p-7 text-start transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#E7F0FD] hover:border-[#BED4F7] hover:shadow-[0_18px_38px_-14px_rgba(11,26,59,0.14)] cursor-pointer reveal-on-scroll ${card.delayClass}`}
            >
              <CardCornerFold variant="ice" pageBg="white" />

              <div>
                <div className="mb-6 flex items-center justify-start pt-1">
                  <ServiceIcon className="w-[62px] h-[62px] transition-transform duration-300 group-hover:scale-105" />
                </div>

                <h3 className="text-[20px] font-extrabold text-[#0B1A3B] leading-snug mb-2.5 group-hover:text-[#1A47A6] transition-colors">
                  {card.title}
                </h3>

                <p className="text-[14px] leading-[1.6] font-medium text-[#5A6B89] mb-8">
                  {card.desc}
                </p>
              </div>

              <div className="mt-auto flex items-center justify-between pt-2">
                <span className="text-[14px] font-bold text-[#0B1A3B] group-hover:text-[#1D4ED8] transition-colors">
                  {copy.services.learnMore}
                </span>
                <CircleArrowIcon
                  circleFill="#0B1E46"
                  arrowStroke="#FFFFFF"
                  isRtl={isRtl}
                  className="size-8 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default LearningJourney
