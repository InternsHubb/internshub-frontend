import type {
  InterviewScriptQuestion,
  OnboardingTrackId,
} from '@/features/onboarding/types/onboarding.types';

/**
 * DEVELOPMENT PREVIEW MOCK DATA — Deterministic Controlled Interview Script.
 * No AI backend is called; questions follow fixed track-matched preview scripts.
 */

export const INTERVIEW_MAX_ATTEMPTS = 2;
export const INTERVIEW_DURATION_LABEL = '20 - 25';
export const INTERVIEW_WINDOW_DAYS = 15;

export const INTERVIEW_SCRIPTS_BY_TRACK: Record<
  OnboardingTrackId,
  ReadonlyArray<InterviewScriptQuestion>
> = {
  frontend: [
    {
      index: 1,
      topicKey: 'React & Rendering',
      promptKey: 'onboarding.aiInterview.scripts.fe.q1',
      defaultPrompt:
        'How do keys work in React lists, and what issues can appear when using array indexes as keys?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.fe.a1',
      defaultSampleAnswer:
        'Keys identify each item across renders so React reconciles DOM changes cleanly without mixing component state when items reorder.',
      timeLimitSeconds: 120,
    },
    {
      index: 2,
      topicKey: 'JavaScript Fundamentals',
      promptKey: 'onboarding.aiInterview.scripts.fe.q2',
      defaultPrompt:
        'Explain the difference between let, const and var in JavaScript. When would you use each one?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.fe.a2',
      defaultSampleAnswer:
        'var is function-scoped and can be redeclared, so I avoid it, while let and const are block-scoped. I use const by default, and let only when the value needs to change, like counters.',
      timeLimitSeconds: 120,
    },
    {
      index: 3,
      topicKey: 'Accessibility & CSS',
      promptKey: 'onboarding.aiInterview.scripts.fe.q3',
      defaultPrompt:
        'What practices do you follow to make interactive forms accessible for keyboard and screen-reader users?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.fe.a3',
      defaultSampleAnswer:
        'Use native labels linked to inputs, clear focus-visible outlines, aria-invalid attributes, and descriptive validation error announcements.',
      timeLimitSeconds: 120,
    },
  ],
  uiux: [
    {
      index: 1,
      topicKey: 'Design Systems',
      promptKey: 'onboarding.aiInterview.scripts.ux.q1',
      defaultPrompt:
        'How do semantic design tokens help a design and engineering team keep a product consistent across releases?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.ux.a1',
      defaultSampleAnswer:
        'Semantic tokens separate visual intent from raw hex values, allowing consistent theming and predictable handoff.',
      timeLimitSeconds: 120,
    },
    {
      index: 2,
      topicKey: 'Usability',
      promptKey: 'onboarding.aiInterview.scripts.ux.q2',
      defaultPrompt:
        'Describe how you validate a multi-step onboarding flow before handing specifications over to developers.',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.ux.a2',
      defaultSampleAnswer:
        'Run task-based usability tests on empty, loading, error, and completion states to catch friction early.',
      timeLimitSeconds: 120,
    },
    {
      index: 3,
      topicKey: 'Hierarchy',
      promptKey: 'onboarding.aiInterview.scripts.ux.q3',
      defaultPrompt:
        'How do you prioritize hierarchy and clarity on data-heavy dashboard screens?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.ux.a3',
      defaultSampleAnswer:
        'Group related metrics into scannable cards, use clear typographic contrast, and limit primary actions per section.',
      timeLimitSeconds: 120,
    },
  ],
  backend: [
    {
      index: 1,
      topicKey: 'REST & Contracts',
      promptKey: 'onboarding.aiInterview.scripts.be.q1',
      defaultPrompt:
        'What is the difference between idempotent and non-idempotent HTTP methods when designing API endpoints?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.be.a1',
      defaultSampleAnswer:
        'GET, PUT, and DELETE are idempotent so safe retries do not duplicate mutations, unlike standard POST requests.',
      timeLimitSeconds: 120,
    },
    {
      index: 2,
      topicKey: 'Databases',
      promptKey: 'onboarding.aiInterview.scripts.be.q2',
      defaultPrompt:
        'How do you diagnose a slow query in a relational database and decide whether an index is appropriate?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.be.a2',
      defaultSampleAnswer:
        'Inspect the execution plan to locate full table scans on filter/join columns, and weigh read speedup against write overhead.',
      timeLimitSeconds: 120,
    },
    {
      index: 3,
      topicKey: 'Error Handling',
      promptKey: 'onboarding.aiInterview.scripts.be.q3',
      defaultPrompt:
        'Why should API validation happen at the boundary rather than deep inside persistence layers?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.be.a3',
      defaultSampleAnswer:
        'Boundary validation catches malformed inputs early and returns clear client errors before spending database resources.',
      timeLimitSeconds: 120,
    },
  ],
  mobile: [
    {
      index: 1,
      topicKey: 'Widget Tree & Performance',
      promptKey: 'onboarding.aiInterview.scripts.mb.q1',
      defaultPrompt:
        'How do you prevent unnecessary widget rebuilds in a complex scrolling screen in Flutter?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.mb.a1',
      defaultSampleAnswer:
        'Use const constructors, ListView.builder, and scoped state listeners so only affected subtrees rebuild.',
      timeLimitSeconds: 120,
    },
    {
      index: 2,
      topicKey: 'Offline Resilience',
      promptKey: 'onboarding.aiInterview.scripts.mb.q2',
      defaultPrompt:
        'How should a mobile app handle flaky network connections during a multi-step submission?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.mb.a2',
      defaultSampleAnswer:
        'Keep clear local draft state, disable duplicate submissions, and expose deterministic retry controls.',
      timeLimitSeconds: 120,
    },
    {
      index: 3,
      topicKey: 'Responsive UI',
      promptKey: 'onboarding.aiInterview.scripts.mb.q3',
      defaultPrompt:
        'How do you adapt layouts cleanly across small phones and large tablet screens?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.mb.a3',
      defaultSampleAnswer:
        'Use LayoutBuilder constraints, SafeArea insets, and flexible flex/grid proportions rather than hardcoded widths.',
      timeLimitSeconds: 120,
    },
  ],
  data: [
    {
      index: 1,
      topicKey: 'SQL Analytics',
      promptKey: 'onboarding.aiInterview.scripts.da.q1',
      defaultPrompt:
        'Compare GROUP BY aggregations with window functions in SQL and give an example of each.',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.da.a1',
      defaultSampleAnswer:
        'GROUP BY collapses rows into summaries per key, whereas window functions compute running metrics while keeping each row.',
      timeLimitSeconds: 120,
    },
    {
      index: 2,
      topicKey: 'Data Quality',
      promptKey: 'onboarding.aiInterview.scripts.da.q2',
      defaultPrompt:
        'What validation checks do you run before trusting a newly ingested dataset for reporting?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.da.a2',
      defaultSampleAnswer:
        'Verify row counts, null ratios, primary key uniqueness, and date/range anomalies.',
      timeLimitSeconds: 120,
    },
    {
      index: 3,
      topicKey: 'Pipelines',
      promptKey: 'onboarding.aiInterview.scripts.da.q3',
      defaultPrompt:
        'Why should analytics ingestion jobs be designed to be re-runnable without duplicating records?',
      sampleAnswerKey: 'onboarding.aiInterview.scripts.da.a3',
      defaultSampleAnswer:
        'Idempotent partition overwrites or upserts allow safe recovery after transient pipeline failures.',
      timeLimitSeconds: 120,
    },
  ],
};
