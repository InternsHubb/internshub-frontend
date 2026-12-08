import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ChevronLeft,
  Clock,
  BarChart3,
  Users,
  Check,
  X,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Code2,
  Server,
  Palette,
  Smartphone,
} from 'lucide-react';
import {
  COURSE_CATEGORIES,
  type CourseItem,
  type CourseCategory,
} from '@/features/landing/data/coursesLandingData';
import { ROUTES } from '@/app/routes';
import { HintSparklesIcon, TrackOutlineIcon } from '@/features/landing/components/icons/LandingIcons';

const CATEGORY_TILE_STYLES: Record<
  string,
  { gradient: string; trackType: 'frontend' | 'backend' | 'uiux' | 'datascience' | 'mobile' }
> = {
  frontend: {
    gradient: 'bg-[linear-gradient(135deg,#1A48B8_0%,#4A7FE6_100%)]',
    trackType: 'frontend',
  },
  backend: {
    gradient: 'bg-[linear-gradient(135deg,#0B1F54_0%,#1A459E_100%)]',
    trackType: 'backend',
  },
  uiux: {
    gradient: 'bg-[linear-gradient(135deg,#1849B4_0%,#4EC0E1_100%)]',
    trackType: 'uiux',
  },
  datascience: {
    gradient: 'bg-[linear-gradient(135deg,#08B2CE_0%,#24DCE6_100%)]',
    trackType: 'datascience',
  },
  mobile: {
    gradient: 'bg-[linear-gradient(135deg,#0A799D_0%,#175FAF_100%)]',
    trackType: 'mobile',
  },
};

// Custom SVG thumbnails for course rows
const CourseThumb: React.FC<{ type: CourseItem['thumbnailType']; className?: string }> = ({
  type,
  className = 'w-13 h-11',
}) => {
  switch (type) {
    case 'react':
      return (
        <div
          className={`${className} rounded-xl bg-gradient-to-br from-[#0e1726] to-[#1e1035] flex items-center justify-center p-1.5 shrink-0 relative overflow-hidden border border-cyan-500/20 shadow-2xs`}
        >
          <svg viewBox="-11.5 -10.23174 23 20.46348" className="size-7 text-[#00d8ff] animate-pulse">
            <circle cx="0" cy="0" r="2.05" fill="#00d8ff" />
            <g stroke="#00d8ff" strokeWidth="1" fill="none">
              <ellipse rx="11" ry="4.2" />
              <ellipse rx="11" ry="4.2" transform="rotate(60)" />
              <ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
        </div>
      );
    case 'js':
      return (
        <div
          className={`${className} rounded-xl bg-[#111116] flex items-center justify-center p-1 shrink-0 relative border border-amber-500/20 shadow-2xs`}
        >
          <div className="size-7 rounded-sm bg-[#f7df1e] flex items-end justify-end p-0.5 shadow-2xs">
            <span className="text-[11px] font-black text-black leading-none font-mono tracking-tight">JS</span>
          </div>
        </div>
      );
    case 'htmlcss':
      return (
        <div
          className={`${className} rounded-xl bg-gradient-to-br from-[#12131a] to-[#201526] flex items-center justify-center gap-1 p-1 shrink-0 border border-orange-500/20 shadow-2xs`}
        >
          <div className="size-5 bg-[#e34f26] rounded-xs flex items-center justify-center text-white font-black text-[9px] shadow-2xs">
            5
          </div>
          <div className="size-5 bg-[#1572b6] rounded-xs flex items-center justify-center text-white font-black text-[9px] shadow-2xs">
            3
          </div>
        </div>
      );
    case 'tailwind':
      return (
        <div
          className={`${className} rounded-xl bg-gradient-to-br from-[#0b1329] to-[#0f172a] flex items-center justify-center p-1.5 shrink-0 border border-teal-500/20 shadow-2xs`}
        >
          <svg viewBox="0 0 24 24" fill="none" className="size-6 text-[#38bdf8]">
            <path
              d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z"
              fill="currentColor"
            />
          </svg>
        </div>
      );
    case 'node':
      return (
        <div
          className={`${className} rounded-xl bg-[#0e171b] flex items-center justify-center p-1.5 shrink-0 border border-emerald-500/20 shadow-2xs`}
        >
          <span className="text-[11.5px] font-black text-[#539e43]">Node</span>
        </div>
      );
    case 'python':
      return (
        <div
          className={`${className} rounded-xl bg-[#111827] flex items-center justify-center p-1.5 shrink-0 border border-blue-500/20 shadow-2xs`}
        >
          <span className="text-[11.5px] font-black text-[#3776ab]">Py</span>
        </div>
      );
    case 'figma':
      return (
        <div
          className={`${className} rounded-xl bg-[#18181b] flex items-center justify-center p-1.5 shrink-0 border border-purple-500/20 shadow-2xs`}
        >
          <span className="text-[11.5px] font-black text-[#a259ff]">Fig</span>
        </div>
      );
    case 'flutter':
      return (
        <div
          className={`${className} rounded-xl bg-gradient-to-br from-[#041d30] to-[#022b42] flex items-center justify-center p-1.5 shrink-0 border border-sky-500/20 shadow-2xs`}
        >
          <Smartphone className="size-5 text-[#54c5f8]" />
        </div>
      );
    default:
      return (
        <div
          className={`${className} rounded-xl bg-[#0e1726] flex items-center justify-center p-1.5 shrink-0 border border-purple-500/20 shadow-2xs`}
        >
          <Code2 className="size-5 text-[#a855f7]" />
        </div>
      );
  }
};

export const CourseSection: React.FC = () => {
  const { i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  // Category state (hover or click selection)
  const [hoveredCategoryId, setHoveredCategoryId] = useState<string | null>(null);
  const [pinnedCategoryId, setPinnedCategoryId] = useState<string | null>(null);
  const activeCategoryId = pinnedCategoryId || hoveredCategoryId;

  // Sub-course hover details popup state
  // Appears ONLY when hovering an individual sub-course row!
  const [hoveredCourse, setHoveredCourse] = useState<CourseItem | null>(null);

  // Timers to prevent flickering when moving pointer between sub-course and popup
  const courseHoverTimerRef = useRef<NodeJS.Timeout | null>(null);
  const sectionLeaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Active category object
  const activeCategory: CourseCategory | null = useMemo(() => {
    if (!activeCategoryId) return null;
    return COURSE_CATEGORIES.find((c) => c.id === activeCategoryId) || null;
  }, [activeCategoryId]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (courseHoverTimerRef.current) clearTimeout(courseHoverTimerRef.current);
      if (sectionLeaveTimerRef.current) clearTimeout(sectionLeaveTimerRef.current);
    };
  }, []);

  // Keyboard navigation: Escape key closes the details popup
  const dismissCoursePopup = useCallback(() => {
    if (courseHoverTimerRef.current) {
      clearTimeout(courseHoverTimerRef.current);
      courseHoverTimerRef.current = null;
    }
    setHoveredCourse(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissCoursePopup();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dismissCoursePopup]);

  // Section-level hover management (resets category selection when mouse leaves area)
  const handleSectionMouseEnter = () => {
    if (sectionLeaveTimerRef.current) {
      clearTimeout(sectionLeaveTimerRef.current);
      sectionLeaveTimerRef.current = null;
    }
  };

  const handleSectionMouseLeave = () => {
    sectionLeaveTimerRef.current = setTimeout(() => {
      setHoveredCategoryId(null);
      setHoveredCourse(null);
    }, 350);
  };

  // Category card interactions
  const handleCategoryMouseEnter = (categoryId: string) => {
    if (sectionLeaveTimerRef.current) {
      clearTimeout(sectionLeaveTimerRef.current);
      sectionLeaveTimerRef.current = null;
    }
    setHoveredCategoryId(categoryId);
  };

  const handleCategoryClick = (categoryId: string) => {
    setPinnedCategoryId((prev) => (prev === categoryId ? null : categoryId));
  };

  // Sub-course row hover interactions
  const handleCourseMouseEnter = (course: CourseItem) => {
    if (courseHoverTimerRef.current) {
      clearTimeout(courseHoverTimerRef.current);
      courseHoverTimerRef.current = null;
    }
    setHoveredCourse(course);
  };

  const handleCourseMouseLeave = () => {
    courseHoverTimerRef.current = setTimeout(() => {
      setHoveredCourse(null);
    }, 280);
  };

  const handleCourseClick = (course: CourseItem) => {
    setHoveredCourse((prev) => (prev?.id === course.id ? null : course));
  };

  // Popup card hover interactions (allows moving pointer into popup without closing)
  const handlePopupMouseEnter = () => {
    if (courseHoverTimerRef.current) {
      clearTimeout(courseHoverTimerRef.current);
      courseHoverTimerRef.current = null;
    }
    if (sectionLeaveTimerRef.current) {
      clearTimeout(sectionLeaveTimerRef.current);
      sectionLeaveTimerRef.current = null;
    }
  };

  const handlePopupMouseLeave = () => {
    courseHoverTimerRef.current = setTimeout(() => {
      setHoveredCourse(null);
    }, 280);
  };

  return (
    <section
      id="courses"
      onMouseEnter={handleSectionMouseEnter}
      onMouseLeave={handleSectionMouseLeave}
      className="w-full max-w-[1280px] xl:max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 select-none scroll-mt-24"
    >
      {/* SECTION HEADER matching Figma node 45:860 */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 reveal-on-scroll">
        <h2 className="text-[30px] sm:text-[38px] lg:text-[44px] font-extrabold text-[#0B1A3B] leading-[1.18] tracking-tight mb-3.5">
          {isRtl ? (
            <>
              ابنِ مهارات حقيقية من أجل <span className="text-[#1D4ED8]">مستقبل أكثر إشراقاً</span>
            </>
          ) : (
            <>
              Build Real Skills for a <span className="text-[#1D4ED8]">Brighter Future</span>
            </>
          )}
        </h2>

        <p className="text-[15.5px] sm:text-[17.5px] text-[#5A6B89] font-medium leading-[1.6]">
          {isRtl
            ? 'استكشف دوراتنا التطبيقية وحوّل معرفتك النظرية إلى خبرة عملية حقيقية.'
            : 'Explore our hands-on courses and turn your knowledge into practical experience.'}
        </p>
      </div>

      {/* 5 Clean Gradient Category Cards matching Figma node 45:865 */}
      <div className="w-full mb-8 reveal-on-scroll reveal-delay-100">
        <div
          role="tablist"
          aria-label={isRtl ? 'فئات الدورات التدريبية' : 'Course categories'}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 lg:gap-5"
        >
          {COURSE_CATEGORIES.map((category) => {
            const isSelected = activeCategoryId === category.id;
            const tileStyle = CATEGORY_TILE_STYLES[category.id] ?? CATEGORY_TILE_STYLES.frontend;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-expanded={isSelected}
                aria-haspopup="true"
                onMouseEnter={() => handleCategoryMouseEnter(category.id)}
                onClick={() => handleCategoryClick(category.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCategoryClick(category.id);
                  }
                }}
                className={`p-3 sm:p-3.5 rounded-[22px] border transition-all duration-300 text-start flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer relative overflow-hidden ${
                  isSelected
                    ? 'bg-[#F4F8FE] border-[#1D4ED8] shadow-[0_18px_36px_-14px_rgba(29,78,216,0.24)] ring-2 ring-[#1D4ED8]/20 -translate-y-1.5'
                    : 'bg-white hover:bg-[#FAFBFD] border-[#E3ECF8] shadow-[0_6px_18px_-8px_rgba(11,26,59,0.08)] hover:border-[#BFD4F5] hover:shadow-md hover:-translate-y-1'
                }`}
              >
                {/* Gradient Artwork Tile with Soft Depth Circles & White Outline Icon */}
                <div className={`w-full h-36 sm:h-40 rounded-[16px] overflow-hidden mb-3.5 relative shrink-0 flex items-center justify-center ${tileStyle.gradient}`}>
                  <div aria-hidden="true" className="pointer-events-none absolute -top-6 -end-6 size-24 rounded-full bg-white/10" />
                  <div aria-hidden="true" className="pointer-events-none absolute -bottom-7 -start-6 size-24 rounded-full bg-white/10" />

                  <TrackOutlineIcon
                    type={tileStyle.trackType}
                    className="relative z-10 size-12 text-white/95 transition-transform duration-300 group-hover:scale-110"
                  />

                  {/* Small crisp white square icon badge in top-left */}
                  <div
                    className={`absolute top-2.5 start-2.5 size-8 rounded-lg flex items-center justify-center transition-colors shadow-xs ${
                      isSelected
                        ? 'bg-[#0B1E46] text-white'
                        : 'bg-white text-[#0B1A3B]'
                    }`}
                  >
                    <TrackOutlineIcon type={tileStyle.trackType} className="size-4.5" />
                  </div>

                  {/* Active pulsing status dot */}
                  {isSelected && (
                    <span className="absolute top-3 end-3 flex size-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22D3EE] opacity-80" />
                      <span className="relative inline-flex rounded-full size-2.5 bg-[#22D3EE]" />
                    </span>
                  )}
                </div>

                {/* Bottom Information Row */}
                <div className="flex items-center justify-between w-full px-1 pt-0.5 pb-1">
                  <div className="min-w-0">
                    <div
                      className={`text-[15px] sm:text-[16px] font-extrabold leading-snug transition-colors truncate ${
                        isSelected ? 'text-[#1D4ED8]' : 'text-[#0B1A3B] group-hover:text-[#1D4ED8]'
                      }`}
                    >
                      {isRtl ? category.nameAr : category.name}
                    </div>
                    <div className="text-[12px] text-[#64748B] font-semibold mt-0.5">
                      {category.courses.length} {isRtl ? 'دورات متاحة' : 'courses'}
                    </div>
                  </div>

                  {isRtl ? (
                    <ChevronLeft
                      className={`size-4 shrink-0 transition-transform duration-200 ${
                        isSelected ? 'text-[#1D4ED8] -translate-x-1' : 'text-[#94A3B8] group-hover:text-[#0B1A3B]'
                      }`}
                    />
                  ) : (
                    <ChevronRight
                      className={`size-4 shrink-0 transition-transform duration-200 ${
                        isSelected ? 'text-[#1D4ED8] translate-x-1' : 'text-[#94A3B8] group-hover:text-[#0B1A3B]'
                      }`}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preserved Expanded Course Drawer (Screen 1 & Screen 2) Restyled in Navy / Royal Blue */}
      {activeCategory ? (
        <div
          className={`w-full transition-all duration-300 ${
            hoveredCourse
              ? 'grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch max-w-5xl xl:max-w-6xl mx-auto'
              : 'max-w-2xl mx-auto'
          }`}
        >
          {/* SCREEN 1: Category Sub-Course List Card */}
          <div className="w-full bg-white rounded-3xl border border-[#DCE7F8] shadow-[0_14px_36px_rgba(11,26,59,0.08)] overflow-hidden flex flex-col justify-between transition-all duration-300">
            <div>
              {/* Header Bar */}
              <div className="p-4 sm:p-5 flex items-center justify-between border-b border-[#E6EEF9] bg-[#F5F9FE]">
                <div className="flex items-center gap-3">
                  <div className="size-11 rounded-2xl bg-[#E1ECFC] text-[#1A47A6] flex items-center justify-center shrink-0 shadow-2xs">
                    {activeCategory.iconType === 'code' && <Code2 className="size-5.5 stroke-[2.2]" />}
                    {activeCategory.iconType === 'server' && <Server className="size-5.5 stroke-[2.2]" />}
                    {activeCategory.iconType === 'palette' && <Palette className="size-5.5 stroke-[2.2]" />}
                    {activeCategory.iconType === 'chart' && <BarChart3 className="size-5.5 stroke-[2.2]" />}
                    {activeCategory.iconType === 'mobile' && <Smartphone className="size-5.5 stroke-[2.2]" />}
                  </div>
                  <div>
                    <h3 className="text-[16px] sm:text-[17.5px] font-bold text-[#0B1A3B] leading-tight">
                      {isRtl ? activeCategory.fullNameAr : activeCategory.fullName}
                    </h3>
                    <p className="text-[12px] sm:text-[13px] text-[#5A6B89] font-medium mt-0.5">
                      {activeCategory.courses.length}{' '}
                      {isRtl
                        ? 'دورات متاحة • مرّر الفأرة على أي دورة لعرض التفاصيل'
                        : 'courses available • Hover any course to view details on the right'}
                    </p>
                  </div>
                </div>

                <span className="text-[12px] sm:text-[13px] font-bold text-[#1A47A6] bg-[#E8F1FD] px-3.5 py-1 rounded-full border border-[#D0E1FA] shadow-2xs">
                  {isRtl ? activeCategory.nameAr : activeCategory.name}
                </span>
              </div>

              {/* Sub-Course Rows */}
              <div className="p-3 sm:p-4 divide-y divide-slate-100">
                {activeCategory.courses.map((course) => {
                  const isHovered = hoveredCourse?.id === course.id;

                  return (
                    <div
                      key={course.id}
                      role="button"
                      tabIndex={0}
                      aria-haspopup="dialog"
                      aria-expanded={isHovered}
                      onMouseEnter={() => handleCourseMouseEnter(course)}
                      onMouseLeave={handleCourseMouseLeave}
                      onClick={() => handleCourseClick(course)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleCourseClick(course);
                        }
                      }}
                      className={`p-3.5 rounded-2xl flex items-center justify-between gap-3.5 cursor-pointer transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                        isHovered
                          ? 'bg-[#EEF4FD] ring-2 ring-[#93C5FD] shadow-sm'
                          : 'hover:bg-slate-50/90'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <CourseThumb type={course.thumbnailType} />

                        <div className="min-w-0">
                          <h4
                            className={`text-[14px] sm:text-[15px] font-bold leading-snug transition-colors truncate ${
                              isHovered ? 'text-[#1D4ED8]' : 'text-[#0B1A3B] group-hover:text-[#1D4ED8]'
                            }`}
                          >
                            {isRtl ? course.titleAr : course.title}
                          </h4>

                          <div className="flex items-center gap-2.5 text-[11.5px] text-[#64748B] font-medium mt-1">
                            <span className="flex items-center gap-1">
                              <Clock className="size-3 text-[#94A3B8]" />
                              <span>{isRtl ? course.durationAr : course.duration}</span>
                            </span>
                            <span>&bull;</span>
                            <span className="flex items-center gap-1">
                              <BarChart3 className="size-3 text-[#94A3B8]" />
                              <span>{isRtl ? course.levelAr : course.level}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-2">
                        <span
                          className={`text-[11.5px] font-bold px-2.5 py-0.5 rounded-full transition-all duration-200 hidden sm:inline-block ${
                            isHovered
                              ? 'bg-[#E1ECFC] text-[#1D4ED8]'
                              : 'text-slate-400 group-hover:text-[#1D4ED8]'
                          }`}
                        >
                          {isRtl ? 'عرض التفاصيل' : 'Details'}
                        </span>

                        {isRtl ? (
                          <ChevronLeft
                            className={`size-4 transition-transform duration-200 ${
                              isHovered
                                ? 'text-[#1D4ED8] -translate-x-1'
                                : 'text-slate-300 group-hover:text-[#0B1A3B]'
                            }`}
                          />
                        ) : (
                          <ChevronRight
                            className={`size-4 transition-transform duration-200 ${
                              isHovered
                                ? 'text-[#1D4ED8] translate-x-1'
                                : 'text-slate-300 group-hover:text-[#0B1A3B]'
                            }`}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Action Link */}
            <div className="p-4 sm:p-5 border-t border-[#E6EEF9] flex items-center justify-between bg-[#F8FAFD]">
              <Link
                to={ROUTES.register}
                className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#1A47A6] hover:text-[#0B1E46] hover:underline transition-colors"
              >
                <span>
                  {isRtl
                    ? `عرض جميع دورات ${activeCategory.nameAr}`
                    : `View All ${activeCategory.name} Courses`}
                </span>
                {isRtl ? <ArrowLeft className="size-4" /> : <ArrowRight className="size-4" />}
              </Link>

              <span className="text-[11.5px] text-[#64748B] font-medium hidden sm:inline-block">
                {isRtl ? 'مرّر على أي دورة للمعاينة' : 'Hover any course to preview'}
              </span>
            </div>
          </div>

          {/* SCREEN 2: Course Details Popup Screen */}
          {hoveredCourse && (
            <div
              onMouseEnter={handlePopupMouseEnter}
              onMouseLeave={handlePopupMouseLeave}
              className="w-full bg-white rounded-3xl border border-[#DCE7F8] shadow-[0_14px_36px_rgba(11,26,59,0.08)] overflow-hidden flex flex-col justify-between text-start transition-all duration-300 animate-in fade-in slide-in-from-left-2"
            >
              {/* Header Bar */}
              <div className="p-4 sm:p-5 flex items-center justify-between border-b border-[#E6EEF9] bg-[#F5F9FE]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[12px] sm:text-[13px] font-bold text-[#1A47A6] bg-[#E1ECFC] px-3.5 py-1 rounded-full border border-[#D0E1FA] shadow-2xs shrink-0">
                    {isRtl ? activeCategory.nameAr : activeCategory.name}
                  </span>
                  <span className="text-[12px] sm:text-[13px] text-[#5A6B89] font-medium truncate">
                    {isRtl ? 'معاينة تفاصيل الدورة' : 'Course Details Preview'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={dismissCoursePopup}
                  aria-label={isRtl ? 'إغلاق المعاينة' : 'Close preview'}
                  className="size-8 rounded-full bg-white hover:bg-[#EAF1FD] text-slate-500 hover:text-[#1D4ED8] border border-[#DCE7F8] flex items-center justify-center transition-colors cursor-pointer shadow-2xs shrink-0"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-2 overflow-hidden">
                {/* Glowing Dark Navy Tech Cover Banner */}
                <div className="w-full rounded-2xl bg-gradient-to-br from-[#08173A] via-[#0F2C6B] to-[#1A4B9C] p-3 text-white relative overflow-hidden border border-cyan-400/25 shadow-inner shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-cyan-500/15 flex items-center justify-center ring-1 ring-cyan-400/35 shadow-[0_0_12px_rgba(34,211,238,0.28)] shrink-0">
                      {hoveredCourse.thumbnailType === 'react' && (
                        <svg viewBox="-11.5 -10.23174 23 20.46348" className="size-6 text-[#00d8ff]">
                          <circle cx="0" cy="0" r="2.05" fill="#00d8ff" />
                          <g stroke="#00d8ff" strokeWidth="1" fill="none">
                            <ellipse rx="11" ry="4.2" />
                            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                          </g>
                        </svg>
                      )}
                      {hoveredCourse.thumbnailType === 'js' && (
                        <span className="text-[13px] font-black text-[#f7df1e] font-mono">JS</span>
                      )}
                      {hoveredCourse.thumbnailType === 'htmlcss' && (
                        <span className="text-[11px] font-black text-[#e34f26]">HTML5</span>
                      )}
                      {hoveredCourse.thumbnailType === 'tailwind' && (
                        <svg viewBox="0 0 24 24" fill="none" className="size-5 text-[#38bdf8]">
                          <path
                            d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12.001 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z"
                            fill="currentColor"
                          />
                        </svg>
                      )}
                      {hoveredCourse.thumbnailType === 'node' && (
                        <span className="text-[12px] font-black text-[#4ade80]">Node</span>
                      )}
                      {hoveredCourse.thumbnailType === 'python' && (
                        <span className="text-[12px] font-black text-[#60a5fa]">Py</span>
                      )}
                      {hoveredCourse.thumbnailType === 'figma' && (
                        <span className="text-[12px] font-black text-[#38bdf8]">Fig</span>
                      )}
                      {hoveredCourse.thumbnailType === 'flutter' && (
                        <Smartphone className="size-5 text-[#54c5f8]" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-[14px] sm:text-[15px] font-bold text-white leading-tight truncate">
                        {isRtl ? hoveredCourse.titleAr : hoveredCourse.title}
                      </h4>

                      <div className="flex items-center flex-wrap gap-2 text-[11px] text-slate-300 font-medium mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="size-3 text-cyan-400" />
                          <span>{isRtl ? hoveredCourse.durationAr : hoveredCourse.duration}</span>
                        </span>
                        <span>&bull;</span>
                        <span className="flex items-center gap-1">
                          <BarChart3 className="size-3 text-cyan-400" />
                          <span>{isRtl ? hoveredCourse.levelAr : hoveredCourse.level}</span>
                        </span>
                        {hoveredCourse.enrolledCount && (
                          <>
                            <span>&bull;</span>
                            <span className="flex items-center gap-1 text-slate-300">
                              <Users className="size-3 text-cyan-400" />
                              <span>
                                {isRtl ? hoveredCourse.enrolledCountAr : hoveredCourse.enrolledCount}
                              </span>
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-[11.5px] sm:text-[12px] text-[#5A6B89] leading-snug line-clamp-2">
                  {isRtl ? hoveredCourse.descriptionAr : hoveredCourse.description}
                </p>

                <div>
                  <h5 className="text-[11px] font-bold text-[#0B1A3B] mb-1 flex items-center gap-1.5">
                    <Check className="size-3 text-[#1D4ED8]" />
                    <span>{isRtl ? 'ما ستتعلمه في هذه الدورة' : "What You'll Learn"}</span>
                  </h5>
                  <ul className="space-y-0.5">
                    {(isRtl ? hoveredCourse.learningOutcomesAr : hoveredCourse.learningOutcomes)
                      .slice(0, 2)
                      .map((outcome, i) => (
                        <li key={i} className="flex items-center gap-1.5 text-[11px] text-slate-700 font-medium">
                          <div className="size-3 rounded-full bg-[#0B1E46] text-white flex items-center justify-center shrink-0">
                            <Check className="size-2 stroke-[3]" />
                          </div>
                          <span className="truncate leading-snug">{outcome}</span>
                        </li>
                      ))}
                  </ul>
                </div>

                {hoveredCourse.curriculum && hoveredCourse.curriculum.length > 0 && (
                  <div>
                    <h5 className="text-[11px] font-bold text-[#0B1A3B] mb-1 flex items-center gap-1">
                      <BookOpen className="size-3 text-[#1D4ED8]" />
                      <span>{isRtl ? 'منهج الدورة' : 'Curriculum Preview'}</span>
                    </h5>
                    <div className="space-y-1 rounded-xl border border-[#E6EEF9] p-1 bg-[#F8FAFD]">
                      {hoveredCourse.curriculum.slice(0, 2).map((lesson, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-2 px-2 py-0.5 rounded-lg bg-white border border-slate-100 text-[10.5px]"
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="size-3.5 rounded-full bg-[#E8F1FD] text-[#1D4ED8] font-bold text-[8.5px] flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <span className="text-[#0B1A3B] font-medium truncate">
                              {isRtl ? lesson.titleAr : lesson.title}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono shrink-0">
                            {isRtl ? lesson.durationAr : lesson.duration}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-1 p-1.5 rounded-xl bg-[#EEF4FD] border border-[#DCE7F8] text-center">
                  <div className="flex flex-col items-center">
                    <span className="text-[9px] text-[#5A6B89] font-medium">{isRtl ? 'المدة' : 'Duration'}</span>
                    <span className="text-[10.5px] font-bold text-[#0B1A3B] leading-tight">
                      {isRtl ? hoveredCourse.durationAr : hoveredCourse.duration}
                    </span>
                  </div>

                  <div className="flex flex-col items-center border-x border-[#CFDFF5]">
                    <span className="text-[9px] text-[#5A6B89] font-medium">{isRtl ? 'المستوى' : 'Level'}</span>
                    <span className="text-[10.5px] font-bold text-[#0B1A3B] leading-tight">
                      {isRtl ? hoveredCourse.levelAr : hoveredCourse.level}
                    </span>
                  </div>

                  <div className="flex flex-col items-center">
                    <span className="text-[9px] text-[#5A6B89] font-medium">{isRtl ? 'شهادة' : 'Certificate'}</span>
                    <span className="text-[10.5px] font-bold text-[#0B1A3B] leading-tight">
                      {isRtl ? hoveredCourse.certificateAr : hoveredCourse.certificate}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 border-t border-[#E6EEF9] flex items-center justify-between bg-[#F8FAFD]">
                <Link
                  to={hoveredCourse.enrollUrl || ROUTES.register}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-[#0B1E46] hover:bg-[#143373] text-white text-[13px] font-bold shadow-md transition-all duration-200 active:scale-[0.98]"
                >
                  <span>{isRtl ? 'ابدأ التعلم الآن' : 'Start Learning'}</span>
                  {isRtl ? <ArrowLeft className="size-3.5" /> : <ArrowRight className="size-3.5" />}
                </Link>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* State A Hint matching Figma node 45:967 */
        <div className="text-center py-4 text-[#5A6B89] text-[13.5px] font-medium flex items-center justify-center gap-2">
          <HintSparklesIcon className="size-4" />
          <span>
            {isRtl
              ? 'مرّر الفأرة فوق أي تخصص لعرض الدورات المتاحة'
              : 'Hover over any category above to reveal its courses'}
          </span>
        </div>
      )}
    </section>
  );
};

export default CourseSection;
