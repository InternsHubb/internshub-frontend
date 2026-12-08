import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Globe, Check, Menu, X } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { isUserDataComplete, useAuth } from '@/shared/auth'
import { InternsHubLogoMark } from '@/features/landing/components/icons/LandingIcons'
import { LANDING_UI_COPY } from '@/features/landing/constants/landingCopy'

type PublicNavItemId = 'home' | 'internship' | 'recruitment' | 'pricing' | 'about' | 'contact'

interface LandingNavbarProps {
  activeSection?: PublicNavItemId
  containerClassName?: string
}

type NavItem =
  | { id: 'home'; kind: 'home'; to: string; label: string }
  | { id: 'internship'; kind: 'route'; to: string; label: string }
  | {
      id: 'recruitment' | 'pricing' | 'about' | 'contact'
      kind: 'section'
      hash: string
      to: string
      label: string
    }

const HOME_SECTION_LANDMARKS: ReadonlyArray<{ navId: PublicNavItemId; selectors: readonly string[] }> = [
  { navId: 'recruitment', selectors: ['#recruitment'] },
  { navId: 'pricing', selectors: ['#pricing'] },
  { navId: 'about', selectors: ['#about', '#about-video'] },
  { navId: 'contact', selectors: ['#contact'] },
]

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function hashToNavItem(hash: string): PublicNavItemId | null {
  switch (hash.toLowerCase()) {
    case '#recruitment':
      return 'recruitment'
    case '#pricing':
      return 'pricing'
    case '#about':
    case '#about-video':
      return 'about'
    case '#contact':
      return 'contact'
    default:
      return null
  }
}

export const LandingNavbar: React.FC<LandingNavbarProps> = ({
  activeSection,
  containerClassName = 'max-w-[1440px] mx-auto px-4 sm:px-8 xl:px-[120px]',
}) => {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const { status, signOut, user } = useAuth()
  const isSignedIn = status !== 'anonymous'
  const isDataComplete = isSignedIn && isUserDataComplete(user)
  const accountDestination = isDataComplete ? ROUTES.dashboard : ROUTES.onboarding

  const currentLang: 'en' | 'ar' = i18n.language?.startsWith('ar') ? 'ar' : 'en'
  const copy = LANDING_UI_COPY[currentLang]
  const isHome = location.pathname === ROUTES.home

  const headerRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const langMenuRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Partial<Record<PublicNavItemId, HTMLAnchorElement | null>>>({})
  const programmaticScrollLockRef = useRef<{ id: PublicNavItemId; until: number } | null>(null)
  const prevPathnameRef = useRef<string>(location.pathname)

  const [homeActiveSection, setHomeActiveSection] = useState<PublicNavItemId>(() => {
    if (isHome) {
      return hashToNavItem(location.hash) ?? activeSection ?? 'home'
    }
    return activeSection ?? 'home'
  })
  const [scrolled, setScrolled] = useState(false)
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const resolvedActiveItem: PublicNavItemId = isHome
    ? homeActiveSection
    : activeSection ?? 'home'

  const navItems: ReadonlyArray<NavItem> = useMemo(
    () => [
      { id: 'home', kind: 'home', to: ROUTES.home, label: t('nav.home', copy.nav.home) },
      { id: 'internship', kind: 'route', to: ROUTES.internship, label: t('nav.internship', copy.nav.internship) },
      { id: 'recruitment', kind: 'section', hash: '#recruitment', to: `${ROUTES.home}#recruitment`, label: t('nav.recruitment', copy.nav.recruitment) },
      { id: 'pricing', kind: 'section', hash: '#pricing', to: `${ROUTES.home}#pricing`, label: t('nav.pricing', copy.nav.pricing) },
      { id: 'about', kind: 'section', hash: '#about', to: `${ROUTES.home}#about`, label: t('nav.about', copy.nav.about) },
      { id: 'contact', kind: 'section', hash: '#contact', to: `${ROUTES.home}#contact`, label: t('nav.contact', copy.nav.contact) },
    ],
    [t, copy.nav],
  )

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false)
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const getHeaderOffset = useCallback(() => {
    const h = headerRef.current?.getBoundingClientRect().height ?? 88
    return h + 12
  }, [])

  const findSectionElement = (navId: PublicNavItemId): HTMLElement | null => {
    const entry = HOME_SECTION_LANDMARKS.find((item) => item.navId === navId)
    if (!entry) return null
    for (const sel of entry.selectors) {
      const el = document.querySelector<HTMLElement>(sel)
      if (el) return el
    }
    return null
  }

  const scrollToHomeSection = useCallback(
    (navId: PublicNavItemId, behavior: ScrollBehavior): boolean => {
      const el = findSectionElement(navId)
      if (!el) return false
      if (navId === 'contact') {
        const footerTop = el.getBoundingClientRect().top + window.scrollY - getHeaderOffset()
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
        window.scrollTo({ top: Math.min(footerTop, maxScroll), behavior })
        return true
      }
      const targetTop = Math.max(0, el.getBoundingClientRect().top + window.scrollY - getHeaderOffset())
      window.scrollTo({ top: targetTop, behavior })
      return true
    },
    [getHeaderOffset],
  )

  useEffect(() => {
    const cameFromOtherRoute = prevPathnameRef.current !== location.pathname
    prevPathnameRef.current = location.pathname

    if (location.pathname !== ROUTES.home) {
      programmaticScrollLockRef.current = null
      return
    }

    const hashTarget = hashToNavItem(location.hash)
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth'

    if (hashTarget) {
      setHomeActiveSection(hashTarget)
      programmaticScrollLockRef.current = {
        id: hashTarget,
        until: performance.now() + 1400,
      }
      let cancelled = false
      let attempts = 0
      const timers: number[] = []
      const targetBehavior: ScrollBehavior = cameFromOtherRoute ? 'auto' : behavior

      const tryScroll = () => {
        if (cancelled) return
        const found = scrollToHomeSection(hashTarget, targetBehavior)
        if (!found && attempts < 25) {
          attempts += 1
          timers.push(window.setTimeout(tryScroll, 40))
        }
      }

      const rafId = window.requestAnimationFrame(() => {
        tryScroll()
        if (cameFromOtherRoute) {
          for (const delay of [90, 220, 400]) {
            timers.push(
              window.setTimeout(() => {
                if (!cancelled) scrollToHomeSection(hashTarget, 'auto')
              }, delay),
            )
          }
        }
      })

      return () => {
        cancelled = true
        window.cancelAnimationFrame(rafId)
        timers.forEach((id) => window.clearTimeout(id))
      }
    }

    setHomeActiveSection('home')
    programmaticScrollLockRef.current = {
      id: 'home',
      until: performance.now() + 1300,
    }
    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo({
        top: 0,
        behavior: cameFromOtherRoute ? 'auto' : behavior,
      })
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [location.pathname, location.hash, location.key, scrollToHomeSection])

  useEffect(() => {
    if (!isHome) return

    let ticking = false

    const computeActiveFromScroll = () => {
      ticking = false
      const lock = programmaticScrollLockRef.current
      if (lock && performance.now() < lock.until) return
      if (lock) programmaticScrollLockRef.current = null

      const scrollY = window.scrollY
      if (scrollY < 80) {
        setHomeActiveSection((prev) => (prev === 'home' ? prev : 'home'))
        return
      }

      const docHeight = document.documentElement.scrollHeight
      if (window.innerHeight + scrollY >= docHeight - 72) {
        setHomeActiveSection((prev) => (prev === 'contact' ? prev : 'contact'))
        return
      }

      const activationY = scrollY + getHeaderOffset() + Math.min(220, window.innerHeight * 0.26)
      let matched: PublicNavItemId = 'home'
      for (const landmark of HOME_SECTION_LANDMARKS) {
        const el = findSectionElement(landmark.navId)
        if (!el) continue
        const top = el.getBoundingClientRect().top + scrollY
        if (top <= activationY) matched = landmark.navId
      }
      setHomeActiveSection((prev) => (prev === matched ? prev : matched))
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(computeActiveFromScroll)
      }
    }

    const releaseProgrammaticLock = () => {
      programmaticScrollLockRef.current = null
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    window.addEventListener('wheel', releaseProgrammaticLock, { passive: true })
    window.addEventListener('touchmove', releaseProgrammaticLock, { passive: true })
    computeActiveFromScroll()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('wheel', releaseProgrammaticLock)
      window.removeEventListener('touchmove', releaseProgrammaticLock)
    }
  }, [isHome, getHeaderOffset])

  // Gliding blue pill geometry for active desktop navigation link
  const [pillGeometry, setPillGeometry] = useState<{
    left: number
    width: number
    ready: boolean
    animate: boolean
  }>({ left: 0, width: 0, ready: false, animate: false })
  const prevLangForPillRef = useRef(i18n.language)

  const updatePillGeometry = useCallback(
    (allowAnimate: boolean) => {
      const navEl = navRef.current
      const activeEl = itemRefs.current[resolvedActiveItem]
      if (!navEl || !activeEl) return
      const left = activeEl.offsetLeft
      const width = activeEl.offsetWidth
      if (width <= 0) return

      setPillGeometry((prev) => {
        if (prev.ready && prev.left === left && prev.width === width && prev.animate === allowAnimate) {
          return prev
        }
        return {
          left,
          width,
          ready: true,
          animate: prev.ready && allowAnimate && !prefersReducedMotion(),
        }
      })
    },
    [resolvedActiveItem],
  )

  useLayoutEffect(() => {
    const langChanged = prevLangForPillRef.current !== i18n.language
    prevLangForPillRef.current = i18n.language
    updatePillGeometry(!langChanged)
  }, [resolvedActiveItem, i18n.language, navItems, updatePillGeometry])

  useEffect(() => {
    const navEl = navRef.current
    if (!navEl || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => updatePillGeometry(false))
    ro.observe(navEl)
    Object.values(itemRefs.current).forEach((el) => {
      if (el) ro.observe(el)
    })
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => updatePillGeometry(false)).catch(() => {})
    }
    return () => ro.disconnect()
  }, [navItems, updatePillGeometry])

  const handleHomeOrLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false)
    if (isHome) {
      event.preventDefault()
      setHomeActiveSection('home')
      programmaticScrollLockRef.current = { id: 'home', until: performance.now() + 800 }
      if (location.hash) {
        navigate(ROUTES.home)
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
      }
    }
  }

  const handleInternshipClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileMenuOpen(false)
    if (location.pathname === ROUTES.internship) {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    }
  }

  const handleSectionItemClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    navId: PublicNavItemId,
    hash: string,
  ) => {
    event.preventDefault()
    setMobileMenuOpen(false)
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth'

    if (isHome) {
      setHomeActiveSection(navId)
      programmaticScrollLockRef.current = { id: navId, until: performance.now() + 900 }
      if (location.hash !== hash) {
        navigate({ pathname: ROUTES.home, hash })
      } else {
        scrollToHomeSection(navId, behavior)
      }
      return
    }
    navigate({ pathname: ROUTES.home, hash })
  }

  const selectLanguage = (lang: 'en' | 'ar') => {
    setLangMenuOpen(false)
    if (currentLang !== lang) i18n.changeLanguage(lang)
  }

  const handleSignOut = () => {
    setMobileMenuOpen(false)
    signOut()
    navigate(ROUTES.home, { replace: true })
  }

  return (
    <header
      ref={headerRef}
      className={`euveka-nav-enter sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? 'border-b border-[#E3ECF8] bg-white/95 backdrop-blur-lg shadow-[0_8px_28px_-12px_rgba(11,26,59,0.12)]'
          : 'border-b border-transparent bg-white'
      }`}
    >
      <div className={containerClassName}>
        <div className="flex h-[76px] lg:h-[91px] items-center justify-between gap-3 xl:gap-6">
          {/* Far Left: Existing InternsHub Emblem + Wordmark restyled to Navy/Royal Blue */}
          <div className="flex shrink-0 items-center">
            <Link
              to={ROUTES.home}
              onClick={handleHomeOrLogoClick}
              aria-label={t('nav.homeLabel')}
              dir="ltr"
              className="group inline-flex items-center gap-2.5 rounded-xl py-1 pe-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
            >
              <InternsHubLogoMark className="h-[38px] w-[35px] sm:h-[40px] sm:w-[40px] shrink-0 transition-transform duration-200 group-hover:scale-[1.04]" />
              <span className="font-sans text-[22px] sm:text-[24px] font-extrabold tracking-[-0.03em] text-[#0B1A3B]">
                Interns<span className="text-[#1D4ED8]">Hub</span>
              </span>
            </Link>
          </div>

          {/* Center (Desktop): Flat Figma navigation links matching node 45:10 */}
          <nav
            ref={navRef}
            aria-label="Main Navigation"
            className="relative hidden lg:flex items-center gap-5 xl:gap-8"
          >
            {pillGeometry.ready && (
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${pillGeometry.left}px, 0, 0)`,
                  width: `${pillGeometry.width}px`,
                }}
                className={`pointer-events-none absolute left-0 bottom-0 h-[2px] rounded-full bg-[#1D4ED8] ${
                  pillGeometry.animate
                    ? 'transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
                    : ''
                }`}
              />
            )}

            {navItems.map((item) => {
              const isActive = resolvedActiveItem === item.id
              const fallbackActive =
                isActive && !pillGeometry.ready
                  ? 'after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-[#1D4ED8]'
                  : ''
              const itemClassName = `relative z-10 inline-flex items-center justify-center whitespace-nowrap px-1 py-2 text-[14.5px] xl:text-[15px] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-md ${fallbackActive} ${
                isActive
                  ? 'font-bold text-[#1D4ED8]'
                  : 'font-medium text-[#475569] hover:text-[#0B1A3B]'
              }`

              if (item.kind === 'home') {
                return (
                  <Link
                    key={item.id}
                    ref={(el) => {
                      itemRefs.current[item.id] = el
                    }}
                    to={item.to}
                    onClick={handleHomeOrLogoClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={itemClassName}
                  >
                    {item.label}
                  </Link>
                )
              }

              if (item.kind === 'route') {
                return (
                  <Link
                    key={item.id}
                    ref={(el) => {
                      itemRefs.current[item.id] = el
                    }}
                    to={item.to}
                    onClick={handleInternshipClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={itemClassName}
                  >
                    {item.label}
                  </Link>
                )
              }

              return (
                <Link
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[item.id] = el
                  }}
                  to={item.to}
                  onClick={(e) => handleSectionItemClick(e, item.id, item.hash)}
                  aria-current={isActive ? 'location' : undefined}
                  className={itemClassName}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          {/* Far Right (Desktop): Subtle Language Selector + Log In + Rounded-Rect Sign Up Free (node 45:17 / 119:20) */}
          <div className="hidden lg:flex shrink-0 items-center gap-3.5 xl:gap-5">
            <div ref={langMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={langMenuOpen}
                aria-label={t('nav.languageSelector', 'Select language')}
                className="inline-flex h-[38px] items-center gap-1.5 rounded-[12px] border border-[#E2EAF6] bg-white px-2.5 text-[13px] font-medium text-[#475569] transition-all duration-150 hover:border-[#BFD4F5] hover:bg-[#F5F9FE] hover:text-[#0B1A3B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer"
              >
                <Globe className="size-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <span className="leading-none">{t('nav.toggleLanguage')}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`size-3.5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="menu"
                  aria-label={t('nav.languageSelector', 'Select language')}
                  className="absolute end-0 mt-2 w-40 origin-top-end rounded-2xl border border-[#DCE7F8] bg-white p-1.5 shadow-[0_14px_34px_-8px_rgba(11,26,59,0.18)] backdrop-blur-md z-50"
                >
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={currentLang === 'en'}
                    onClick={() => selectLanguage('en')}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                      currentLang === 'en'
                        ? 'bg-[#EEF4FD] text-[#1D4ED8]'
                        : 'text-[#334155] hover:bg-[#F5F9FF] hover:text-[#1D4ED8]'
                    }`}
                  >
                    <span dir="ltr">English</span>
                    {currentLang === 'en' && <Check className="size-3.5 text-[#1D4ED8]" aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={currentLang === 'ar'}
                    onClick={() => selectLanguage('ar')}
                    className={`mt-0.5 flex w-full items-center justify-between rounded-xl px-3 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                      currentLang === 'ar'
                        ? 'bg-[#EEF4FD] text-[#1D4ED8]'
                        : 'text-[#334155] hover:bg-[#F5F9FF] hover:text-[#1D4ED8]'
                    }`}
                  >
                    <span dir="rtl">العربية</span>
                    {currentLang === 'ar' && <Check className="size-3.5 text-[#1D4ED8]" aria-hidden="true" />}
                  </button>
                </div>
              )}
            </div>

            {isSignedIn ? (
              <>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="whitespace-nowrap rounded-[12px] px-2.5 py-2 text-[15px] font-medium text-[#0B1A3B] transition-colors hover:text-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer"
                >
                  {t('nav.signOut')}
                </button>
                <Link
                  to={accountDestination}
                  className="inline-flex h-[47px] min-w-[138px] whitespace-nowrap items-center justify-center rounded-[14px] bg-[#0B2253] px-6 text-[15px] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(11,34,83,0.32)] transition-all duration-200 hover:bg-[#13316E] hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  {isDataComplete ? t('nav.dashboard') : t('nav.account')}
                </Link>
              </>
            ) : (
              <>
                <Link
                  to={ROUTES.login}
                  className="whitespace-nowrap rounded-[12px] px-2 py-2 text-[15px] font-medium text-[#0B1A3B] transition-colors hover:text-[#1D4ED8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to={ROUTES.register}
                  className="inline-flex h-[47px] min-w-[138px] whitespace-nowrap items-center justify-center rounded-[14px] bg-[#0B2253] px-6 text-[15px] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(11,34,83,0.32)] transition-all duration-200 hover:bg-[#13316E] hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  {t('nav.signUp')}
                </Link>
              </>
            )}
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => selectLanguage(currentLang === 'en' ? 'ar' : 'en')}
              aria-label={t('nav.languageSelector', 'Select language')}
              className="inline-flex h-9 items-center gap-1.5 rounded-[12px] border border-[#DCE7F8] bg-white px-3 text-xs font-semibold text-[#0B1A3B]"
            >
              <Globe className="size-3.5 text-[#1D4ED8]" aria-hidden="true" />
              <span>{t('nav.toggleLanguage')}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle Menu"
              className="inline-flex size-10 items-center justify-center rounded-[12px] border border-[#DCE7F8] bg-white text-[#0B1A3B] transition-colors hover:bg-[#F4F8FE]"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E3ECF8] bg-white px-4 pb-6 pt-3 shadow-xl">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = resolvedActiveItem === item.id
              const mobileCls = `rounded-xl px-4 py-2.5 text-[15px] font-semibold transition-colors ${
                isActive
                  ? 'bg-[#EDF4FD] text-[#1D4ED8]'
                  : 'text-[#334155] hover:bg-[#F5F9FF] hover:text-[#0B1A3B]'
              }`

              if (item.kind === 'home') {
                return (
                  <Link key={item.id} to={item.to} onClick={handleHomeOrLogoClick} className={mobileCls}>
                    {item.label}
                  </Link>
                )
              }
              if (item.kind === 'route') {
                return (
                  <Link key={item.id} to={item.to} onClick={handleInternshipClick} className={mobileCls}>
                    {item.label}
                  </Link>
                )
              }
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  onClick={(e) => handleSectionItemClick(e, item.id, item.hash)}
                  className={mobileCls}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E6EEF9] pt-4">
            {isSignedIn ? (
              <>
                <Link
                  to={accountDestination}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-[46px] items-center justify-center rounded-[14px] bg-[#0B2253] px-6 text-sm font-semibold text-white"
                >
                  {isDataComplete ? t('nav.dashboard') : t('nav.account')}
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex h-[46px] items-center justify-center rounded-[14px] border border-[#DCE7F8] text-sm font-semibold text-[#0B1A3B]"
                >
                  {t('nav.signOut')}
                </button>
              </>
            ) : (
              <>
                <Link
                  to={ROUTES.register}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-[46px] items-center justify-center rounded-[14px] bg-[#0B2253] px-6 text-sm font-semibold text-white"
                >
                  {t('nav.signUp')}
                </Link>
                <Link
                  to={ROUTES.login}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-[46px] items-center justify-center rounded-[14px] border border-[#DCE7F8] text-sm font-semibold text-[#0B1A3B]"
                >
                  {t('nav.login')}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default LandingNavbar
