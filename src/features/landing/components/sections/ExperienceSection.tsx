import React, { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import {
  CardCornerFold,
  CircleArrowIcon,
  CollaborateTeamIcon,
  ExperienceBulbIllustration,
  ExpertFeedbackIcon,
  RealProjectsIcon,
  WorkDeadlinesIcon,
} from '@/features/landing/components/icons/LandingIcons'
import { LANDING_UI_COPY } from '@/features/landing/constants/landingCopy'

export const ExperienceSection: React.FC = () => {
  const { t, i18n } = useTranslation()
  const lang: 'en' | 'ar' = i18n.language?.startsWith('ar') ? 'ar' : 'en'
  const isRtl = i18n.dir() === 'rtl'
  const copy = LANDING_UI_COPY[lang]

  const workItems = useMemo(
    () => [
      {
        num: '01',
        title: t('experience.item1Title'),
        desc: t('experience.item1Desc'),
        icon: RealProjectsIcon,
        iconBg: 'bg-[#EAF1FD]',
        delayClass: 'reveal-delay-100',
      },
      {
        num: '02',
        title: t('experience.item2Title'),
        desc: t('experience.item2Desc'),
        icon: CollaborateTeamIcon,
        iconBg: 'bg-[#E5FAFD]',
        delayClass: 'reveal-delay-200',
      },
      {
        num: '03',
        title: t('experience.item3Title'),
        desc: t('experience.item3Desc'),
        icon: WorkDeadlinesIcon,
        iconBg: 'bg-[#EAF1FD]',
        delayClass: 'reveal-delay-300',
      },
      {
        num: '04',
        title: t('experience.item4Title'),
        desc: t('experience.item4Desc'),
        icon: ExpertFeedbackIcon,
        iconBg: 'bg-[#E5FAFD]',
        delayClass: 'reveal-delay-400',
      },
    ],
    [t],
  )

  return (
    <section
      id="experience"
      className="w-full max-w-[1240px] xl:max-w-[1280px] mx-auto px-4 sm:px-6 py-8 lg:py-14 select-none scroll-mt-24"
    >
      {/* Part 1: Figma Experience CTA Banner (node 45:655) */}
      <div className="relative overflow-hidden rounded-[26px] sm:rounded-[30px] bg-[linear-gradient(110deg,#08173A_0%,#0F2C6B_52%,#19479B_100%)] px-7 py-10 sm:px-12 lg:px-16 lg:py-12 text-white shadow-[0_24px_60px_-18px_rgba(11,26,59,0.28)] reveal-on-scroll">
        {/* Ambient radial highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-10 top-1/2 -translate-y-1/2 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.22)_0%,transparent_70%)] blur-xl"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Left Copy & Cyan CTA */}
          <div className="lg:col-span-7 text-start max-w-[560px]">
            <h2 className="text-[30px] sm:text-[36px] lg:text-[42px] font-extrabold leading-[1.18] tracking-tight text-white mb-4">
              {isRtl ? (
                <>عِش تجربة العمل الحقيقي قبل أن يتم توظيفك</>
              ) : (
                <>Experience Work Before You Get Hired</>
              )}
            </h2>

            <p className="text-[15.5px] sm:text-[17px] leading-[1.6] font-medium text-[#CBD8F0] mb-7 max-w-[490px]">
              {t('experience.subtitle')}
            </p>

            <Link
              to={ROUTES.internship}
              className="group inline-flex items-center gap-3 rounded-full bg-[#1CD6EC] hover:bg-[#12C5DB] ps-6 pe-3 py-3 text-[15px] font-bold text-white shadow-[0_12px_28px_-6px_rgba(28,214,236,0.45)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{t('hero.cta')}</span>
              <CircleArrowIcon
                circleFill="#0B1E46"
                arrowStroke="#22D3EE"
                isRtl={isRtl}
                className="size-7 transition-transform duration-200 group-hover:scale-105"
              />
            </Link>
          </div>

          {/* Right Animated Lightbulb Orbital Illustration */}
          <div className="lg:col-span-5 flex items-center justify-center reveal-on-scroll reveal-scale reveal-delay-200">
            <div className="relative flex size-[240px] sm:size-[270px] items-center justify-center" dir="ltr">
              {/* Spinning outer dashed ring with orbiting accent dots (preserves experience-circle-spin) */}
              <div
                aria-hidden="true"
                className="experience-circle-spin pointer-events-none absolute inset-0 rounded-full border border-dashed border-white/25"
              >
                <span className="experience-badge-counter absolute left-[10%] top-[14%] size-2.5 rounded-full bg-[#1CD6EC] shadow-[0_0_10px_#1CD6EC]" />
                <span className="experience-badge-counter absolute right-[10%] bottom-[16%] size-3 rounded-full bg-[#1CD6EC] shadow-[0_0_12px_#1CD6EC]" />
                <span className="experience-badge-counter absolute right-[8%] top-[24%] size-2 rounded-full bg-blue-300/60" />
              </div>

              {/* Inner solid cyan halo ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full border border-cyan-300/45 bg-[radial-gradient(circle,rgba(34,211,238,0.18)_0%,transparent_72%)]"
              />

              {/* Lightbulb + Cog SVG */}
              <ExperienceBulbIllustration className="relative z-10 w-[180px] h-[180px] sm:w-[205px] sm:h-[205px] drop-shadow-[0_14px_30px_rgba(28,214,236,0.28)] hero-photo-float" />
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Figma "Real Work, Real Skills" 2x2 Grid (node 45:685) */}
      <div className="mt-16 lg:mt-20">
        <div className="text-start mb-9 sm:mb-11 reveal-on-scroll">
          <h3 className="text-[28px] sm:text-[34px] lg:text-[38px] font-extrabold text-[#0B1A3B] leading-tight mb-2.5">
            {copy.work.title}
          </h3>
          <p className="text-[16px] sm:text-[18px] font-medium text-[#5A6B89]">
            {copy.work.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {workItems.map((item) => {
            const WorkIcon = item.icon
            return (
              <div
                key={item.num}
                className={`group relative rounded-[20px] rounded-tr-none rtl:rounded-tr-[20px] rtl:rounded-tl-none bg-white border border-[#E2EAF6] p-6 sm:p-7 flex items-start gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#BFD4F5] hover:shadow-[0_18px_36px_-14px_rgba(11,26,59,0.12)] reveal-on-scroll ${item.delayClass}`}
              >
                <CardCornerFold variant="light" pageBg="white" />

                <div
                  className={`size-14 rounded-2xl ${item.iconBg} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105`}
                >
                  <WorkIcon className="size-8" />
                </div>

                <div className="text-start flex-1 min-w-0">
                  <span className="inline-block text-[12px] font-extrabold tracking-wider text-[#0891B2] mb-1">
                    {item.num}
                  </span>
                  <h4 className="text-[18px] sm:text-[19px] font-extrabold text-[#0B1A3B] leading-snug mb-1.5 group-hover:text-[#1A47A6] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-[14px] leading-[1.6] font-medium text-[#5A6B89]">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
