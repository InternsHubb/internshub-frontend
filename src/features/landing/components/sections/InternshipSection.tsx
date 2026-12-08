import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Sparkles, Compass } from 'lucide-react';
import type { SeniorCategory } from '@/features/landing/types/senior';
import { getAllSeniors } from '@/features/landing/data/seniorsData';
import { SeniorCard } from '@/features/landing/components/experience/SeniorCard';
import { ROUTES, seniorProfilePath } from '@/app/routes';
import { CircleArrowIcon } from '@/features/landing/components/icons/LandingIcons';

export const SeniorProfilesSection: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const [activeCategory, setActiveCategory] = useState<SeniorCategory>('all');

  const allSeniors = useMemo(() => getAllSeniors(), []);

  const filteredSeniors = useMemo(() => {
    if (activeCategory === 'all') return allSeniors;
    return allSeniors.filter((s) => s.category === activeCategory);
  }, [allSeniors, activeCategory]);

  const categories = useMemo<{ id: SeniorCategory; label: string }[]>(
    () => [
      { id: 'all', label: t('experience.allFilter', 'All Specializations') },
      { id: 'frontend', label: t('experience.frontendFilter', 'Frontend') },
      { id: 'fullstack', label: t('experience.fullstackFilter', 'Full-Stack & Systems') },
      { id: 'design', label: t('experience.designFilter', 'UI/UX & Product Design') },
      { id: 'devops', label: t('experience.devopsFilter', 'Platform & Cloud') },
    ],
    [t]
  );

  return (
    <section
      id="seniors"
      className="w-full max-w-[1240px] xl:max-w-[1280px] mx-auto px-4 sm:px-6 py-14 lg:py-20 select-none scroll-mt-28"
    >
      {/* Anchor for legacy #experience references */}
      <span id="experience-seniors" className="sr-only" />

      {/* Section Header matching Figma node 45:975 */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 reveal-on-scroll">
        <div className="text-start max-w-3xl">
          <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold text-[#0B1A3B] leading-[1.18] tracking-tight mb-3.5">
            {isRtl ? (
              <>
                {t('experience.mainHeadingPart1', 'تعلّم ممن')}{' '}
                <span className="text-[#1A47A6]">
                  {t('experience.mainHeadingHighlight', 'سبقوك')} {t('experience.mainHeadingPart2', 'في هذا الطريق')}
                </span>
              </>
            ) : (
              <>
                {t('experience.mainHeadingPart1', 'Learn From')}{' '}
                <span className="text-[#1A47A6]">
                  {t('experience.mainHeadingHighlight', "Those Who've")} {t('experience.mainHeadingPart2', 'Been There')}
                </span>
              </>
            )}
          </h2>

          <p className="text-[16px] sm:text-[18px] lg:text-[19px] text-[#5A6B89] font-medium leading-[1.55]">
            {t(
              'experience.mainSubtitle',
              'Discover the journeys behind successful careers, connect with experienced professionals, and learn from the lessons that helped them grow.'
            )}
          </p>
        </div>

        {/* Top-Right CTA matching Figma Primary Dark Navy Button + Cyan Arrow Circle */}
        <div className="shrink-0 text-start md:text-end">
          <Link
            to={ROUTES.internship}
            className="group relative inline-flex items-center gap-3 ps-6 pe-3 py-3 rounded-full bg-[#0B1E46] hover:bg-[#143373] text-white text-[14.5px] sm:text-[15px] font-semibold shadow-[0_12px_28px_-8px_rgba(11,30,70,0.38)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>{t('internship.cta', 'Explore Internship')}</span>
            <CircleArrowIcon
              circleFill="#1CD6EC"
              arrowStroke="#0B1E46"
              isRtl={isRtl}
              className="size-7 transition-transform duration-200 group-hover:scale-105"
            />
          </Link>
        </div>
      </div>

      {/* Filter Tabs matching Figma node 45:987 */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-10 pb-2 overflow-x-auto scrollbar-none reveal-on-scroll reveal-delay-100">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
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

      {/* 4 Senior Profile Cards Grid with Landing Variant */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 items-start">
        {filteredSeniors.map((senior, idx) => {
          const delayClass =
            idx === 0
              ? 'reveal-delay-100'
              : idx === 1
              ? 'reveal-delay-200'
              : idx === 2
              ? 'reveal-delay-300'
              : 'reveal-delay-400';

          return (
            <div key={senior.id} className={`reveal-on-scroll ${delayClass} flex`}>
              <SeniorCard
                senior={senior}
                variant="landing"
                journeyHref={seniorProfilePath(senior.id)}
                className="w-full"
                expandOnHover={true}
              />
            </div>
          );
        })}
      </div>

      {/* Preserved Informative Guidance Card Restyled to Ice-Blue / Navy */}
      <div className="mt-12 sm:mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#F6FAFE] via-[#EEF4FD] to-[#E6EFFC] border border-[#DCE7F8] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 reveal-on-scroll reveal-delay-200">
        <div className="flex items-start gap-4 max-w-2xl">
          <div className="p-3 rounded-2xl bg-[#0B1E46] text-white shrink-0 shadow-xs mt-0.5">
            <Compass className="size-6 text-[#1CD6EC]" />
          </div>
          <div>
            <h3 className="text-[17px] sm:text-[18px] font-bold text-[#0B1A3B] mb-1">
              {isRtl ? 'تفاعل فوري وسلس مع الملفات' : 'Interactive In-Card Experience'}
            </h3>
            <p className="text-[13.5px] sm:text-[14px] text-[#5A6B89] leading-relaxed">
              {isRtl
                ? 'مرر مؤشر الفأرة على البطاقة (أو اضغط عليها على الهواتف) لمعاينة المشاريع البارزة، والمهارات، والإحصائيات المهنية دون الحاجة لفتح نوافذ منبثقة.'
                : 'Hover over any card on desktop (or tap on mobile) to smoothly expand career achievements, featured projects, and key advice without disruptive popups.'}
            </p>
          </div>
        </div>

        <div className="shrink-0 text-start md:text-end">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium bg-white border border-[#DCE7F8] text-[#5A6B89] shadow-xs">
            <Sparkles className="size-3 text-[#0891B2]" />
            <span>{t('experience.fictionalDisclaimer')}</span>
          </span>
        </div>
      </div>
    </section>
  );
};

export const InternshipSection = SeniorProfilesSection;
export default SeniorProfilesSection;
