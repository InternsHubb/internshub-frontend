import React, { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/routes'
import { useScrollReveal } from '@/shared/hooks/useScrollReveal'
import { FooterSocialIcon, InternsHubLogoMark } from '@/features/landing/components/icons/LandingIcons'
import { LANDING_UI_COPY } from '@/features/landing/constants/landingCopy'

interface LandingFooterProps {
  onSubscribe?: (email: string) => void
}

interface FooterColumn {
  titleKey: string
  links: ReadonlyArray<{ labelKey: string; href: string }>
}

const FOOTER_COLUMNS: ReadonlyArray<FooterColumn> = [
  {
    titleKey: 'footer.colCompany',
    links: [
      { labelKey: 'footer.linkAbout', href: '/#about' },
      { labelKey: 'footer.linkBlog', href: '#blog' },
      { labelKey: 'footer.linkCareers', href: '#careers' },
      { labelKey: 'footer.linkPartners', href: '#partners' },
    ],
  },
  {
    titleKey: 'footer.colCourses',
    links: [
      { labelKey: 'footer.linkAllCourses', href: '#courses' },
      { labelKey: 'footer.linkLearningPaths', href: '#journey' },
      { labelKey: 'footer.linkInstructors', href: '#mentorship' },
    ],
  },
  {
    titleKey: 'footer.colSupport',
    links: [
      { labelKey: 'footer.linkHelp', href: '#help' },
      { labelKey: 'footer.linkFaq', href: '#faq' },
      { labelKey: 'footer.linkContact', href: '#contact' },
    ],
  },
]

const SOCIAL_LINKS: ReadonlyArray<{
  label: string
  platform: 'linkedin' | 'twitter' | 'instagram' | 'facebook'
  href: string
}> = [
  { label: 'LinkedIn', platform: 'linkedin', href: 'https://linkedin.com' },
  { label: 'Twitter', platform: 'twitter', href: 'https://twitter.com' },
  { label: 'Instagram', platform: 'instagram', href: 'https://instagram.com' },
  { label: 'Facebook', platform: 'facebook', href: 'https://facebook.com' },
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function LandingNewsletterCard({ onSubscribe }: LandingFooterProps) {
  const { t, i18n } = useTranslation()
  const lang: 'en' | 'ar' = i18n.language?.startsWith('ar') ? 'ar' : 'en'
  const copy = LANDING_UI_COPY[lang]
  const inputId = useId()
  const errorId = useId()
  const [email, setEmail] = useState('')
  const [isInvalid, setIsInvalid] = useState(false)
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = email.trim()
    if (!EMAIL_PATTERN.test(value)) {
      setIsInvalid(true)
      setSubscribed(false)
      return
    }
    setIsInvalid(false)
    setSubscribed(true)
    onSubscribe?.(value)
  }

  return (
    <div className="relative flex w-full flex-col gap-3.5 rounded-[24px] border border-[#E5EDF8] bg-white p-6 sm:p-7 shadow-[0_18px_45px_-14px_rgba(11,26,59,0.09)] xl:w-[376px] xl:shrink-0">
      <p className="text-[22px] leading-[30px] font-bold text-[#0B1A3B]">
        {copy.footer.newsletterTitle}
      </p>
      <p className="text-[13.5px] leading-[22px] font-medium text-[#5A6B89]">
        {copy.footer.newsletterBody}
      </p>

      <form noValidate onSubmit={handleSubmit} className="pt-1">
        <label htmlFor={inputId} className="sr-only">
          {t('footer.newsletterEmailLabel')}
        </label>
        <div
          className={`flex items-center gap-2 rounded-[14px] border bg-[#F8FAFD] p-1.5 ps-4 transition-colors focus-within:border-[#1A47A6] ${
            isInvalid ? 'border-rose-400' : 'border-[#DCE6F5]'
          }`}
        >
          <input
            id={inputId}
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (isInvalid) setIsInvalid(false)
              if (subscribed) setSubscribed(false)
            }}
            placeholder={t('footer.newsletterPlaceholder')}
            aria-invalid={isInvalid}
            aria-describedby={isInvalid ? errorId : undefined}
            className="min-w-0 flex-1 bg-transparent text-sm font-medium text-[#0B1A3B] placeholder:text-[#7D8DA8] focus:outline-none rtl:text-right rtl:placeholder:text-right"
          />
          <button
            type="submit"
            className="shrink-0 rounded-[10px] bg-[#0B1E46] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#143373] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 cursor-pointer"
          >
            {copy.footer.newsletterCta}
          </button>
        </div>
        {isInvalid && (
          <p id={errorId} role="alert" className="mt-2 ps-2 text-[12.5px] font-medium text-rose-600">
            {t('footer.newsletterInvalidEmail')}
          </p>
        )}
        {subscribed && !isInvalid && (
          <p role="status" className="mt-2 ps-2 text-[12.5px] font-semibold text-[#0891B2]">
            {lang === 'ar' ? 'تم تسجيل بريدك بنجاح!' : 'You are subscribed!'}
          </p>
        )}
      </form>
    </div>
  )
}

export const LandingFooter: React.FC<LandingFooterProps> = ({ onSubscribe }) => {
  const { t, i18n } = useTranslation()
  useScrollReveal()
  const lang: 'en' | 'ar' = i18n.language?.startsWith('ar') ? 'ar' : 'en'
  const copy = LANDING_UI_COPY[lang]
  const currentYear = new Date().getFullYear()

  const handleBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname !== ROUTES.home) return
    event.preventDefault()
    if (window.location.hash) window.history.pushState(null, '', ROUTES.home)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      id="contact"
      className="relative w-full border-t border-[#E6EEF9] bg-[#F7FAFE] text-[#0B1A3B] scroll-mt-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 xl:px-[120px] pt-14 pb-10">
        <div className="flex flex-col gap-10 pb-12 xl:flex-row xl:items-start xl:justify-between">
          {/* Brand + Description + Social Icons */}
          <div className="flex flex-col gap-4 lg:w-[280px] lg:shrink-0 reveal-on-scroll">
            <Link
              to={ROUTES.home}
              onClick={handleBrandClick}
              dir="ltr"
              className="group inline-flex w-fit items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <InternsHubLogoMark className="size-10 shrink-0 transition-transform duration-200 group-hover:scale-[1.04]" />
              <span className="font-sans text-[23px] font-extrabold tracking-[-0.03em] text-[#0B1A3B]">
                Interns<span className="text-[#1D4ED8]">Hub</span>
              </span>
            </Link>

            <p className="text-[14.5px] leading-[24px] font-medium text-[#5A6B89]">
              {copy.footer.description}
            </p>

            <ul aria-label={t('footer.socialLabel')} className="mt-1 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex size-[38px] items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#1A47A6] shadow-[0_2px_6px_rgba(11,26,59,0.04)] transition-all hover:border-[#1A47A6] hover:bg-[#1A47A6] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <FooterSocialIcon platform={social.platform} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:flex lg:gap-12 xl:gap-14 reveal-on-scroll reveal-delay-100">
            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.titleKey} aria-label={t(column.titleKey)} className="flex flex-col gap-4 lg:min-w-[120px]">
                <p className="text-[16px] leading-6 font-bold text-[#0B1A3B]">
                  {t(column.titleKey)}
                </p>
                <ul className="flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.labelKey}>
                      <a
                        href={link.href}
                        className="text-[14.5px] leading-6 font-medium text-[#5A6B89] transition-colors hover:text-[#1D4ED8] focus:outline-none focus-visible:text-[#1D4ED8] focus-visible:underline"
                      >
                        {t(link.labelKey)}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Newsletter Card */}
          <div className="reveal-on-scroll reveal-scale reveal-delay-200">
            <LandingNewsletterCard onSubscribe={onSubscribe} />
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-[#E2EAF6] pt-7 reveal-on-scroll reveal-delay-150">
          <p className="text-[13.5px] leading-6 font-medium text-[#7A8BA8]">
            © {currentYear} {copy.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default LandingFooter
