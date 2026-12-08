import React, { useRef, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  CardCornerFold,
  QuoteMarksIcon,
  StarRatingIcon,
} from '@/features/landing/components/icons/LandingIcons'
import { LANDING_UI_COPY } from '@/features/landing/constants/landingCopy'

export const TestimonialsSection: React.FC = () => {
  const { t, i18n } = useTranslation()
  const lang: 'en' | 'ar' = i18n.language?.startsWith('ar') ? 'ar' : 'en'
  const isRtl = lang === 'ar'
  const copy = LANDING_UI_COPY[lang]
  const containerRef = useRef<HTMLDivElement>(null)
  const animFrameRef = useRef<number | null>(null)
  const cachedRectRef = useRef<{ left: number; width: number } | null>(null)

  const reviewList = useMemo(
    () => [
      {
        id: 'rev-1',
        name: isRtl ? 'لينا س.' : 'Lina S.',
        role: isRtl ? 'متدربة تسويق' : 'Marketing Intern',
        quote: t('testimonials.quote1'),
        avatar: '/images/testimonial-avatar-lina.webp',
      },
      {
        id: 'rev-2',
        name: isRtl ? 'لينا س.' : 'Lina S.',
        role: isRtl ? 'متدربة تسويق' : 'Marketing Intern',
        quote: t('testimonials.quote2'),
        avatar: '/images/testimonial-avatar-lina.webp',
      },
      {
        id: 'rev-3',
        name: isRtl ? 'لينا س.' : 'Lina S.',
        role: isRtl ? 'متدربة تسويق' : 'Marketing Intern',
        quote: t('testimonials.quote3'),
        avatar: '/images/testimonial-avatar-lina.webp',
      },
      {
        id: 'rev-4',
        name: isRtl ? 'لينا س.' : 'Lina S.',
        role: isRtl ? 'متدربة تسويق' : 'Marketing Intern',
        quote: t('testimonials.quote4'),
        avatar: '/images/testimonial-avatar-lina.webp',
      },
      {
        id: 'rev-5',
        name: isRtl ? 'لينا س.' : 'Lina S.',
        role: isRtl ? 'متدربة تسويق' : 'Marketing Intern',
        quote: t('testimonials.quote5'),
        avatar: '/images/testimonial-avatar-lina.webp',
      },
      {
        id: 'rev-6',
        name: isRtl ? 'لينا س.' : 'Lina S.',
        role: isRtl ? 'متدربة تسويق' : 'Marketing Intern',
        quote: t('testimonials.quote1'),
        avatar: '/images/testimonial-avatar-lina.webp',
      },
      {
        id: 'rev-7',
        name: isRtl ? 'لينا س.' : 'Lina S.',
        role: isRtl ? 'متدربة تسويق' : 'Marketing Intern',
        quote: t('testimonials.quote2'),
        avatar: '/images/testimonial-avatar-lina.webp',
      },
      {
        id: 'rev-8',
        name: isRtl ? 'لينا س.' : 'Lina S.',
        role: isRtl ? 'متدربة تسويق' : 'Marketing Intern',
        quote: t('testimonials.quote3'),
        avatar: '/images/testimonial-avatar-lina.webp',
      },
    ],
    [isRtl, t],
  )

  const stopScroll = () => {
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current)
      animFrameRef.current = null
    }
  }

  const startScroll = (dir: 'left' | 'right', speed = 3.5) => {
    stopScroll()
    const step = () => {
      if (containerRef.current) {
        const delta = dir === 'right' ? speed : -speed
        containerRef.current.scrollLeft += delta
      }
      animFrameRef.current = requestAnimationFrame(step)
    }
    animFrameRef.current = requestAnimationFrame(step)
  }

  const scrollByStep = (dir: 'left' | 'right') => {
    if (containerRef.current) {
      const cardWidth = 390
      containerRef.current.scrollBy({
        left: dir === 'right' ? cardWidth : -cardWidth,
        behavior: 'smooth',
      })
    }
  }

  const handleMouseEnter = () => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      cachedRectRef.current = { left: rect.left, width: rect.width }
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cachedRectRef.current && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      cachedRectRef.current = { left: rect.left, width: rect.width }
    }
    if (!cachedRectRef.current) return
    const { left, width } = cachedRectRef.current
    const x = e.clientX - left

    if (x > width * 0.78) {
      startScroll('right', 3.5)
    } else if (x < width * 0.22) {
      startScroll('left', 3.5)
    } else {
      stopScroll()
    }
  }

  const handleMouseLeave = () => {
    cachedRectRef.current = null
    stopScroll()
  }

  useEffect(() => {
    return () => stopScroll()
  }, [])

  return (
    <section className="w-full max-w-[1240px] xl:max-w-[1280px] mx-auto px-4 sm:px-6 py-14 lg:py-20 select-none">
      {/* Centered Figma Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 reveal-on-scroll">
        <div className="inline-flex items-center justify-center rounded-full bg-[#E3FAFD] border border-[#B9F0F8] px-4 py-1 text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#0891B2] mb-4">
          {copy.testimonials.chip}
        </div>

        <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold text-[#0B1A3B] leading-tight mb-3.5">
          {t('testimonials.title')}
        </h2>

        <p className="text-[16px] sm:text-[18px] text-[#5A6B89] font-medium leading-[1.6]">
          {t('testimonials.subtitle')}
        </p>
      </div>

      {/* Preserved Hover-Scrolling Carousel */}
      <div className="relative w-full group reveal-on-scroll reveal-delay-150">
        <div className="pointer-events-none absolute inset-y-0 start-0 w-10 sm:w-14 bg-gradient-to-r from-white via-white/80 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 end-0 w-10 sm:w-14 bg-gradient-to-l from-white via-white/80 to-transparent z-10" />

        <button
          type="button"
          onClick={() => scrollByStep('left')}
          onMouseEnter={() => startScroll('left', 4)}
          onMouseLeave={stopScroll}
          className="absolute start-1 sm:start-2 top-1/2 -translate-y-1/2 z-20 size-10 rounded-full bg-white shadow-[0_6px_18px_rgba(11,26,59,0.12)] border border-[#DCE6F5] flex items-center justify-center text-[#0B1A3B] hover:bg-[#0B1E46] hover:text-white transition-all duration-200 active:scale-95 opacity-85 hover:opacity-100 cursor-pointer"
          aria-label="Previous comments"
        >
          <ChevronLeft className="size-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollByStep('right')}
          onMouseEnter={() => startScroll('right', 4)}
          onMouseLeave={stopScroll}
          className="absolute end-1 sm:end-2 top-1/2 -translate-y-1/2 z-20 size-10 rounded-full bg-white shadow-[0_6px_18px_rgba(11,26,59,0.12)] border border-[#DCE6F5] flex items-center justify-center text-[#0B1A3B] hover:bg-[#0B1E46] hover:text-white transition-all duration-200 active:scale-95 opacity-85 hover:opacity-100 cursor-pointer"
          aria-label="Next comments"
        >
          <ChevronRight className="size-5" />
        </button>

        <div
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="flex gap-6 items-stretch overflow-x-auto scrollbar-none py-4 px-6 select-none cursor-grab active:cursor-grabbing"
          dir="ltr"
        >
          {reviewList.map((item, idx) => {
            const isIceCard = idx % 2 === 1
            return (
              <div
                key={`${item.id}-${idx}`}
                dir={isRtl ? 'rtl' : 'ltr'}
                onMouseEnter={() => {
                  if (idx === reviewList.length - 1) startScroll('right', 3.5)
                  if (idx === 0) startScroll('left', 3.5)
                }}
                onMouseLeave={stopScroll}
                className={`relative flex flex-col justify-between gap-6 p-7 rounded-[22px] rounded-tr-none rtl:rounded-tr-[22px] rtl:rounded-tl-none shrink-0 w-[330px] sm:w-[376px] border border-[#E2EAF6] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-14px_rgba(11,26,59,0.14)] ${
                  isIceCard
                    ? 'bg-[#EEF4FC]'
                    : 'bg-white shadow-[0_10px_28px_-14px_rgba(11,26,59,0.08)]'
                }`}
              >
                <CardCornerFold variant={isIceCard ? 'ice' : 'light'} pageBg="white" />

                {/* Top Quote + 5 Stars Row matching Figma */}
                <div className="flex items-center justify-between gap-3 w-full">
                  <QuoteMarksIcon className="w-7 h-5 shrink-0" />
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <StarRatingIcon key={sIdx} className="size-3.5" />
                    ))}
                  </div>
                </div>

                {/* Quote Text */}
                <div className="w-full text-start">
                  <p className="text-[15.5px] font-medium text-[#1E293B] leading-[1.68]">
                    {item.quote}
                  </p>
                </div>

                {/* Author Profile */}
                <div className="flex items-center gap-3 pt-1 w-full text-start">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="size-11 rounded-full object-cover shrink-0 ring-2 ring-white shadow-xs"
                    loading="lazy"
                    decoding="async"
                    width={44}
                    height={44}
                  />
                  <div className="flex flex-col items-start min-w-0">
                    <h3 className="text-[#0B1A3B] text-[15px] font-extrabold leading-snug truncate">
                      {item.name}
                    </h3>
                    <p className="text-[#64748B] text-[13px] font-medium leading-tight truncate">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
