import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Award, BookOpen, Clock, Signal, Star } from 'lucide-react';

import { courseDetailsPath } from '@/app/routes';
import { cn } from '@/shared/utils/cn';

import type { CatalogCourse } from '@/features/courses/data/coursesScreensData';

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} / 5`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          aria-hidden="true"
          className={cn('size-3.5', value <= Math.round(rating) ? 'fill-status-warning text-status-warning' : 'text-gray-soft')}
        />
      ))}
    </span>
  );
}

function Thumbnail({ category }: { category: string }) {
  return (
    <div className="relative h-[158px] overflow-hidden rounded-t-[16px] bg-primary-dark">
      <img
        src="/images/course-thumb-1.webp"
        alt=""
        loading="lazy"
        className="size-full object-cover"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-primary-deep/45 via-transparent to-transparent" />
      <span className="absolute start-3 top-3 rounded-pill bg-white/95 px-3.5 py-1 font-display text-[11px] font-medium leading-4 text-text-on-light">
        {category}
      </span>
    </div>
  );
}

export function CatalogCourseCard({ course }: { course: CatalogCourse }) {
  const { t } = useTranslation();
  const href = courseDetailsPath(course.id);

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[16px] bg-background-card shadow-[0_4px_16px_rgba(17,27,51,0.08)]">
      <Thumbnail category={course.category} />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg font-semibold leading-6 text-text-on-light">{course.title}</h3>

        <div className="mt-2 flex items-center gap-2">
          <img src={course.instructorAvatar} alt="" className="size-5 rounded-full object-cover" />
          <span className="truncate font-display text-xs leading-4 text-text-on-light-secondary">{course.instructor}</span>
          <span className="ms-auto">
            <Stars rating={course.rating} />
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-xs leading-4 text-text-on-light-secondary">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden="true" />
            <bdi>{course.duration}</bdi>
          </span>
          <span className="inline-flex items-center gap-1">
            <Signal className="size-3.5" aria-hidden="true" />
            <bdi>{course.level}</bdi>
          </span>
          <span className="inline-flex items-center gap-1">
            <BookOpen className="size-3.5" aria-hidden="true" />
            <bdi>{course.lessons}</bdi>
          </span>
        </div>

        <div className="mt-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-pill bg-status-success-bg px-2.5 py-1 font-display text-[11px] font-medium leading-4 text-status-success-dark">
            <Award className="size-3.5" aria-hidden="true" />
            {t('courses.catalog.certificate')}
          </span>
        </div>

        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {course.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-[6px] border border-border-default px-2 py-0.5 font-display text-[10px] leading-4 text-text-on-light-secondary"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-gray-hairline pt-3">
          <Link
            to={href}
            className="inline-flex items-center gap-1 rounded font-display text-xs font-semibold text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-primary"
          >
            {t('courses.catalog.viewCourse')}
            <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          </Link>
          <Link
            to={href}
            className="flex h-9 items-center justify-center rounded-pill bg-primary px-5 font-display text-xs font-semibold text-white outline-none transition-colors hover:bg-primary-dark focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {t('courses.catalog.enrollNow')}
          </Link>
        </div>
      </div>
    </article>
  );
}

type EnrolledCourseCardProps = {
  progress: 'in-progress' | 'finished';
  updated?: boolean;
};

export function EnrolledCourseCard({ progress, updated = false }: EnrolledCourseCardProps) {
  const { t } = useTranslation();

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[16px] bg-background-card shadow-[0_4px_16px_rgba(17,27,51,0.08)]">
      <div className="relative">
        <Thumbnail category="UI/UX & Product Design" />
        {updated && (
          <span className="absolute end-3 top-3 rounded-pill bg-background-card px-2.5 py-1 font-display text-[10px] font-semibold leading-4 text-status-success-dark">
            {t('courses.catalog.newUpdate')}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg font-semibold leading-6 text-text-on-light">UI/UX Product Design Course</h3>

        {progress === 'in-progress' ? (
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-sm text-text-on-light-secondary">{t('courses.catalog.finished')}</span>
              <bdi className="font-display text-sm text-status-success-dark">13 lessons / 5 hours</bdi>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-sm text-text-on-light-secondary">{t('courses.catalog.remaining')}</span>
              <bdi className="font-display text-sm text-text-on-light-secondary">19 lessons / 13 hours</bdi>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-sm text-status-success-dark">
                {updated ? t('courses.catalog.newLesson') : t('courses.catalog.finished')}
              </span>
              <bdi className="font-display text-sm text-status-success-dark">13 lessons / 5 hours</bdi>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-sm text-text-on-light-secondary">{t('courses.catalog.scored')}</span>
              <span className="font-display text-sm text-text-on-light-secondary">90%</span>
            </div>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-gray-hairline pt-3">
          <Link
            to={`${courseDetailsPath('landing-course-1')}?state=enrolled`}
            className="inline-flex items-center gap-1 rounded font-display text-xs font-semibold text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-primary"
          >
            {t('courses.catalog.viewCourse')}
            <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          </Link>
          <Link
            to={`${courseDetailsPath('landing-course-1')}?state=enrolled`}
            className="flex h-9 items-center justify-center rounded-pill bg-primary px-6 font-display text-xs font-semibold text-white outline-none transition-colors hover:bg-primary-dark focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {t('courses.catalog.continue')}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function FinishedCourseCard() {
  const { t } = useTranslation();
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[16px] bg-background-card shadow-[0_4px_16px_rgba(17,27,51,0.08)]">
      <Thumbnail category="UI/UX & Product Design" />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg font-semibold leading-6 text-text-on-light">UI/UX Product Design Course</h3>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="font-display text-sm text-status-success-dark">{t('courses.catalog.finished')}</span>
          <bdi className="font-display text-sm text-status-success-dark">13 lessons / 13 lessons</bdi>
        </div>
        <div className="mt-auto border-t border-gray-hairline pt-3">
          <span className="flex h-9 items-center justify-center rounded-pill border border-primary font-display text-xs font-semibold text-primary">
            {t('courses.catalog.finished')}
          </span>
        </div>
      </div>
    </article>
  );
}
