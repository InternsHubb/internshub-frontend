import React, { useId } from 'react';

/** Existing InternsHub hexagonal isometric logo mark restyled in the Figma navy/royal-blue palette */
export const InternsHubLogoMark: React.FC<{ className?: string }> = ({
  className = 'size-10',
}) => {
  const gradId = useId();
  return (
    <svg viewBox="0 0 38 42" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={gradId} x1="4" y1="2" x2="34" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#0E2A6D" />
        </linearGradient>
      </defs>
      <path
        d="M17.25 1.85C18.33 1.23 19.67 1.23 20.75 1.85L33.5 9.21C34.58 9.83 35.25 10.99 35.25 12.24V26.96C35.25 28.21 34.58 29.37 33.5 29.99L20.75 37.35C19.67 37.97 18.33 37.97 17.25 37.35L4.5 29.99C3.42 29.37 2.75 28.21 2.75 26.96V12.24C2.75 10.99 3.42 9.83 4.5 9.21L17.25 1.85Z"
        fill={`url(#${gradId})`}
      />
      <path d="M19 10.6L27.4 15.25L19 19.9L10.6 15.25L19 10.6Z" fill="#FFFFFF" />
      <path d="M12.35 17.55L18.25 20.82V27.95L12.35 24.62V17.55Z" fill="#FFFFFF" fillOpacity="0.92" />
      <path d="M25.65 17.55L19.75 20.82V27.95L25.65 24.62V17.55Z" fill="#BEEFF9" fillOpacity="0.95" />
      <path
        d="M10.15 15.6V22.4"
        stroke="#22D3EE"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <circle cx="10.15" cy="23.2" r="1.25" fill="#22D3EE" />
    </svg>
  );
};

/** Figma folded top-end paper corner ("dog-ear" curl) matching Services, Real Work, Pricing, Testimonials */
export const CardCornerFold: React.FC<{
  variant?: 'light' | 'ice' | 'dark';
  pageBg?: 'white' | 'ice';
}> = ({ variant = 'light', pageBg = 'white' }) => {
  const cutFill = pageBg === 'ice' ? '#F6FAFE' : '#FFFFFF';
  const borderStroke = variant === 'dark' ? 'rgba(255,255,255,0.22)' : '#D7E3F5';
  const flapLight = variant === 'dark' ? '#FFFFFF' : '#FFFFFF';
  const flapMid = variant === 'dark' ? '#C5D8F6' : variant === 'ice' ? '#D6E4F9' : '#DEE8F7';
  const id = useId();

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute top-[-1px] end-[-1px] z-20 size-8 rtl:-scale-x-100"
    >
      <defs>
        <linearGradient id={id} x1="4" y1="28" x2="26" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={flapLight} />
          <stop offset="100%" stopColor={flapMid} />
        </linearGradient>
      </defs>
      {/* Mask away card corner with surrounding section backdrop */}
      <path d="M0 0H32V32L0 0Z" fill={cutFill} />
      {/* Subtle drop shadow under the folded flap */}
      <path
        d="M1 1.5V23.5C1 26.8 3.7 29.5 7 29.5H30.5L1 1.5Z"
        fill={variant === 'dark' ? 'rgba(5, 14, 38, 0.35)' : 'rgba(11, 26, 59, 0.08)'}
        transform="translate(-1.5, 1.5)"
      />
      {/* Curled corner flap */}
      <path
        d="M1 0V22.5C1 25.54 3.46 28 6.5 28H31L1 0Z"
        fill={`url(#${id})`}
        stroke={borderStroke}
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/** Figma Hero wavy cyan underline */
export const WavyUnderline: React.FC<{ className?: string }> = ({
  className = 'w-full h-2.5',
}) => (
  <svg viewBox="0 0 364 12" fill="none" aria-hidden="true" className={className} preserveAspectRatio="none">
    <path
      d="M2 7C13.5 1.5 25 1.5 36.5 7C48 12.5 59.5 12.5 71 7C82.5 1.5 94 1.5 105.5 7C117 12.5 128.5 12.5 140 7C151.5 1.5 163 1.5 174.5 7C186 12.5 197.5 12.5 209 7C220.5 1.5 232 1.5 243.5 7C255 12.5 266.5 12.5 278 7C289.5 1.5 301 1.5 312.5 7C324 12.5 335.5 12.5 347 7C353 4.2 358 3.5 362 5.2"
      stroke="#19D3EA"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
  </svg>
);

/** Figma Hero 3-star cyan sparkle cluster */
export const SparkleCluster: React.FC<{ className?: string }> = ({ className = 'w-14 h-12' }) => (
  <svg viewBox="0 0 64 56" fill="none" aria-hidden="true" className={className}>
    <path
      d="M22 10L25.4 20.6L36 24L25.4 27.4L22 38L18.6 27.4L8 24L18.6 20.6L22 10Z"
      fill="#1CD6EC"
      stroke="#091A3B"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M46 28L48 34L54 36L48 38L46 44L44 38L38 36L44 34L46 28Z"
      fill="#1CD6EC"
      stroke="#091A3B"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M40 6L41.3 9.7L45 11L41.3 12.3L40 16L38.7 12.3L35 11L38.7 9.7L40 6Z"
      fill="#1CD6EC"
      stroke="#091A3B"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
  </svg>
);

/** Circular arrow icon used inside primary & secondary Figma CTA buttons */
export const CircleArrowIcon: React.FC<{
  circleFill?: string;
  arrowStroke?: string;
  className?: string;
  isRtl?: boolean;
}> = ({
  circleFill = '#FFFFFF',
  arrowStroke = '#15C4DB',
  className = 'size-6',
  isRtl = false,
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`${className} ${isRtl ? 'rotate-180' : ''}`}
  >
    <circle cx="12" cy="12" r="11" fill={circleFill} />
    <path
      d="M8.5 12H15.5M15.5 12L12.5 9M15.5 12L12.5 15"
      stroke={arrowStroke}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Outlined circle play icon for Hero Explore Courses button */
export const CirclePlayIcon: React.FC<{ className?: string }> = ({ className = 'size-5' }) => (
  <svg viewBox="0 0 22 22" fill="none" aria-hidden="true" className={className}>
    <circle cx="11" cy="11" r="9.75" stroke="currentColor" strokeWidth="1.6" />
    <path d="M9.2 7.6L15 11L9.2 14.4V7.6Z" fill="currentColor" />
  </svg>
);

/** Figma Services icon 1: Open book + graduation cap (node 119:360) */
export const LearnServiceIcon: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 68 68" fill="none" aria-hidden="true" className={className}>
    <ellipse cx="34" cy="60" rx="22" ry="3.5" fill="#C9DCF9" />
    {/* Dark navy book outer cover */}
    <path d="M12 36L34 45L56 36V48L34 57L12 48V36Z" fill="#0B2259" />
    {/* Light blue inner pages */}
    <path d="M15 34L34 41.5L53 34V43.5L34 51L15 43.5V34Z" fill="#DCE9FC" />
    <path d="M18 32L34 38.5L50 32V39L34 45.5L18 39V32Z" fill="#B5CEFA" />
    <path d="M34 38.5V51" stroke="#0B2259" strokeWidth="1.8" />
    {/* Cyan graduation cap base */}
    <path d="M22 18.5V27.5C22 30.2 27.4 32.5 34 32.5C40.6 32.5 46 30.2 46 27.5V18.5H22Z" fill="#13B8CF" />
    {/* Cyan graduation cap board */}
    <path d="M34 8L56 17L34 26L12 17L34 8Z" fill="#2ADAF0" />
    <path d="M34 9.6L52.2 17L34 24.4L15.8 17L34 9.6Z" fill="#4BE7F7" opacity="0.55" />
    {/* Tassel cord */}
    <path d="M52.5 18.2V28" stroke="#0B2259" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="52.5" cy="29.5" r="2.2" fill="#0B2259" />
  </svg>
);

/** Figma Services icon 2: Speech bubbles with heart & dots (node 119:409) */
export const MentoredServiceIcon: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 68 68" fill="none" aria-hidden="true" className={className}>
    <ellipse cx="32" cy="60" rx="22" ry="3.5" fill="#C9DCF9" />
    {/* Primary dark navy chat bubble */}
    <rect x="8" y="21" width="38" height="27" rx="10" fill="#0B2259" />
    <path d="M16 46L13 55L24 47.5H16V46Z" fill="#0B2259" />
    {/* Three typing indicator dots */}
    <circle cx="20.5" cy="34.5" r="2.7" fill="#20D3EA" />
    <circle cx="27" cy="34.5" r="2.7" fill="#82EBF7" />
    <circle cx="33.5" cy="34.5" r="2.7" fill="#FFFFFF" />
    {/* Cyan accent heart bubble */}
    <rect x="33" y="8" width="27" height="22" rx="9" fill="#22D3EE" />
    <path d="M50 28.5L55 34L54 27.5H50V28.5Z" fill="#22D3EE" />
    {/* Heart */}
    <path
      d="M46.5 24.4C46.5 24.4 40.5 20.6 40.5 16.5C40.5 14.7 41.9 13.4 43.6 13.4C44.8 13.4 45.9 14.1 46.5 15.1C47.1 14.1 48.2 13.4 49.4 13.4C51.1 13.4 52.5 14.7 52.5 16.5C52.5 20.6 46.5 24.4 46.5 24.4Z"
      fill="#0B2259"
    />
  </svg>
);

/** Figma Services icon 3: Briefcase with check badge (node 119:455) */
export const ExperienceServiceIcon: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 68 68" fill="none" aria-hidden="true" className={className}>
    <ellipse cx="33" cy="60" rx="22" ry="3.5" fill="#C9DCF9" />
    {/* Handle */}
    <path
      d="M25 18V14.5C25 12.567 26.567 11 28.5 11H37.5C39.433 11 41 12.567 41 14.5V18"
      stroke="#0B2259"
      strokeWidth="4"
      strokeLinecap="round"
    />
    {/* Case body */}
    <rect x="10" y="18" width="46" height="33" rx="9" fill="#255CD0" />
    {/* Upper flap highlight */}
    <path d="M10 26C10 21.58 13.58 18 18 18H48C52.42 18 56 21.58 56 26V31.5H10V26Z" fill="#326CE3" />
    <path d="M10 31.5H56" stroke="#1843A6" strokeWidth="1.5" />
    {/* Clasp */}
    <rect x="29" y="28" width="8" height="7" rx="2" fill="#22D3EE" />
    {/* Bottom-right verified badge */}
    <circle cx="49" cy="46" r="11" fill="#22D3EE" stroke="#EEF4FD" strokeWidth="2.5" />
    <path
      d="M44.5 46L47.5 49L53.5 43"
      stroke="#0B2259"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Figma Services icon 4: Magnifying glass with rising bar chart (node 119:500) */
export const OpportunitiesServiceIcon: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16',
}) => (
  <svg viewBox="0 0 68 68" fill="none" aria-hidden="true" className={className}>
    <ellipse cx="32" cy="60" rx="22" ry="3.5" fill="#C9DCF9" />
    {/* Handle */}
    <path
      d="M41.5 41.5L56 56"
      stroke="#0B2259"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    {/* Lens glass fill */}
    <circle cx="29" cy="29" r="19" fill="#D5F6FC" stroke="#22D3EE" strokeWidth="5.2" />
    {/* Rising bars inside lens */}
    <rect x="18" y="29" width="5" height="9.5" rx="2.2" fill="#22D3EE" />
    <rect x="26.5" y="23.5" width="5" height="15" rx="2.2" fill="#255CD0" />
    <rect x="35" y="18" width="5" height="20.5" rx="2.2" fill="#0B2259" />
    {/* Ray accents */}
    <path d="M51 14L57 11" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M54 22L60 22" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M46 9L48 4" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

/** Figma Banner glowing cyan lightbulb + dark navy cogwheel (node 45:675) */
export const ExperienceBulbIllustration: React.FC<{ className?: string }> = ({
  className = 'w-48 h-48',
}) => {
  const bulbGradId = useId();
  return (
    <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={bulbGradId} cx="42%" cy="34%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="32%" stopColor="#B8F7FE" />
          <stop offset="76%" stopColor="#42E0F2" />
          <stop offset="100%" stopColor="#1AC6DF" />
        </radialGradient>
      </defs>
      {/* Glass Bulb */}
      <path
        d="M120 22C78.026 22 44 55.355 44 96.5C44 123.62 58.9 147.25 81 160.2V165C81 170.523 85.477 175 91 175H149C154.523 175 159 170.523 159 165V160.2C181.1 147.25 196 123.62 196 96.5C196 55.355 161.974 22 120 22Z"
        fill={`url(#${bulbGradId})`}
      />
      {/* Left specular highlight arc */}
      <path
        d="M71 91C71 67 87 49 112 45"
        stroke="#FFFFFF"
        strokeWidth="6.5"
        strokeLinecap="round"
        opacity="0.92"
      />
      {/* W filament */}
      <path
        d="M95 130L106.5 160L120 135L133.5 160L145 130"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Screw base */}
      <rect x="85" y="175" width="70" height="15" rx="7.5" fill="#C7D5EC" />
      <rect x="92" y="191" width="56" height="14" rx="7" fill="#7D8FA9" />
      <path d="M100 205H140C140 216.598 131.046 226 120 226C108.954 226 100 216.598 100 205Z" fill="#46576F" />
      {/* Dark navy 12-tooth cogwheel */}
      <g transform="translate(182 184)">
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={i}
            x="-4.2"
            y="-31"
            width="8.4"
            height="12"
            rx="1.5"
            fill="#0A1B42"
            transform={`rotate(${i * 30})`}
          />
        ))}
        <circle cx="0" cy="0" r="21" fill="#0A1B42" />
        <circle cx="0" cy="0" r="9.5" fill="#1AD2E6" />
      </g>
    </svg>
  );
};

/** Figma Real Work 01: Target with arrow */
export const RealProjectsIcon: React.FC<{ className?: string }> = ({ className = 'size-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
    <circle cx="17" cy="19" r="11.5" stroke="#1E55C8" strokeWidth="3.2" fill="#D5E6FC" />
    <circle cx="17" cy="19" r="5" fill="#22D3EE" />
    <circle cx="17" cy="19" r="2" fill="#0B2259" />
    <path d="M17.5 18.5L28 8M28 8H21.5M28 8V14.5" stroke="#0B2259" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Figma Real Work 02: Team collaboration 3-person group */
export const CollaborateTeamIcon: React.FC<{ className?: string }> = ({
  className = 'size-8',
}) => (
  <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
    {/* Left member */}
    <circle cx="9.5" cy="13.5" r="3.4" fill="#22D3EE" />
    <path d="M4 25C4 21.4 6.4 18.8 9.5 18.8C12 18.8 14 20.3 14.7 22.8" fill="#22D3EE" />
    {/* Right member */}
    <circle cx="26.5" cy="13.5" r="3.4" fill="#5A85E2" />
    <path d="M21.3 22.8C22 20.3 24 18.8 26.5 18.8C29.6 18.8 32 21.4 32 25" fill="#5A85E2" />
    {/* Center lead */}
    <circle cx="18" cy="11.5" r="4.2" fill="#0B2259" />
    <path d="M10.5 27.5C10.5 22.8 13.9 19.5 18 19.5C22.1 19.5 25.5 22.8 25.5 27.5H10.5Z" fill="#0B2259" />
    <path d="M15 20L18 23.5L21 20" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Figma Real Work 03: Calendar with cyan clock */
export const WorkDeadlinesIcon: React.FC<{ className?: string }> = ({
  className = 'size-8',
}) => (
  <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
    <rect x="6" y="8.5" width="24" height="21.5" rx="4.5" fill="#FFFFFF" stroke="#0B2259" strokeWidth="2.4" />
    <path d="M6 13C6 10.515 8.015 8.5 10.5 8.5H25.5C27.985 8.5 30 10.515 30 13V15.5H6V13Z" fill="#1E55C8" />
    <path d="M12.5 5.5V10.5M23.5 5.5V10.5" stroke="#0B2259" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="18" cy="22.2" r="5" fill="#22D3EE" />
    <path d="M18 19.5V22.5L20 23.7" stroke="#0B2259" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Figma Real Work 04: Expert Feedback speech bubble with star */
export const ExpertFeedbackIcon: React.FC<{ className?: string }> = ({
  className = 'size-8',
}) => (
  <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
    <rect x="5" y="7" width="26" height="19" rx="5" fill="#1D54C8" />
    <path d="M11 25L9 31L16.5 26H11V25Z" fill="#1D54C8" />
    <path
      d="M18 11.2L19.6 14.5L23.2 15L20.6 17.5L21.2 21.1L18 19.4L14.8 21.1L15.4 17.5L12.8 15L16.4 14.5L18 11.2Z"
      fill="#22D3EE"
    />
  </svg>
);

/** Figma Clean Course/Track Outline Icons matching 45:865 & 45:1171 */
export const TrackOutlineIcon: React.FC<{
  type: 'frontend' | 'backend' | 'uiux' | 'datascience' | 'mobile';
  className?: string;
}> = ({ type, className = 'size-14' }) => {
  switch (type) {
    case 'frontend':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <path d="M15 16L7 24L15 32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M33 16L41 24L33 32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27.5 13L20.5 35" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'backend':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <rect x="8" y="10" width="32" height="11" rx="3" stroke="currentColor" strokeWidth="2.2" />
          <rect x="8" y="27" width="32" height="11" rx="3" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="14" cy="15.5" r="1.5" fill="currentColor" />
          <circle cx="14" cy="32.5" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'uiux':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <path
            d="M24 9C15.163 9 8 15.716 8 24C8 32.284 15.163 39 24 39C26.5 39 28 37.3 28 35.4C28 34.4 27.6 33.5 27 32.8C26.4 32.1 26.1 31.3 26.1 30.4C26.1 28.6 27.5 27.2 29.3 27.2H32.5C36.6 27.2 40 23.9 40 19.8C40 13.6 32.9 9 24 9Z"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="16.5" cy="21" r="1.8" fill="currentColor" />
          <circle cx="22.5" cy="16" r="1.8" fill="currentColor" />
          <circle cx="30" cy="17.5" r="1.8" fill="currentColor" />
          <circle cx="16" cy="28" r="1.8" fill="currentColor" />
        </svg>
      );
    case 'datascience':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <path d="M10 11V37H38" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 32V24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M25.5 32V16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M33 32V20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'mobile':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <rect x="14" y="8" width="20" height="32" rx="4" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="24" cy="34.5" r="1.6" fill="currentColor" />
        </svg>
      );
  }
};

/** Figma Course Sparkles Hint Icon */
export const HintSparklesIcon: React.FC<{ className?: string }> = ({
  className = 'size-4',
}) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
    <path
      d="M8.5 2L9.8 6.2L14 7.5L9.8 8.8L8.5 13L7.2 8.8L3 7.5L7.2 6.2L8.5 2Z"
      fill="#1D4ED8"
      opacity="0.85"
    />
    <path
      d="M15 11.5L15.7 13.8L18 14.5L15.7 15.2L15 17.5L14.3 15.2L12 14.5L14.3 13.8L15 11.5Z"
      fill="#1D4ED8"
      opacity="0.7"
    />
  </svg>
);

/** Figma Rocket outline icon used on Pricing cards & Final CTA strip (node 45:1687) */
export const RocketOutlineIcon: React.FC<{ className?: string }> = ({
  className = 'size-6',
}) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path
      d="M14.5 9.5L14.51 9.5M4.5 16.5C3 17.76 2.5 20.5 2.5 21.5C3.5 21.5 6.24 21 7.5 19.5C8.21 18.66 8.2 17.37 7.41 16.59C7.02 16.21 6.51 15.99 5.98 15.97C5.44 15.96 4.91 16.15 4.5 16.5ZM12 15L9 12M12 15C13.3968 14.4687 14.7369 13.7987 16 13C19.2 10.9 21 7.3 21.4 3.4C21.45 2.95 21.05 2.55 20.6 2.6C16.7 3 13.1 4.8 11 8C10.2013 9.26309 9.5313 10.6032 9 12M12 15V19.5L15.5 16.5M9 12H4.5L7.5 8.5"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Figma Check Circle icon for Pricing list */
export const PricingCheckIcon: React.FC<{
  darkCard?: boolean;
  className?: string;
}> = ({ darkCard = false, className = 'size-5 shrink-0' }) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
    <circle cx="10" cy="10" r="9.5" fill={darkCard ? '#FFFFFF' : '#E3F8FC'} />
    <path
      d="M6.3 10.2L8.8 12.6L13.8 7.5"
      stroke={darkCard ? '#0D255E' : '#0891B2'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Figma Testimonial twin cyan quote mark (node 123:1329) */
export const QuoteMarksIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-6' }) => (
  <svg viewBox="0 0 34 24" fill="none" aria-hidden="true" className={className}>
    <path d="M5.5 0H14L9.5 18H0L5.5 0Z" fill="#1AD2E6" />
    <path d="M21.5 0H30L25.5 18H16L21.5 0Z" fill="#1AD2E6" />
  </svg>
);

/** Figma 5-point Rating Star */
export const StarRatingIcon: React.FC<{ className?: string }> = ({ className = 'size-3.5' }) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
    <path
      d="M8 1.2L10.1 5.45L14.8 6.13L11.4 9.45L12.2 14.12L8 11.92L3.8 14.12L4.6 9.45L1.2 6.13L5.9 5.45L8 1.2Z"
      fill="#F59E0B"
    />
  </svg>
);

/** Figma Footer Social Outlined Icons (node 45:1711) */
export const FooterSocialIcon: React.FC<{
  platform: 'linkedin' | 'twitter' | 'instagram' | 'facebook';
  className?: string;
}> = ({ platform, className = 'size-4' }) => {
  switch (platform) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="2" y="9" width="4" height="12" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="1.9" />
        </svg>
      );
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M22 4.01C21 4.5 20.02 4.69 19 5C17.879 3.735 16.217 3.665 14.62 4.263C13.023 4.861 11.977 6.323 12 8V9C8.755 9.083 5.865 7.605 4 5C4 5 -0.182 12.433 8 16C6.128 17.247 4.261 17.988 2 18C5.308 19.803 8.913 20.423 12.034 19.517C15.614 18.477 18.556 15.794 19.685 11.775C20.0218 10.5527 20.189 9.28991 20.182 8.022C20.18 7.773 21.692 5.25 22 4.01Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M17 2H14C12.6739 2 11.4021 2.52678 10.4645 3.46447C9.52678 4.40215 9 5.67392 9 7V10H6V14H9V22H13V14H16L17 10H13V7C13 6.73478 13.1054 6.48043 13.2929 6.29289C13.4804 6.10536 13.7348 6 14 6H17V2Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};
