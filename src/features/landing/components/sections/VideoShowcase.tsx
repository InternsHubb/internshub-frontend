import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Play, Sparkles, Users, Award, Volume2, VolumeX } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import {
  CircleArrowIcon,
  RocketOutlineIcon,
} from '@/features/landing/components/icons/LandingIcons'
import { LANDING_UI_COPY } from '@/features/landing/constants/landingCopy'
import { optimizeCloudinaryVideoUrl } from '@/features/landing/utils/cloudinaryVideo'

const DEFAULT_WALKTHROUGH_VIDEO_URL =
  'https://res.cloudinary.com/vgkktvi6/video/upload/v1796572247/Interns_Hub_Video.mp4'

interface VideoShowcaseProps {
  /** Path or URL to walkthrough video file. Cloudinary URLs are automatically optimized for smooth playback. */
  videoSrc?: string
  /** Optional poster image shown behind video element. */
  posterSrc?: string
}

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '1:13'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export const VideoShowcase: React.FC<VideoShowcaseProps> = ({
  videoSrc = DEFAULT_WALKTHROUGH_VIDEO_URL,
  posterSrc,
}) => {
  const { t, i18n } = useTranslation()
  const lang: 'en' | 'ar' = i18n.language?.startsWith('ar') ? 'ar' : 'en'
  const isRtl = lang === 'ar'
  const copy = LANDING_UI_COPY[lang]
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [useRawFallback, setUseRawFallback] = useState(false)
  const [durationText, setDurationText] = useState(copy.video.durationLabel)

  const optimizedVideoSrc = useMemo(
    () => optimizeCloudinaryVideoUrl(videoSrc),
    [videoSrc],
  )
  const activeVideoSrc = useRawFallback ? videoSrc : optimizedVideoSrc

  useEffect(() => {
    setUseRawFallback(false)
  }, [videoSrc])

  const handleStartPlay = useCallback(() => {
    const videoEl = videoRef.current
    if (!videoEl) return
    // Upgrade preload only when the user actually initiates playback so nothing downloads upfront.
    if (videoEl.preload !== 'auto') {
      videoEl.preload = 'auto'
    }
    videoEl
      .play()
      .then(() => {
        setIsPlaying(true)
        setHasStarted(true)
      })
      .catch(() => {
        setIsPlaying(false)
      })
  }, [])

  const toggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    const videoEl = videoRef.current
    if (!videoEl) return
    const nextMuted = !videoEl.muted
    videoEl.muted = nextMuted
    setIsMuted(nextMuted)
  }, [])

  const handleLoadedMetadata = useCallback((e: React.SyntheticEvent<HTMLVideoElement>) => {
    const dur = e.currentTarget.duration
    if (Number.isFinite(dur) && dur > 0) {
      const formatted = formatDuration(dur)
      setDurationText((prev) => (prev === formatted ? prev : formatted))
    }
  }, [])

  const handleVideoError = useCallback(() => {
    if (!useRawFallback && optimizedVideoSrc !== videoSrc) {
      setUseRawFallback(true)
    }
  }, [useRawFallback, optimizedVideoSrc, videoSrc])

  const handlePlay = useCallback(() => setIsPlaying(true), [])
  const handlePause = useCallback(() => setIsPlaying(false), [])
  const handleEnded = useCallback(() => {
    setIsPlaying(false)
    setHasStarted(false)
  }, [])

  return (
    <section
      id="about"
      className="w-full max-w-[1240px] xl:max-w-[1280px] mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-20 select-none scroll-mt-28"
    >
      <span id="about-video" className="sr-only" />

      {/* Centered Figma Header (node 45:1665) */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 reveal-on-scroll">
        <div className="inline-flex items-center justify-center rounded-full bg-[#E3FAFD] border border-[#B9F0F8] px-4 py-1 text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#0891B2] mb-4">
          {t('videoShowcase.badge')}
        </div>

        <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold text-[#0B1A3B] leading-tight mb-3.5 tracking-tight">
          {t('videoShowcase.title')}
        </h2>

        <p className="text-[16px] sm:text-[18px] text-[#5A6B89] font-medium leading-[1.6]">
          {t('videoShowcase.subtitle')}
        </p>
      </div>

      {/* Walkthrough Video Card Stage — exact 16:9 aspect-video matching 1920x1080 video with zero cropping */}
      <div className="max-w-[1040px] mx-auto reveal-on-scroll reveal-scale reveal-delay-150">
        <div className="group relative w-full aspect-video rounded-[24px] sm:rounded-[30px] overflow-hidden bg-[#061436] shadow-[0_26px_64px_-16px_rgba(11,26,59,0.3)] border border-[#1E479E] transition-all duration-300 hover:shadow-[0_32px_74px_-14px_rgba(11,26,59,0.42)]">
          {/* HTML5 Video Element — single memoized source prevents duplicate requests; object-contain guarantees uncropped 16:9 frame */}
          <video
            ref={videoRef}
            src={activeVideoSrc}
            poster={posterSrc}
            playsInline
            controls={hasStarted}
            preload={hasStarted ? 'auto' : 'metadata'}
            onLoadedMetadata={handleLoadedMetadata}
            onPlay={handlePlay}
            onPause={handlePause}
            onEnded={handleEnded}
            onError={handleVideoError}
            className={`w-full h-full object-contain bg-[#061436] transition-opacity duration-300 ${
              hasStarted ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Your browser does not support the video tag.
          </video>

          {/* Figma Dark Navy Concentric Glow Overlay (Shown before playback starts) */}
          {!hasStarted && (
            <div
              role="button"
              tabIndex={0}
              onClick={handleStartPlay}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handleStartPlay()
                }
              }}
              aria-label={t('videoShowcase.playLabel')}
              className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-[linear-gradient(125deg,#081A45_0%,#0F3584_52%,#1445A8_100%)] cursor-pointer transition-opacity duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1CD6EC]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(34,211,238,0.22)_0%,rgba(26,77,176,0.3)_38%,rgba(8,26,69,0.92)_85%)]"
              />

              {/* Concentric faint rings matching Figma */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute size-[240px] sm:size-[340px] rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute size-[340px] sm:size-[460px] rounded-full border border-white/8"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute size-[440px] sm:size-[580px] rounded-full border border-white/5"
              />

              {/* Centered Crisp White Play Button */}
              <div className="relative z-10 flex items-center justify-center mb-8 sm:mb-10">
                <span className="absolute size-24 sm:size-28 rounded-full bg-white/15 animate-ping pointer-events-none" />
                <span className="relative size-20 sm:size-24 rounded-full bg-white text-[#1A47A6] flex items-center justify-center shadow-[0_18px_40px_rgba(6,16,44,0.45)] transition-transform duration-300 group-hover:scale-110 active:scale-95">
                  <Play
                    className={`size-7 sm:size-8 fill-current text-[#1A47A6] ${
                      isRtl ? 'rotate-180 -translate-x-0.5' : 'translate-x-0.5'
                    }`}
                  />
                </span>
              </div>

              {/* Bottom Frosted Caption Pill */}
              <div className="relative z-10 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 py-2.5 text-[14px] font-semibold text-white backdrop-blur-md shadow-lg">
                <span>{copy.video.overviewCaption}</span>
                <span className="opacity-60">&middot;</span>
                <span className="font-bold text-[#1CD6EC]">{durationText}</span>
              </div>
            </div>
          )}

          {/* Mute Toggle during Playback */}
          {hasStarted && isPlaying && (
            <button
              type="button"
              onClick={toggleMute}
              className="absolute top-4 end-4 z-30 size-10 rounded-full bg-[#081A45]/75 hover:bg-[#081A45] text-white flex items-center justify-center backdrop-blur-md transition-all duration-200 border border-white/20 cursor-pointer"
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            </button>
          )}
        </div>

        {/* Preserved 3 Value Pillars below Video */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8">
          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#F4F8FE] border border-[#DCE7F8] transition-all hover:bg-[#EAF1FD] hover:shadow-xs">
            <div className="size-10 rounded-xl bg-[#0B1E46] text-[#1CD6EC] flex items-center justify-center shrink-0">
              <Sparkles className="size-5" />
            </div>
            <p className="text-sm sm:text-[15px] font-bold text-[#0B1A3B] leading-snug">
              {t('videoShowcase.feature1')}
            </p>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#F4F8FE] border border-[#DCE7F8] transition-all hover:bg-[#EAF1FD] hover:shadow-xs">
            <div className="size-10 rounded-xl bg-[#0B1E46] text-[#1CD6EC] flex items-center justify-center shrink-0">
              <Users className="size-5" />
            </div>
            <p className="text-sm sm:text-[15px] font-bold text-[#0B1A3B] leading-snug">
              {t('videoShowcase.feature2')}
            </p>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#F4F8FE] border border-[#DCE7F8] transition-all hover:bg-[#EAF1FD] hover:shadow-xs">
            <div className="size-10 rounded-xl bg-[#0B1E46] text-[#1CD6EC] flex items-center justify-center shrink-0">
              <Award className="size-5" />
            </div>
            <p className="text-sm sm:text-[15px] font-bold text-[#0B1A3B] leading-snug">
              {t('videoShowcase.feature3')}
            </p>
          </div>
        </div>

        {/* Figma Final CTA Strip (node 45:1683) */}
        <div className="mt-14 sm:mt-16 rounded-[24px] bg-[#EDF4FD] border border-[#D3E2F8] px-6 py-6 sm:px-9 sm:py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_14px_34px_-16px_rgba(11,26,59,0.08)] reveal-on-scroll reveal-delay-200">
          <div className="flex items-center gap-4 sm:gap-5 text-start">
            <div className="size-14 rounded-2xl bg-[linear-gradient(135deg,#1D4ED8_0%,#123482_100%)] text-white flex items-center justify-center shrink-0 shadow-[0_10px_22px_-6px_rgba(29,78,216,0.45)]">
              <RocketOutlineIcon className="size-7" />
            </div>
            <div>
              <h3 className="text-[20px] sm:text-[23px] font-extrabold text-[#0B1A3B] leading-tight mb-1">
                {copy.video.ctaTitle}
              </h3>
              <p className="text-[14px] sm:text-[15.5px] font-medium text-[#5A6B89]">
                {copy.video.ctaSubtitle}
              </p>
            </div>
          </div>

          <Link
            to={ROUTES.register}
            className="group inline-flex items-center gap-3 shrink-0 rounded-full bg-[#0B1E46] hover:bg-[#143373] ps-6 pe-3 py-3 text-[14.5px] font-bold text-white shadow-[0_12px_28px_-8px_rgba(11,30,70,0.38)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>{copy.video.ctaButton}</span>
            <CircleArrowIcon
              circleFill="#1CD6EC"
              arrowStroke="#0B1E46"
              isRtl={isRtl}
              className="size-7 transition-transform duration-200 group-hover:scale-105"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default VideoShowcase
