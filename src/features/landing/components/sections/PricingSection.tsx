import React, { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import { formatPackagePrice } from '@/shared/constants/packages'
import {
  CardCornerFold,
  PricingCheckIcon,
  RocketOutlineIcon,
} from '@/features/landing/components/icons/LandingIcons'
import { LANDING_UI_COPY } from '@/features/landing/constants/landingCopy'

const PLAN_COURSES_ROUTES: Partial<Record<string, string>> = {
  '3m': ROUTES.courses3m,
  '6m': ROUTES.courses6m,
  '12m': ROUTES.courses12m,
}

export const PricingSection: React.FC = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const lang: 'en' | 'ar' = i18n.language?.startsWith('ar') ? 'ar' : 'en'
  const isRtl = lang === 'ar'
  const copy = LANDING_UI_COPY[lang]
  const [hoveredPlanId, setHoveredPlanId] = useState<string | null>(null)
  const activePlanId = hoveredPlanId ?? '6m'

  const plans = useMemo(
    () => [
      {
        id: '3m',
        name: t('pricing.plan3mName'),
        price: formatPackagePrice('3m', 'en-US').replace(/,/g, ''),
        unit: isRtl ? 'ج.م/شهرياً' : 'EGP/Month',
        features: [
          t('pricing.plan3mFeature1'),
          t('pricing.plan3mFeature2'),
          t('pricing.plan3mFeature3'),
        ],
        btnText: t('pricing.plan3mBtn'),
        isPopular: false,
      },
      {
        id: '6m',
        name: t('pricing.plan6mName'),
        price: formatPackagePrice('6m', 'en-US').replace(/,/g, ''),
        unit: isRtl ? 'ج.م/شهرياً' : 'EGP/Month',
        features: [
          t('pricing.plan6mFeature1'),
          t('pricing.plan6mFeature2'),
          t('pricing.plan6mFeature3'),
          t('pricing.plan6mFeature4'),
        ],
        btnText: t('pricing.plan3mBtn'),
        isPopular: true,
      },
      {
        id: '12m',
        name: t('pricing.plan12mName'),
        // Preserves actual one-time package price (same as onboarding)
        price: formatPackagePrice('12m', 'en-US'),
        unit: isRtl ? 'ج.م/للباقة' : 'EGP/Package',
        features: [
          t('pricing.plan12mFeature1'),
          t('pricing.plan12mFeature2'),
          t('pricing.plan12mFeature3'),
          t('pricing.plan12mFeature4'),
        ],
        btnText: t('pricing.plan12mBtn'),
        isPopular: false,
      },
    ],
    [t, isRtl, copy.pricing.startNow],
  )

  return (
    <section
      id="pricing"
      className="w-full max-w-[1240px] xl:max-w-[1280px] mx-auto px-4 sm:px-6 py-14 lg:py-20 select-none scroll-mt-28"
    >
      {/* Centered Figma Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 reveal-on-scroll">
        <div className="inline-flex items-center justify-center rounded-full bg-[#E3FAFD] border border-[#B9F0F8] px-4 py-1 text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#0891B2] mb-4">
          {copy.pricing.chip}
        </div>

        <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold text-[#0B1A3B] leading-tight mb-3.5">
          {t('pricing.title')}
        </h2>

        <p className="text-[16px] sm:text-[18px] text-[#5A6B89] font-medium leading-[1.6]">
          {t('pricing.subtitle')}
        </p>
      </div>

      {/* 3 Folded-Corner Pricing Cards matching Figma node 45:1472 with spotlight effect on any hovered card */}
      <div
        onMouseLeave={() => setHoveredPlanId(null)}
        className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-stretch pt-6"
      >
        {plans.map((plan, idx) => {
          const delayClass =
            idx === 0 ? 'reveal-delay-100' : idx === 1 ? 'reveal-delay-200' : 'reveal-delay-300'
          const coursesRoute = PLAN_COURSES_ROUTES[plan.id]
          const isPopular = plan.isPopular
          const isFeatured = activePlanId === plan.id
          const isDirectlyHovered = hoveredPlanId === plan.id

          return (
            /* Keep .reveal-on-scroll className 100% static so React re-renders never strip `.is-revealed` */
            <div key={plan.id} className={`reveal-on-scroll ${delayClass} h-full`}>
              {/* Stationary hover/focus target so pointer hit-box stays stable while the card scales/lifts */}
              <div
                onMouseEnter={() => setHoveredPlanId(plan.id)}
                onMouseLeave={() => setHoveredPlanId((prev) => (prev === plan.id ? null : prev))}
                onFocusCapture={() => setHoveredPlanId(plan.id)}
                onBlurCapture={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setHoveredPlanId((prev) => (prev === plan.id ? null : prev))
                  }
                }}
                className={`relative h-full flex ${isFeatured ? 'z-20' : 'z-10'}`}
              >
                <div
                  onClick={() => {
                    if (coursesRoute) navigate(coursesRoute)
                  }}
                  className={`group relative flex-1 flex flex-col justify-between rounded-[24px] rounded-tr-none rtl:rounded-tr-[24px] rtl:rounded-tl-none px-7 sm:px-8 py-9 sm:py-10 min-h-[456px] border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                    coursesRoute ? 'cursor-pointer' : ''
                  } ${
                    isFeatured
                      ? isDirectlyHovered
                        ? 'bg-[#0B2257] text-white border-[#1E4496] md:scale-[1.06] -translate-y-2.5 shadow-[0_32px_70px_-14px_rgba(11,34,87,0.52)]'
                        : 'bg-[#0B2257] text-white border-[#1E4496] md:scale-[1.04] md:-translate-y-1.5 shadow-[0_26px_60px_-14px_rgba(11,34,87,0.45)]'
                      : 'bg-white text-[#0B1A3B] border-[#E2EAF6] shadow-[0_12px_34px_-14px_rgba(11,26,59,0.1)] hover:border-[#BFD4F5]'
                  }`}
                >
                  {/* Smooth crossfading dark navy gradient surface matching Figma featured middle card */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-[24px] rounded-tr-none rtl:rounded-tr-[24px] rtl:rounded-tl-none bg-[linear-gradient(170deg,#0E2B6B_0%,#0B2257_56%,#08173D_100%)] transition-opacity duration-300 ${
                      isFeatured ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <CardCornerFold variant={isFeatured ? 'dark' : 'light'} pageBg="white" />

                  {/* Floating MOST POPULAR mint-cyan pill overlapping top edge of 6-Months plan */}
                  {isPopular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-30">
                      <span className="inline-block rounded-full bg-[#38E4CE] px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#091A3E] shadow-md whitespace-nowrap">
                        {t('pricing.popularBadge')}
                      </span>
                    </div>
                  )}

                  <div className="relative z-10 flex flex-col gap-6 w-full text-start">
                    {/* Rocket Icon Badge + Title */}
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`size-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                          isFeatured
                            ? 'bg-white text-[#0B2257]'
                            : 'bg-[#EEF4FF] text-[#1A47A6]'
                        }`}
                      >
                        <RocketOutlineIcon className="size-5" />
                      </div>
                      <h3
                        className={`text-[21px] font-extrabold leading-none transition-colors duration-300 ${
                          isFeatured ? 'text-white' : 'text-[#0B1A3B]'
                        }`}
                      >
                        {plan.name}
                      </h3>
                    </div>

                    {/* Price Row */}
                    <div className="pt-1">
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <span
                          className={`text-[36px] sm:text-[42px] font-extrabold tracking-tight leading-none transition-colors duration-300 ${
                            isFeatured ? 'text-white' : 'text-[#1A47A6]'
                          }`}
                        >
                          {plan.price}
                        </span>
                        <span
                          className={`text-[14px] font-semibold transition-colors duration-300 ${
                            isFeatured ? 'text-[#A8C1EB]' : 'text-[#7A8BA8]'
                          }`}
                        >
                          {plan.unit}
                        </span>
                      </div>
                      <div
                        className={`mt-5 h-px w-full transition-colors duration-300 ${
                          isFeatured ? 'bg-white/15' : 'bg-[#E8EFF9]'
                        }`}
                      />
                    </div>

                    {/* Features List */}
                    <ul className="flex flex-col gap-3.5 w-full">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3">
                          <PricingCheckIcon darkCard={isFeatured} />
                          <span
                            className={`text-[14.5px] font-medium leading-snug transition-colors duration-300 ${
                              isFeatured ? 'text-[#E8F0FE]' : 'text-[#475569]'
                            }`}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <div className="relative z-10 pt-8 w-full mt-auto">
                    {coursesRoute ? (
                      <Link
                        to={coursesRoute}
                        onClick={(e) => e.stopPropagation()}
                        className={`w-full h-[50px] rounded-xl font-bold text-[15px] flex items-center justify-center transition-all duration-300 active:scale-[0.98] ${
                          isFeatured
                            ? 'bg-white text-[#0B1E46] hover:bg-[#EAF1FD] shadow-lg'
                            : 'bg-white border-[1.5px] border-[#0B1E46] text-[#0B1E46] hover:bg-[#0B1E46] hover:text-white'
                        }`}
                      >
                        {isFeatured ? copy.pricing.startNow : plan.btnText}
                      </Link>
                    ) : (
                      <a
                        href={`#plan-${plan.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className={`w-full h-[50px] rounded-xl font-bold text-[15px] flex items-center justify-center transition-all duration-300 active:scale-[0.98] ${
                          isFeatured
                            ? 'bg-white text-[#0B1E46] hover:bg-[#EAF1FD] shadow-lg'
                            : 'bg-white border-[1.5px] border-[#0B1E46] text-[#0B1E46] hover:bg-[#0B1E46] hover:text-white'
                        }`}
                      >
                        {isFeatured ? copy.pricing.startNow : plan.btnText}
                      </a>
                    )}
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

export default PricingSection
