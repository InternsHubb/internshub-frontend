import React, { useState, useMemo, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  MapPin,
  ArrowRight,
  ArrowLeft,
  Building2,
  BadgeDollarSign,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { LANDING_INTERNSHIPS } from '@/features/landing/data/landingInternshipsData';
import { ROUTES, internshipDetailsPath } from '@/app/routes';
import { CircleArrowIcon, TrackOutlineIcon } from '@/features/landing/components/icons/LandingIcons';

const CARD_HEADER_THEMES: Record<
  string,
  { gradient: string; trackType: 'frontend' | 'backend' | 'uiux' | 'datascience' | 'mobile' }
> = {
  frontend: {
    gradient: 'bg-[linear-gradient(135deg,#0C235B_0%,#1D50B8_100%)]',
    trackType: 'frontend',
  },
  design: {
    gradient: 'bg-[linear-gradient(135deg,#1545AD_0%,#39ABD3_100%)]',
    trackType: 'uiux',
  },
  backend: {
    gradient: 'bg-[linear-gradient(135deg,#0B1F54_0%,#1D4FB8_100%)]',
    trackType: 'backend',
  },
  data: {
    gradient: 'bg-[linear-gradient(135deg,#08B2CE_0%,#24DCE6_100%)]',
    trackType: 'datascience',
  },
  mobile: {
    gradient: 'bg-[linear-gradient(135deg,#0A799D_0%,#175FAF_100%)]',
    trackType: 'mobile',
  },
};

type OffsetStyle = {
  translateX: string;
  rotateY: string;
  scale: number;
  opacity: number;
  zIndex: number;
};

function getOffsetStyle(offset: number): OffsetStyle | null {
  const abs = Math.abs(offset);
  const sign = offset < 0 ? -1 : 1;

  if (abs === 0) return { translateX: '0%', rotateY: '0deg', scale: 1, opacity: 1, zIndex: 10 };
  if (abs === 1) return { translateX: `${sign * 52}%`, rotateY: `${-sign * 42}deg`, scale: 0.82, opacity: 0.88, zIndex: 7 };
  if (abs === 2) return { translateX: `${sign * 88}%`, rotateY: `${-sign * 58}deg`, scale: 0.65, opacity: 0.55, zIndex: 4 };
  if (abs === 3) return { translateX: `${sign * 112}%`, rotateY: `${-sign * 68}deg`, scale: 0.52, opacity: 0.25, zIndex: 2 };
  return null;
}

export const LandingInternshipsSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [activeIndex, setActiveIndex] = useState(0);

  const categories = useMemo(
    () => [
      { id: 'all', label: isRtl ? 'جميع التخصصات' : 'All Tracks' },
      { id: 'frontend', label: isRtl ? 'الواجهات الأمامية' : 'Frontend' },
      { id: 'design', label: isRtl ? 'تصميم واجهة وتجربة المستخدم' : 'UI/UX Design' },
      { id: 'backend', label: isRtl ? 'الواجهات الخلفية' : 'Backend' },
      { id: 'data', label: isRtl ? 'علم البيانات' : 'Data Science' },
    ],
    [isRtl],
  );

  const filteredOpportunities = useMemo(() => {
    const list =
      activeFilter === 'all'
        ? LANDING_INTERNSHIPS
        : LANDING_INTERNSHIPS.filter((opp) => opp.category === activeFilter);
    return list;
  }, [activeFilter]);

  const handleFilterChange = useCallback((id: string) => {
    setActiveFilter(id);
    setActiveIndex(0);
  }, []);

  const total = filteredOpportunities.length;
  const prev = useCallback(() => setActiveIndex((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setActiveIndex((i) => (i + 1) % total), [total]);

  const dragStartX = React.useRef<number | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 50) {
      if (isRtl) {
        if (delta > 0) prev();
        else next();
      } else if (delta < 0) {
        next();
      } else {
        prev();
      }
    }
    dragStartX.current = null;
  };

  return (
    <section
      id="internships"
      className="w-full max-w-[1240px] xl:max-w-[1280px] mx-auto px-4 sm:px-6 py-14 lg:py-20 select-none scroll-mt-28"
    >
      <span id="internship" className="sr-only" />

      {/* Section Header matching Figma node 45:1148 */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 reveal-on-scroll">
        <div className="text-start max-w-3xl">
          <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold text-[#0B1A3B] leading-[1.18] tracking-tight mb-3.5">
            {isRtl ? (
              <>
                فرص تدريب عملي <span className="text-[#1A47A6]">تحاكي بيئة العمل</span>
              </>
            ) : (
              <>
                Hands-On Internships <span className="text-[#1A47A6]">in Real Teams</span>
              </>
            )}
          </h2>

          <p className="text-[16px] sm:text-[18px] lg:text-[19px] text-[#5A6B89] font-medium leading-[1.55]">
            {t(
              'landingInternships.subtitle',
              'Join realistic product squads, work with industry mentors, and build verified experience that stands out to tech employers.',
            )}
          </p>
        </div>

        <div className="shrink-0 text-start md:text-end">
          <Link
            to={ROUTES.internship}
            className="group relative inline-flex items-center gap-3 ps-6 pe-3 py-3 rounded-full bg-[#0B1E46] hover:bg-[#143373] text-white text-[14.5px] sm:text-[15px] font-semibold shadow-[0_12px_28px_-8px_rgba(11,30,70,0.38)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>{t('landingInternships.cta', 'Explore Internship Portal')}</span>
            <CircleArrowIcon
              circleFill="#1CD6EC"
              arrowStroke="#0B1E46"
              isRtl={isRtl}
              className="size-7 transition-transform duration-200 group-hover:scale-105"
            />
          </Link>
        </div>
      </div>

      {/* Filter Tabs matching Figma node 45:1160 */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-12 pb-2 overflow-x-auto scrollbar-none reveal-on-scroll reveal-delay-100">
        {categories.map((cat) => {
          const isActive = activeFilter === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleFilterChange(cat.id)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-[13px] sm:text-[14px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer ${
                isActive
                  ? 'bg-[#0B1E46] text-white shadow-md shadow-[#0B1E46]/20 scale-102'
                  : 'bg-white hover:bg-[#F3F8FE] text-[#475569] hover:text-[#0B1A3B] border border-[#DCE6F5]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Preserved 3D Coverflow Carousel Restyled to Figma Navy/Blue/Cyan Cards */}
      <div className="reveal-on-scroll reveal-delay-200 overflow-x-clip py-2">
        <div
          className="relative mx-auto overflow-visible"
          style={{ perspective: '1400px', height: '560px', maxWidth: '520px' }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          {filteredOpportunities.map((opportunity, idx) => {
            const offset = idx - activeIndex;
            const style = getOffsetStyle(offset);
            if (!style) return null;

            const isActive = offset === 0;
            const headerTheme =
              CARD_HEADER_THEMES[opportunity.category] ?? CARD_HEADER_THEMES.frontend;

            return (
              <div
                key={opportunity.id}
                onClick={() => !isActive && setActiveIndex(idx)}
                style={{
                  position: 'absolute',
                  inset: 0,
                  transform: `translateX(${style.translateX}) rotateY(${style.rotateY}) scale(${style.scale})`,
                  opacity: style.opacity,
                  zIndex: style.zIndex,
                  transformOrigin: 'center center',
                  transition: 'transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.55s ease',
                  cursor: isActive ? 'default' : 'pointer',
                  willChange: 'transform, opacity',
                }}
              >
                <article
                  aria-label={`${opportunity.title} at ${opportunity.company}`}
                  className={`w-full h-full rounded-[24px] bg-white flex flex-col overflow-hidden text-start border transition-[border-color,box-shadow] duration-300 ${
                    isActive
                      ? 'border-[#BFD4F5] shadow-[0_24px_60px_-14px_rgba(11,26,59,0.22)]'
                      : 'border-[#DCE6F5] shadow-[0_10px_28px_rgba(11,26,59,0.09)]'
                  }`}
                >
                  {/* Active top cyan/blue shimmer line */}
                  {isActive && (
                    <div className="h-1 w-full bg-gradient-to-r from-[#0B1E46] via-[#1CD6EC] to-[#1D4ED8] shrink-0" />
                  )}

                  {/* Gradient Card Top Header matching Figma node 45:1171 */}
                  <div className={`relative w-full h-48 shrink-0 flex items-center justify-center overflow-hidden ${headerTheme.gradient}`}>
                    <div aria-hidden="true" className="pointer-events-none absolute -top-10 -end-10 size-36 rounded-full bg-white/10" />
                    <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 -start-10 size-36 rounded-full bg-white/10" />

                    {/* Centered Crisp White Outline Icon */}
                    <TrackOutlineIcon type={headerTheme.trackType} className="size-14 text-white/90" />

                    {/* Badge pills */}
                    <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-white text-[#1A47A6] shadow-xs">
                        {isRtl ? opportunity.categoryLabelAr : opportunity.categoryLabel}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-[#091A3B]/90 text-white border border-white/15">
                          {isRtl ? opportunity.workModeAr : opportunity.workMode}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-white text-[#0B1A3B]">
                          {isRtl ? opportunity.durationAr : opportunity.duration}
                        </span>
                      </div>
                    </div>

                    {/* Company overlay */}
                    <div className="absolute bottom-3 start-3.5 pointer-events-none flex items-center gap-1.5">
                      <Building2 className="size-3.5 text-cyan-200 shrink-0" />
                      <span className="text-[12px] font-semibold text-white truncate">
                        {isRtl ? opportunity.companyAr : opportunity.company}
                      </span>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="flex flex-col flex-1 p-5 gap-3 min-h-0">
                    <h3 className="text-[19px] font-extrabold text-[#0B1A3B] leading-snug">
                      {isRtl ? opportunity.titleAr : opportunity.title}
                    </h3>

                    <div className="flex items-center gap-2 text-[12.5px] text-[#5A6B89] font-medium">
                      <MapPin className="size-3.5 text-[#1A47A6] shrink-0" />
                      <span className="truncate">{isRtl ? opportunity.locationAr : opportunity.location}</span>
                    </div>

                    <p className="text-[13px] text-[#5A6B89] leading-relaxed line-clamp-2">
                      {isRtl ? opportunity.shortDescriptionAr : opportunity.shortDescription}
                    </p>

                    {/* Badges row */}
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[11px] font-semibold">
                        <BadgeDollarSign className="size-3 text-emerald-600" />
                        <span>{isRtl ? opportunity.compensationAr : opportunity.compensation}</span>
                      </div>
                      <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F8FAFD] text-[#5A6B89] border border-[#DCE7F8] text-[11px] font-medium">
                        <GraduationCap className="size-3 text-[#64748B]" />
                        <span>{isRtl ? opportunity.levelAr : opportunity.level}</span>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5">
                      {opportunity.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 text-[10.5px] font-semibold rounded-md bg-[#EEF4FD] text-[#1A47A6] border border-[#DCE7F8]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* CTA row */}
                    <div className="mt-auto pt-3 border-t border-[#E6EEF9] flex items-center justify-between gap-3">
                      <Link
                        to={internshipDetailsPath(opportunity.id)}
                        tabIndex={isActive ? 0 : -1}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[12px] font-bold text-[#1A47A6] hover:underline"
                      >
                        <span>{isRtl ? 'المزيد من التفاصيل' : 'More Details'}</span>
                        {isRtl ? <ArrowLeft className="size-3.5" /> : <ArrowRight className="size-3.5" />}
                      </Link>

                      <Link
                        to={opportunity.applicationUrl || ROUTES.internship}
                        tabIndex={isActive ? 0 : -1}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#0B1E46] hover:bg-[#143373] text-white text-[12px] font-bold shadow-xs hover:shadow-md transition-all duration-200 active:scale-98"
                      >
                        <span>{isRtl ? 'التقديم عبر المنصة' : 'Apply via InternsHub'}</span>
                        {isRtl ? <ArrowLeft className="size-3" /> : <ArrowRight className="size-3" />}
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-5 mt-10">
          <button
            type="button"
            onClick={isRtl ? next : prev}
            aria-label="Previous"
            className="flex size-11 items-center justify-center rounded-full bg-white border border-[#DCE6F5] text-[#0B1A3B] hover:bg-[#0B1E46] hover:text-white hover:border-[#0B1E46] shadow-sm transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer"
          >
            <ChevronLeft className="size-5" />
          </button>

          <div className="flex items-center gap-2">
            {filteredOpportunities.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to card ${idx + 1}`}
                className={`rounded-full transition-all duration-300 focus-visible:outline-none cursor-pointer ${
                  idx === activeIndex
                    ? 'w-6 h-2.5 bg-[#0B1E46]'
                    : 'w-2.5 h-2.5 bg-[#CBD8EC] hover:bg-[#93B4E5]'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={isRtl ? prev : next}
            aria-label="Next"
            className="flex size-11 items-center justify-center rounded-full bg-white border border-[#DCE6F5] text-[#0B1A3B] hover:bg-[#0B1E46] hover:text-white hover:border-[#0B1E46] shadow-sm transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      {/* Bottom Apprenticeship CTA Banner matching Figma node 45:1456 */}
      <div className="mt-16 sm:mt-20 p-7 sm:p-9 rounded-[24px] bg-[linear-gradient(105deg,#08173A_0%,#0F2C6B_55%,#1A4B9C_100%)] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_20px_50px_-16px_rgba(11,26,59,0.28)] reveal-on-scroll reveal-delay-200">
        <div className="max-w-2xl text-start">
          <h3 className="text-[20px] sm:text-[23px] font-extrabold mb-1.5 text-white">
            {isRtl ? 'جاهز لبدء تجربتك العملية الأولى؟' : 'Ready to Start Your Apprenticeship?'}
          </h3>
          <p className="text-[13.5px] sm:text-[14.5px] text-[#CBD8F0] leading-relaxed">
            {isRtl
              ? 'سجّل في المنصة، واجتز المقابلة التقييمية الذكية، وانضم مباشرة إلى فريق عمل لبناء مشاريع حقيقية بإشراف نخبة من كبار المهندسين.'
              : 'Register now, complete your smart onboarding evaluation, and get placed into an active squad to build production-grade projects.'}
          </p>
        </div>

        <div className="shrink-0">
          <Link
            to={ROUTES.register}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white hover:bg-[#EDF4FD] text-[#0B1A3B] font-bold text-[14px] shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:scale-98"
          >
            <span>{isRtl ? 'ابدأ التسجيل الآن' : 'Get Started'}</span>
            {isRtl ? <ArrowLeft className="size-4" /> : <ArrowRight className="size-4" />}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LandingInternshipsSection;
