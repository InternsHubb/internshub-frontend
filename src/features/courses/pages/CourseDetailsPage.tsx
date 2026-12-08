import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  Download,
  FileCode,
  FileText,
  Layers,
  Lock,
  Play,
  Presentation,
  Video,
} from 'lucide-react';

import { cn } from '@/shared/utils/cn';

import { CourseLearningPanel } from '@/features/courses/components/CourseLearningPanel';
import { CoursesShell } from '@/features/courses/components/CoursesShell';
import { DownloadStatusDialog } from '@/features/courses/components/DownloadStatusDialog';
import { downloadCourseResource, enrollCourse } from '@/features/courses/services/coursesService';
import {
  COURSE_DETAILS,
  COURSE_MODULES,
  type CourseAttachment,
  type CourseLesson,
} from '@/features/courses/data/coursesScreensData';

function AttachmentIcon({ kind }: { kind: CourseAttachment['kind'] }) {
  const base = 'size-9 shrink-0 rounded-[10px] p-2';
  if (kind === 'pdf') return <FileText aria-hidden="true" className={cn(base, 'bg-status-error-bg text-status-error')} />;
  if (kind === 'html') return <FileCode aria-hidden="true" className={cn(base, 'bg-primary-lightest text-primary')} />;
  return <Presentation aria-hidden="true" className={cn(base, 'bg-status-warning-bg text-status-warning-dark')} />;
}

function LessonRow({ lesson, enrolled }: { lesson: CourseLesson; enrolled: boolean }) {
  const { t } = useTranslation();
  const isCompleted = enrolled && lesson.status === 'completed';
  const isCurrent = enrolled && lesson.status === 'in-progress';

  return (
    <li className="flex items-center gap-3 px-2 py-2">
      <span
        className={cn(
          'flex size-8 shrink-0 items-center justify-center rounded-[8px]',
          isCompleted && 'bg-status-success-bg text-status-success-dark',
          isCurrent && 'bg-primary-lightest text-primary',
          !isCompleted && !isCurrent && 'bg-background-subtle text-text-on-light-muted',
        )}
      >
        {isCompleted ? (
          <Check className="size-4" strokeWidth={3} aria-hidden="true" />
        ) : isCurrent ? (
          <Play className="size-3.5 fill-current" aria-hidden="true" />
        ) : enrolled ? (
          <Video className="size-4" aria-hidden="true" />
        ) : (
          <Lock className="size-3.5" aria-hidden="true" />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            'block break-words font-display text-sm leading-5',
            isCurrent ? 'font-semibold text-text-on-light' : 'font-medium text-text-on-light',
            !enrolled && 'text-text-on-light-secondary',
          )}
        >
          {lesson.title}
        </span>
        <span className="block font-display text-[11px] leading-4 text-text-on-light-muted">
          {isCurrent ? (
            <>
              {t('courses.details.videoLesson')}{' '}
              <span className="text-primary">• {t('courses.details.inProgress')}</span>
            </>
          ) : (
            t('courses.details.videoLesson')
          )}
        </span>
      </span>
      <span className="shrink-0 font-display text-xs text-text-on-light-muted">
        <bdi>{lesson.duration}</bdi>
      </span>
    </li>
  );
}

function AttachmentRow({
  attachment,
  enrolled,
  onDownload,
  busy,
}: {
  attachment: CourseAttachment;
  enrolled: boolean;
  onDownload: (attachment: CourseAttachment) => void;
  busy: boolean;
}) {
  const { t } = useTranslation();

  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <AttachmentIcon kind={attachment.kind} />
      <span className="min-w-0 flex-1">
        <span className="block break-words font-display text-sm font-medium text-text-on-light">
          {attachment.title}
        </span>
        <span className="block font-display text-[11px] text-text-on-light-muted">
          <bdi>{attachment.typeText}</bdi>
        </span>
      </span>
      {enrolled ? (
        <button
          type="button"
          disabled={busy}
          onClick={() => onDownload(attachment)}
          aria-label={t('courses.details.downloadFile', { title: attachment.title })}
          className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border-default text-primary outline-none transition-colors hover:border-primary-lighter hover:bg-primary-lightest focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60"
        >
          <Download className="size-4" aria-hidden="true" />
        </button>
      ) : (
        <Lock className="size-4 shrink-0 text-text-on-light-muted" aria-hidden="true" />
      )}
    </li>
  );
}

// Figma 300:66834 (pre-enrollment), 300:67163 / 300:71934 (enrolled, 13/32)
// and 300:71406 (completed, 32/32).
export default function CourseDetailsPage() {
  const { t } = useTranslation();
  const { id = 'landing-course-1' } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const state = searchParams.get('state');
  const completed = state === 'completed';
  const enrolled = state === 'enrolled' || completed;

  const [openModules, setOpenModules] = useState<number[]>([1, 2]);
  const [openAttachments, setOpenAttachments] = useState<number[]>([2]);
  const [enrolling, setEnrolling] = useState(false);
  const [enrollError, setEnrollError] = useState<string | null>(null);
  const [dialog, setDialog] = useState<'success' | 'failed' | null>(null);
  const [busyAttachment, setBusyAttachment] = useState<string | null>(null);
  const [lastAttachment, setLastAttachment] = useState<CourseAttachment | null>(null);

  const toggleModule = (moduleId: number) => {
    setOpenModules((current) =>
      current.includes(moduleId) ? current.filter((value) => value !== moduleId) : [...current, moduleId],
    );
  };

  const toggleAttachments = (moduleId: number) => {
    setOpenAttachments((current) =>
      current.includes(moduleId) ? current.filter((value) => value !== moduleId) : [...current, moduleId],
    );
  };

  const startEnrollment = async () => {
    setEnrolling(true);
    setEnrollError(null);
    try {
      await enrollCourse(id);
    } catch {
      setEnrollError(t('courses.details.enrollError'));
    } finally {
      setEnrolling(false);
    }
  };

  const startDownload = async (attachment: CourseAttachment) => {
    setLastAttachment(attachment);
    setBusyAttachment(attachment.id);
    try {
      await downloadCourseResource(id, attachment.id);
      setDialog('success');
    } catch {
      setDialog('failed');
    } finally {
      setBusyAttachment(null);
    }
  };

  const rightRail = enrolled ? (
    <CourseLearningPanel showEnrolledRing completed={completed} defaultOpen={completed} />
  ) : (
    <section className="rounded-[24px] bg-primary-darker p-6 text-white shadow-[0_10px_30px_rgba(10,28,70,0.28)]">
      <span className="flex size-11 items-center justify-center rounded-full bg-white/15 text-secondary">
        <Lock className="size-5" aria-hidden="true" />
      </span>
      <h2 className="mt-4 font-display text-2xl font-semibold leading-8">{t('courses.details.readyTitle')}</h2>
      <p className="mt-2 font-display text-sm leading-5 text-text-on-dark-secondary">{t('courses.details.readySubtitle')}</p>

      <button
        type="button"
        disabled={enrolling}
        onClick={() => void startEnrollment()}
        className="mt-6 flex h-11 w-full items-center justify-center rounded-[12px] bg-secondary font-display text-sm font-semibold text-primary-darker outline-none transition-colors hover:bg-secondary-light focus-visible:ring-2 focus-visible:ring-white disabled:opacity-60"
      >
        {t('courses.details.startNow')}
      </button>

      {enrollError && (
        <p role="alert" className="mt-4 rounded-[10px] bg-status-error-bg px-3 py-2 font-display text-xs leading-5 text-status-error-dark">
          {enrollError}
        </p>
      )}
    </section>
  );

  return (
    <CoursesShell rightRail={rightRail}>
      <header>
        <h1 className="font-display text-3xl font-bold leading-10 text-text-on-light sm:text-[40px] sm:leading-[52px]">
          {COURSE_DETAILS.title}
        </h1>
        <p className="mt-4 max-w-[860px] font-display text-sm leading-6 text-text-on-light-secondary sm:text-base">
          {COURSE_DETAILS.description}
        </p>
        <p className="mt-5 flex items-center gap-2 font-display text-xs text-text-on-light-secondary">
          <img src={COURSE_DETAILS.instructorAvatar} alt="" className="size-6 rounded-full object-cover" />
          <span className="font-semibold text-text-on-light">{COURSE_DETAILS.instructor}</span>
          <span>
            <bdi>– {COURSE_DETAILS.instructorRole}</bdi>
          </span>
        </p>
      </header>

      <section aria-labelledby="curriculum-title" className="mt-8">
        <h2 id="curriculum-title" className="font-display text-2xl font-semibold text-text-on-light">
          {t('courses.details.courseCurriculum')}
        </h2>
        <p className="mt-1.5 font-display text-xs text-text-on-light-secondary">{t('courses.details.curriculumMeta')}</p>

        <div className="mt-5 space-y-4">
          {COURSE_MODULES.map((module) => {
            const isOpen = openModules.includes(module.id);
            const attachmentsOpen = openAttachments.includes(module.id);
            return (
              <div
                key={module.id}
                className="overflow-hidden rounded-[14px] border border-border-default bg-background-card"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleModule(module.id)}
                  className="flex w-full items-center gap-3 bg-background-subtle px-4 py-3.5 text-start outline-none hover:bg-primary-lightest focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                >
                  <span
                    className={cn(
                      'flex size-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold',
                      isOpen ? 'bg-primary text-white' : 'bg-white text-text-on-light-secondary',
                    )}
                  >
                    <bdi>{module.id}</bdi>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block break-words font-display text-sm font-semibold text-text-on-light">
                      {module.title}
                    </span>
                    <span className="mt-0.5 block font-display text-xs text-text-on-light-muted">
                      <bdi>{module.meta}</bdi>
                    </span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={cn('size-5 shrink-0 text-text-on-light-muted transition-transform', isOpen && 'rotate-180')}
                  />
                </button>

                {isOpen && (
                  <div className="px-2 py-2">
                    {module.lessons.length > 0 ? (
                      <ul>
                        {module.lessons.map((lesson) => (
                          <LessonRow key={lesson.id} lesson={lesson} enrolled={enrolled} />
                        ))}
                      </ul>
                    ) : (
                      <p className="px-2 py-3 font-display text-xs text-text-on-light-muted">
                        {t('courses.details.previewLocked')}
                      </p>
                    )}
                  </div>
                )}

                {module.attachments && module.attachments.length > 0 && (
                  <div className="border-t border-gray-hairline">
                    <button
                      type="button"
                      aria-expanded={attachmentsOpen}
                      onClick={() => toggleAttachments(module.id)}
                      className="flex w-full items-center gap-3 px-4 py-3.5 text-start outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                    >
                      <Layers className="size-5 shrink-0 text-primary" aria-hidden="true" />
                      <span className="min-w-0 flex-1 font-display text-sm font-semibold text-text-on-light">
                        {t('courses.details.moreAttachments', { number: module.id })}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          'size-5 shrink-0 text-text-on-light-muted transition-transform',
                          !attachmentsOpen && 'rotate-180',
                        )}
                      />
                    </button>

                    {attachmentsOpen && (
                      <ul className="px-2 pb-2">
                        {module.attachments.map((attachment) => (
                          <AttachmentRow
                            key={attachment.id}
                            attachment={attachment}
                            enrolled={enrolled}
                            onDownload={(item) => void startDownload(item)}
                            busy={busyAttachment === attachment.id}
                          />
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <DownloadStatusDialog
        status={dialog}
        onClose={() => setDialog(null)}
        onAction={() => {
          if (dialog === 'success') {
            setDialog(null);
            return;
          }
          setDialog(null);
          if (lastAttachment) void startDownload(lastAttachment);
        }}
      />
    </CoursesShell>
  );
}
