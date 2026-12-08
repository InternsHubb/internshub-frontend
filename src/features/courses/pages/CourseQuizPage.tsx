import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Check, X } from 'lucide-react';

import { courseDetailsPath, courseQuizPath } from '@/app/routes';
import { cn } from '@/shared/utils/cn';

import { CoursesShell } from '@/features/courses/components/CoursesShell';
import { submitQuizAttempt } from '@/features/courses/services/coursesService';

type QuizView =
  | 'in-progress'
  | 'last-question'
  | 'review-pass'
  | 'review-fail'
  | 'result-pass'
  | 'result-fail';

const TOTAL_QUESTIONS = 20;
const PASSING_SCORE = 70;
const PREVIEW_ANSWERED = 4;

// Figma 300:72327, 367:37070, 300:72472, 300:72619, 300:72767 and 300:72921 all
// show the same placeholder question, and the review pills disagree with the
// score cards (3 wrong pills would be 85%, not 90%). Those frames are kept
// literal here: placeholder question, visible wrong pills, hidden wrong pills
// inferred only to match the stated score.
const QUIZ_QUESTION = {
  text: 'What is the main purpose of Data Analysis?',
  options: [
    { key: 'A', label: 'To store large amounts of data' },
    { key: 'B', label: 'To transform raw data into meaningful insights' },
    { key: 'C', label: 'To design websites and applications' },
    { key: 'D', label: 'To write computer operating systems' },
  ],
  correctAnswer: 'B',
};

const REVIEW_WRONG_PASS: ReadonlySet<number> = new Set([1, 4, 5]);
const REVIEW_WRONG_FAIL: ReadonlySet<number> = new Set([1, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15]);

function readView(value: string | null): QuizView {
  switch (value) {
    case 'last-question':
    case 'review-pass':
    case 'review-fail':
    case 'result-pass':
    case 'result-fail':
      return value;
    default:
      return 'in-progress';
  }
}

function initialSelections(view: QuizView): Record<number, string> {
  const selections: Record<number, string> = {};
  if (view === 'last-question') {
    for (let index = 0; index < TOTAL_QUESTIONS; index += 1) selections[index] = 'B';
    return selections;
  }
  if (view === 'in-progress') {
    for (let index = 0; index < PREVIEW_ANSWERED; index += 1) selections[index] = 'B';
  }
  return selections;
}

function initialIndex(view: QuizView) {
  if (view === 'last-question') return TOTAL_QUESTIONS - 1;
  if (view === 'in-progress') return PREVIEW_ANSWERED - 1;
  return 0;
}

function isReviewView(view: QuizView) {
  return view === 'review-pass' || view === 'review-fail';
}

function isResultView(view: QuizView) {
  return view === 'result-pass' || view === 'result-fail';
}

function wrongInReview(view: QuizView, index: number) {
  return (view === 'review-fail' ? REVIEW_WRONG_FAIL : REVIEW_WRONG_PASS).has(index);
}

function ScoreCard({
  variant,
  score,
  passing,
  className,
}: {
  variant: 'review' | 'result';
  score: number;
  passing: number;
  className?: string;
}) {
  const { t } = useTranslation();
  const passed = score >= passing;

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[28px] bg-primary-lightest text-center shadow-card',
        variant === 'review'
          ? 'flex h-[230px] w-full flex-col items-center justify-center gap-3 px-6'
          : 'w-full px-6 py-9',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute end-0 top-0 size-9 bg-background-card [clip-path:polygon(0_0,100%_0,100%_100%)]"
      />
      {variant === 'result' && (
        <span
          aria-hidden="true"
          className={cn(
            'mx-auto mb-6 flex size-24 items-center justify-center rounded-full',
            passed ? 'bg-status-success text-status-success-light' : 'bg-status-error text-white',
          )}
        >
          {passed ? (
            <Check className="size-12" strokeWidth={4} aria-hidden="true" />
          ) : (
            <X className="size-12" strokeWidth={4} aria-hidden="true" />
          )}
        </span>
      )}

      {variant === 'review' ? (
        <>
          <p className="font-display text-xl font-semibold leading-7 text-text-on-light">
            {t('courses.quiz.yourScore')}
          </p>
          <p className="font-display text-[56px] font-bold leading-none text-text-on-light">{score}%</p>
        </>
      ) : (
        <>
          <p className="font-display text-xl font-semibold leading-7 text-text-on-light">
            {t('courses.quiz.yourScoreValue', { score })}
          </p>
          <p className="mt-2 font-display text-xl leading-7 text-text-on-light-secondary">
            {t('courses.quiz.passingScoreValue', { score: passing })}
          </p>
        </>
      )}
    </div>
  );
}

export default function CourseQuizPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id = 'landing-course-1' } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const view = readView(searchParams.get('state'));

  const [selections, setSelections] = useState<Record<number, string>>(() => initialSelections(view));
  const [currentIndex, setCurrentIndex] = useState(() => initialIndex(view));
  // The failed-review frame shows a wrong answer highlighted while Q1 is green;
  // the identical placeholder questions make that consistent only if Q2 is open.
  const [reviewIndex, setReviewIndex] = useState(() => (view === 'review-fail' ? 1 : 0));
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  useEffect(() => {
    setSelections(initialSelections(view));
    setCurrentIndex(initialIndex(view));
    setReviewIndex(view === 'review-fail' ? 1 : 0);
    setSubmitError(false);
  }, [view]);

  const goTo = (next: QuizView) => navigate(`${courseQuizPath(id)}?state=${next}`);
  const goToCourse = () => navigate(`${courseDetailsPath(id)}?state=enrolled`);
  const goToCertificate = () => navigate(`${courseDetailsPath(id)}?state=completed`);

  const review = isReviewView(view);
  const reviewPassed = view === 'review-pass';
  const activeIndex = review ? reviewIndex : currentIndex;
  const isLast = currentIndex === TOTAL_QUESTIONS - 1;
  const answeredCount = review
    ? PREVIEW_ANSWERED
    : view === 'last-question'
      ? TOTAL_QUESTIONS
      : Object.keys(selections).length;
  const progressPercent =
    review || view === 'last-question' ? 100 : Math.round((answeredCount / TOTAL_QUESTIONS) * 100);

  const selectedKey = review
    ? wrongInReview(view, activeIndex)
      ? 'C'
      : QUIZ_QUESTION.correctAnswer
    : selections[activeIndex];

  const selectOption = (key: string) => {
    if (review) return;
    setSelections((previous) => ({ ...previous, [currentIndex]: key }));
  };

  const submitQuiz = async () => {
    setSubmitError(false);
    setSubmitting(true);
    try {
      await submitQuizAttempt(id, selections);
    } catch {
      setSubmitError(true);
    } finally {
      setSubmitting(false);
    }
  };

  const renderPills = () => (
    <ol className="flex flex-col gap-4">
      {Array.from({ length: TOTAL_QUESTIONS }, (_, index) => {
        const isActive = index === activeIndex;
        let pillClass = 'bg-gray-lighter text-text-on-light hover:bg-gray-soft';
        let badgeClass = 'bg-background-card text-text-on-light';

        if (review) {
          if (wrongInReview(view, index)) {
            pillClass = 'bg-status-error-border text-text-on-light';
          } else {
            pillClass = 'bg-status-success text-white';
            badgeClass = 'bg-white text-status-success-dark';
          }
        } else if (isActive) {
          pillClass = 'bg-primary-dark text-white';
          badgeClass = 'bg-white text-primary-dark';
        } else if (selections[index] !== undefined) {
          pillClass = 'bg-status-success-border text-text-on-light';
          badgeClass = 'bg-white text-text-on-light';
        }

        return (
          <li key={index}>
            <button
              type="button"
              onClick={() => (review ? setReviewIndex(index) : setCurrentIndex(index))}
              className={cn(
                'flex h-[62px] w-full items-center gap-3 rounded-pill px-5 text-start outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary',
                pillClass,
              )}
            >
              <span
                className={cn(
                  'flex size-7 shrink-0 items-center justify-center rounded-[7px] font-display text-[11px] font-semibold',
                  badgeClass,
                )}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="truncate font-display text-lg font-medium">
                {t('courses.quiz.questionLabel', { number: index + 1 })}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );

  const renderOptions = () => (
    <div className="flex flex-col gap-4" role="group" aria-label={QUIZ_QUESTION.text}>
      {QUIZ_QUESTION.options.map((option) => {
        const isCorrect = option.key === QUIZ_QUESTION.correctAnswer;
        const isSelected = option.key === selectedKey;

        let optionClass = 'border-transparent bg-background-page';
        if (review) {
          if (isCorrect) {
            optionClass =
              reviewPassed
                ? 'border-status-success-dark bg-status-success-border'
                : 'border-transparent bg-status-success-border';
          } else if (isSelected) {
            optionClass = 'border-status-error bg-status-error-bg';
          }
        } else if (isSelected) {
          optionClass = 'border-primary-darker bg-primary-lighter';
        }

        return (
          <button
            key={option.key}
            type="button"
            disabled={review}
            aria-pressed={!review ? isSelected : undefined}
            onClick={() => selectOption(option.key)}
            className={cn(
              'flex min-h-[64px] items-center rounded-pill border-2 px-7 py-3 text-start font-display text-base leading-7 text-text-on-light outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary sm:text-lg',
              optionClass,
              review ? 'cursor-default' : 'hover:bg-gray-lighter',
            )}
          >
            <bdi>
              {option.key}. {option.label}
            </bdi>
          </button>
        );
      })}
    </div>
  );

  const primaryButton =
    'flex h-12 w-full items-center justify-center rounded-pill bg-primary px-6 font-display text-base font-semibold text-white outline-none transition-colors hover:bg-primary-dark focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-60';
  const outlineButton =
    'flex h-12 w-full items-center justify-center rounded-pill border border-primary bg-background-card px-6 font-display text-base font-semibold text-primary-dark outline-none transition-colors hover:bg-primary-lightest focus-visible:ring-2 focus-visible:ring-primary';

  const renderQuiz = () => (
    <div className="relative">
      <h1 className="font-display text-[32px] font-bold leading-tight text-text-on-light sm:text-[40px] lg:text-[48px]">
        {t('courses.quiz.title')}
      </h1>

      <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10">
        <div>
          <div className="flex items-center justify-between gap-4 font-display text-sm font-semibold text-primary">
            <span>{t('courses.quiz.answeredOf', { answered: answeredCount, total: TOTAL_QUESTIONS })}</span>
            <span>{t('courses.quiz.questionsCount', { count: TOTAL_QUESTIONS })}</span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-pill bg-primary-lightest">
            <div
              className={cn(
                'h-full rounded-pill',
                review
                  ? reviewPassed
                    ? 'bg-linear-to-r from-status-success-light to-status-success'
                    : 'bg-linear-to-r from-status-error-border to-status-error'
                  : 'bg-linear-to-r from-primary-deep to-primary-dark',
              )}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <h2 className="mt-7 font-display text-lg font-medium leading-8 text-text-on-light sm:text-xl">
            <bdi>{QUIZ_QUESTION.text}</bdi>
          </h2>

          <div className="mt-6">{renderOptions()}</div>

          {review ? (
            <div className="mt-8 flex flex-col gap-4">
              {reviewPassed ? (
                <button type="button" onClick={goToCertificate} className={primaryButton}>
                  {t('courses.quiz.takeYourCertificate')}
                </button>
              ) : (
                <>
                  <button type="button" onClick={() => goTo('in-progress')} className={primaryButton}>
                    {t('courses.quiz.takeQuizAgain')}
                  </button>
                  <button type="button" onClick={goToCourse} className={outlineButton}>
                    {t('courses.quiz.backToCourses')}
                  </button>
                </>
              )}
            </div>
          ) : (
            <>
              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
                  disabled={currentIndex === 0}
                  className={cn(outlineButton, 'sm:w-[172px]')}
                >
                  {t('courses.quiz.previous')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (isLast) void submitQuiz();
                    else setCurrentIndex((index) => Math.min(TOTAL_QUESTIONS - 1, index + 1));
                  }}
                  disabled={submitting}
                  className={cn(primaryButton, 'sm:w-[172px]')}
                >
                  {t(isLast ? 'courses.quiz.results' : 'courses.quiz.next')}
                </button>
              </div>

              {submitError && (
                <p role="alert" className="mt-4 font-display text-sm font-medium text-status-error">
                  {t('courses.quiz.submitError')}
                </p>
              )}

              <ul className="mt-8 list-disc space-y-1 ps-5 font-display text-base leading-7 text-text-on-light-muted">
                <li>{t('courses.quiz.rulePassing')}</li>
                <li>{t('courses.quiz.ruleAttempts')}</li>
              </ul>
            </>
          )}
        </div>

        <div className={cn('flex flex-col gap-6', review ? 'lg:pt-[254px]' : 'lg:pt-7')}>
          {review && (
            <ScoreCard
              variant="review"
              score={reviewPassed ? 90 : 45}
              passing={PASSING_SCORE}
              className="lg:absolute lg:end-0 lg:top-0 lg:w-[300px]"
            />
          )}
          {renderPills()}
        </div>
      </div>
    </div>
  );

  const renderResult = () => {
    const failed = view === 'result-fail';

    return (
      <section className="relative mx-auto flex w-full max-w-[1000px] flex-col items-center pb-2 text-center">
        <ScoreCard
          variant="result"
          score={failed ? 40 : 90}
          passing={PASSING_SCORE}
          className="mx-auto mb-8 w-full max-w-[300px] lg:absolute lg:end-0 lg:top-0 lg:mb-0"
        />

        <img
          src={failed ? '/assets/courses/quiz-fail.png' : '/assets/courses/quiz-pass.png'}
          alt=""
          aria-hidden="true"
          className={cn('object-contain', failed ? 'w-full max-w-[510px]' : 'w-full max-w-[430px]')}
        />

        <h1 className="mt-6 font-display text-3xl font-bold leading-tight text-text-on-light sm:text-4xl">
          {t(failed ? 'courses.quiz.failedTitle' : 'courses.quiz.passedTitle')}
        </h1>

        {failed ? (
          <>
            <p className="mt-6 max-w-[1040px] font-display text-lg font-semibold leading-8 text-text-on-light sm:text-xl">
              {t('courses.quiz.failedScoreLine', { score: 45 })}
            </p>
            <p className="mt-4 max-w-[880px] font-display text-base leading-7 text-text-on-light-secondary sm:text-lg">
              {t('courses.quiz.failedHint')}
            </p>
          </>
        ) : (
          <p className="mt-6 max-w-[880px] font-display text-base leading-7 text-text-on-light-secondary sm:text-lg">
            {t('courses.quiz.passedBody')}
          </p>
        )}

        <div className="mt-8 flex w-full max-w-[996px] flex-col gap-4">
          <button
            type="button"
            onClick={failed ? () => goTo('in-progress') : goToCertificate}
            className={primaryButton}
          >
            {t(failed ? 'courses.quiz.takeQuizAgain' : 'courses.quiz.resultTakeCertificate')}
          </button>
          <button
            type="button"
            onClick={() => goTo(failed ? 'review-fail' : 'review-pass')}
            className={outlineButton}
          >
            {t('courses.quiz.reviewAnswers')}
          </button>
        </div>
      </section>
    );
  };

  return (
    <CoursesShell showSidebar={false}>{isResultView(view) ? renderResult() : renderQuiz()}</CoursesShell>
  );
}
