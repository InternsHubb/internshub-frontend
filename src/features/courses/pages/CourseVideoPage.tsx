import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  ChevronDown,
  Clock,
  Download,
  FileCode,
  FileText,
  Layers,
  Presentation,
  Signal,
} from 'lucide-react';

import { courseDetailsPath, courseQuizPath } from '@/app/routes';
import { cn } from '@/shared/utils/cn';

import { CourseLearningPanel } from '@/features/courses/components/CourseLearningPanel';
import { CoursesShell } from '@/features/courses/components/CoursesShell';
import { DownloadStatusDialog } from '@/features/courses/components/DownloadStatusDialog';
import { downloadCourseResource } from '@/features/courses/services/coursesService';
import { getCourseCatalogItem } from '@/features/courses/data/coursesCatalog';
import {
  COURSE_ATTACHMENTS,
  COURSE_DETAILS,
  COURSE_VIDEO,
  type CourseAttachment,
} from '@/features/courses/data/coursesScreensData';

type VideoCompletion = 'certificate' | 'quiz' | null;

function readCompletion(value: string | null): VideoCompletion {
  return value === 'certificate' || value === 'quiz' ? value : null;
}

function AttachmentIcon({ kind }: { kind: CourseAttachment['kind'] }) {
  const base = 'size-10 shrink-0 rounded-[10px] p-2.5';
  if (kind === 'pdf') return <FileText aria-hidden="true" className={cn(base, 'bg-status-error-bg text-status-error')} />;
  if (kind === 'html') return <FileCode aria-hidden="true" className={cn(base, 'bg-primary-lightest text-primary')} />;
  return <Presentation aria-hidden="true" className={cn(base, 'bg-status-warning-bg text-status-warning-dark')} />;
}

function fileExtension(kind: CourseAttachment['kind']) {
  if (kind === 'pdf') return 'pdf';
  if (kind === 'html') return 'html';
  return 'pptx';
}

// Figma 300:67693 (35%), 300:68077 (100%), 300:68461 (collapsed panel),
// 300:68691 (certificate CTA) and 300:69933 (quiz CTA). The download dialogs are
// 300:65512 / 300:65521 and can be previewed with `?dialog=success|failed`.
export default function CourseVideoPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id = 'landing-course-1' } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();

  const completion = readCompletion(searchParams.get('state'));
  const completed = searchParams.get('state') === 'complete' || completion !== null;
  const panelCollapsed = searchParams.get('panel') === 'collapsed';

  const previewDialog = searchParams.get('dialog');
  const [dialog, setDialog] = useState<'success' | 'failed' | null>(
    previewDialog === 'success' || previewDialog === 'failed' ? previewDialog : null,
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const [lastAttachment, setLastAttachment] = useState<CourseAttachment | null>(null);
  const [saved, setSaved] = useState(false);
  const [attachmentsOpen, setAttachmentsOpen] = useState(true);

  const catalog = getCourseCatalogItem(id);

  const detailsHref = `${courseDetailsPath(id)}?state=${completed ? 'completed' : 'enrolled'}`;

  const startDownload = async (attachment: CourseAttachment) => {
    setLastAttachment(attachment);
    setBusyId(attachment.id);
    try {
      const blob = await downloadCourseResource(id, attachment.id);
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `${attachment.title}.${fileExtension(attachment.kind)}`;
      anchor.click();
      URL.revokeObjectURL(url);
      setDialog('success');
    } catch {
      setDialog('failed');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <CoursesShell
      showSidebar={false}
      rightRail={<CourseLearningPanel completed={completed} defaultOpen={!panelCollapsed} />}
    >
      <Link
        to={detailsHref}
        aria-label={t('courses.video.back')}
        className="flex size-12 items-center justify-center rounded-full border border-border-default bg-background-card text-primary outline-none transition-colors hover:bg-primary-lightest focus-visible:ring-2 focus-visible:ring-primary"
      >
        <ArrowLeft className="size-5 rtl:rotate-180" aria-hidden="true" />
      </Link>

      {completion ? (
        <section aria-labelledby="course-completed-title" className="mt-4 flex flex-col items-center pb-6 text-center">
          <img
            src="/assets/courses/course-celebration.png"
            alt=""
            aria-hidden="true"
            className="w-full max-w-[669px] object-contain"
          />
          <h1
            id="course-completed-title"
            className="mt-8 font-display text-2xl font-bold leading-9 text-text-on-light sm:text-3xl"
          >
            {t('courses.video.completedTitle')}
          </h1>
          <p className="mt-3 max-w-[860px] font-display text-sm leading-6 text-text-on-light-secondary sm:text-base">
            {t(completion === 'certificate' ? 'courses.video.certificateBody' : 'courses.video.quizBody')}
          </p>

          <Link
            to={completion === 'quiz' ? courseQuizPath(id) : `${courseDetailsPath(id)}?state=completed`}
            className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-[12px] bg-primary font-display text-sm font-semibold text-white outline-none transition-colors hover:bg-primary-dark focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {t(completion === 'quiz' ? 'courses.video.takeQuiz' : 'courses.video.getCertificate')}
            <span className="flex size-6 items-center justify-center rounded-full bg-secondary text-primary-darker">
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </span>
          </Link>
        </section>
      ) : (
        <>
          <div className="mt-5 overflow-hidden rounded-[16px] bg-primary-deep">
            <iframe
              src={catalog.primaryVideoUrl}
              title={COURSE_VIDEO.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="aspect-video w-full border-0"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-3">
            <h1 className="min-w-0 font-display text-2xl font-bold leading-9 text-text-on-light sm:text-3xl lg:text-[32px]">
              {COURSE_VIDEO.title}
            </h1>
            <button
              type="button"
              aria-pressed={saved}
              onClick={() => setSaved((value) => !value)}
              className={cn(
                'inline-flex h-11 shrink-0 items-center gap-2 rounded-[12px] border px-5 font-display text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary',
                saved
                  ? 'border-primary bg-primary-lightest text-primary'
                  : 'border-border-default bg-background-card text-primary hover:border-primary-lighter',
              )}
            >
              {saved ? (
                <BookmarkCheck className="size-4" aria-hidden="true" />
              ) : (
                <Bookmark className="size-4" aria-hidden="true" />
              )}
              {t('courses.video.save')}
            </button>
          </div>

          <p className="mt-2 max-w-[860px] font-display text-sm leading-6 text-text-on-light-secondary">
            {COURSE_VIDEO.description}
          </p>

          <ul className="mt-5 flex flex-wrap items-center gap-2.5">
            <li className="inline-flex h-9 items-center gap-2 rounded-pill border border-border-default px-3.5 font-display text-xs font-medium text-text-on-light-secondary">
              <Clock className="size-4 text-primary" aria-hidden="true" />
              <bdi>{COURSE_VIDEO.duration}</bdi>
            </li>
            <li className="inline-flex h-9 items-center gap-2 rounded-pill border border-border-default px-3.5 font-display text-xs font-medium text-text-on-light-secondary">
              <Signal className="size-4 text-primary" aria-hidden="true" />
              {COURSE_DETAILS.level}
            </li>
            <li className="inline-flex h-9 items-center gap-2 rounded-pill border border-border-default px-3.5 font-display text-xs font-medium text-text-on-light-secondary">
              <Layers className="size-4 text-primary" aria-hidden="true" />
              {t('courses.video.module', { number: COURSE_VIDEO.module })}
            </li>
            <li className="inline-flex h-9 items-center gap-2 rounded-pill border border-border-default px-3.5 font-display text-xs font-medium text-text-on-light-secondary">
              <BookOpen className="size-4 text-primary" aria-hidden="true" />
              {t('courses.video.resources', { count: COURSE_ATTACHMENTS.length })}
            </li>
          </ul>

          <section aria-labelledby="attachments-title" className="mt-7">
            <button
              type="button"
              id="attachments-title"
              aria-expanded={attachmentsOpen}
              onClick={() => setAttachmentsOpen((value) => !value)}
              className="flex w-full items-center gap-3 rounded-[12px] border border-border-default bg-background-card px-4 py-3.5 text-start outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Layers className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="min-w-0 flex-1 font-display text-sm font-semibold text-text-on-light">
                {t('courses.video.lessonAttachments')}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={cn('size-5 shrink-0 text-text-on-light-muted transition-transform', !attachmentsOpen && 'rotate-180')}
              />
            </button>

            {attachmentsOpen && (
              <ul className="mt-3 divide-y divide-gray-hairline rounded-[12px] border border-border-default bg-background-card px-4">
                {COURSE_ATTACHMENTS.map((attachment) => (
                  <li key={attachment.id} className="flex items-center gap-3 py-3">
                    <AttachmentIcon kind={attachment.kind} />
                    <span className="min-w-0 flex-1">
                      <span className="block break-words font-display text-sm font-semibold text-text-on-light">
                        {attachment.title}
                      </span>
                      <span className="block font-display text-[11px] text-text-on-light-muted">
                        <bdi>{attachment.typeText}</bdi>
                      </span>
                    </span>
                    <button
                      type="button"
                      disabled={busyId === attachment.id}
                      onClick={() => void startDownload(attachment)}
                      aria-label={t('courses.video.downloadFile', { title: attachment.title })}
                      className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border-default text-primary outline-none transition-colors hover:border-primary-lighter hover:bg-primary-lightest focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
                    >
                      <Download className="size-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}

      <DownloadStatusDialog
        status={dialog}
        onClose={() => setDialog(null)}
        onAction={() => {
          if (dialog === 'success') {
            setDialog(null);
            navigate(`${courseDetailsPath(id)}?state=${completed ? 'completed' : 'enrolled'}`);
            return;
          }
          setDialog(null);
          if (lastAttachment) void startDownload(lastAttachment);
        }}
      />
    </CoursesShell>
  );
}
