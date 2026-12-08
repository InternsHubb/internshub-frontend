// Placeholder content for the "UI After Updates" course screens.
// There is no courses content API yet: the service layer throws BackendNotConnectedError and
// these literals keep the screens reviewable. Replace with service data when the backend lands.

export type CatalogCourse = {
  id: string;
  title: string;
  category: string;
  instructor: string;
  instructorAvatar: string;
  rating: number;
  duration: string;
  level: string;
  lessons: string;
  tags: string[];
  isRequired?: boolean;
};

export const TRACK_COURSES: CatalogCourse[] = [
  {
    id: 'landing-course-1',
    title: 'UI/UX Product Design Course',
    category: 'UI/UX & Product Design',
    instructor: 'Elena Vasquez',
    instructorAvatar: '/images/course-avatar-elena.webp',
    rating: 4.8,
    duration: '22 hours',
    level: 'Advanced',
    lessons: '40 lessons',
    tags: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
    isRequired: true,
  },
  {
    id: 'landing-course-2',
    title: 'UI/UX Product Design Course',
    category: 'UI/UX & Product Design',
    instructor: 'Elena Vasquez',
    instructorAvatar: '/images/course-avatar-elena.webp',
    rating: 4.8,
    duration: '22 hours',
    level: 'Advanced',
    lessons: '40 lessons',
    tags: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
    isRequired: true,
  },
  {
    id: 'landing-course-3',
    title: 'UI/UX Product Design Course',
    category: 'UI/UX & Product Design',
    instructor: 'Elena Vasquez',
    instructorAvatar: '/images/course-avatar-elena.webp',
    rating: 4.8,
    duration: '22 hours',
    level: 'Advanced',
    lessons: '40 lessons',
    tags: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
    isRequired: true,
  },
  {
    id: 'landing-course-4',
    title: 'UI/UX Product Design Course',
    category: 'UI/UX & Product Design',
    instructor: 'Elena Vasquez',
    instructorAvatar: '/images/course-avatar-elena.webp',
    rating: 4.8,
    duration: '22 hours',
    level: 'Advanced',
    lessons: '40 lessons',
    tags: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
    isRequired: true,
  },
];

export const POPULAR_COURSES: CatalogCourse[] = [
  {
    id: 'popular-landing-1',
    title: 'UI/UX Product Design Course',
    category: 'UI/UX & Product Design',
    instructor: 'Elena Vasquez',
    instructorAvatar: '/images/course-avatar-elena.webp',
    rating: 4.8,
    duration: '22 hours',
    level: 'Advanced',
    lessons: '40 lessons',
    tags: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
  },
  {
    id: 'popular-landing-2',
    title: 'UI/UX Product Design Course',
    category: 'UI/UX & Product Design',
    instructor: 'Elena Vasquez',
    instructorAvatar: '/images/course-avatar-elena.webp',
    rating: 4.8,
    duration: '22 hours',
    level: 'Advanced',
    lessons: '40 lessons',
    tags: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
  },
  {
    id: 'popular-landing-3',
    title: 'UI/UX Product Design Course',
    category: 'UI/UX & Product Design',
    instructor: 'Elena Vasquez',
    instructorAvatar: '/images/course-avatar-elena.webp',
    rating: 4.8,
    duration: '22 hours',
    level: 'Advanced',
    lessons: '40 lessons',
    tags: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
  },
  {
    id: 'popular-landing-4',
    title: 'UI/UX Product Design Course',
    category: 'UI/UX & Product Design',
    instructor: 'Elena Vasquez',
    instructorAvatar: '/images/course-avatar-elena.webp',
    rating: 4.8,
    duration: '22 hours',
    level: 'Advanced',
    lessons: '40 lessons',
    tags: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
  },
];

export type RequiredCourseStatus = 'completed' | 'in-progress' | 'not-started';

export type RequiredCourse = {
  id: string;
  index: number;
  title: string;
  status: RequiredCourseStatus;
  progress?: number;
};

export const REQUIRED_COURSES: RequiredCourse[] = [
  { id: 'python', index: 1, title: 'Python Programming', status: 'completed' },
  { id: 'data-analysis', index: 2, title: 'Data Analysis', status: 'in-progress', progress: 60 },
  { id: 'machine-learning', index: 3, title: 'Machine Learning', status: 'not-started' },
  { id: 'gen-ai', index: 4, title: 'Generative AI & LLMs', status: 'not-started' },
];

export const TRACK_OPTIONS = [
  'Web Development',
  'Data Science',
  'UI/UX Design',
  'Product Management',
  'Marketing',
  'Mobile Development',
] as const;

export const LEVEL_OPTIONS = ['Beginner', 'Intermediate', 'Advanced'] as const;

// Placeholder prices shown in the 6m / 12m upgrade cards. The Figma file reverses the two
// values (12 months is cheaper than 6 months); kept literal and flagged in FIGMA_PROGRESS.md.
export const UPGRADE_PLANS = [
  {
    id: '6m',
    months: 6,
    pricePerMonth: 5499,
    popular: true,
    features: [
      'Access to all published courses',
      'Internship included',
      '6 mentorship sessions',
      'Course & internship certificates',
    ],
  },
  {
    id: '12m',
    months: 12,
    pricePerMonth: 3499,
    popular: false,
    features: [
      '6 months of courses first',
      'Internship after the courses',
      '12 mentorship sessions',
      '3 certificates + Graduation page',
    ],
  },
] as const;

export type LessonStatus = 'completed' | 'in-progress' | 'unstarted';

export type CourseLesson = {
  id: string;
  title: string;
  type: string;
  duration: string;
  status: LessonStatus;
};

export type CourseAttachment = {
  id: string;
  title: string;
  typeText: string;
  kind: 'pdf' | 'html' | 'slides';
};

export type CourseModule = {
  id: number;
  title: string;
  meta: string;
  lessons: CourseLesson[];
  attachments?: CourseAttachment[];
};

const DEMO_LESSONS: CourseLesson[] = [
  { id: 'l-1', title: 'What is UI/UX Design?', type: 'Video Lesson', duration: '12:30', status: 'completed' },
  { id: 'l-2', title: 'History of Digital Design', type: 'Video Lesson', duration: '08:45', status: 'completed' },
  {
    id: 'l-3',
    title: 'Understanding User-Centered Design',
    type: 'Video Lesson • In Progress',
    duration: '15:10',
    status: 'in-progress',
  },
  { id: 'l-4', title: 'The Design Thinking Process', type: 'Video Lesson', duration: '18:20', status: 'unstarted' },
  { id: 'l-5', title: 'Tools of the Trade: Figma Basics', type: 'Video Lesson', duration: '25:00', status: 'unstarted' },
];

const DEMO_ATTACHMENTS: CourseAttachment[] = [
  { id: 'att-1', title: 'What is UI/UX Design?', typeText: 'pdf file', kind: 'pdf' },
  { id: 'att-2', title: 'Understanding User-Centered Design', typeText: 'html file', kind: 'html' },
  { id: 'att-3', title: 'Tools of the Trade: Figma Basics', typeText: 'power point slides', kind: 'slides' },
];

export const COURSE_ATTACHMENTS: CourseAttachment[] = DEMO_ATTACHMENTS;

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 1,
    title: 'Module 1: Introduction to UI/UX',
    meta: '5 lessons • 1h 20m',
    lessons: DEMO_LESSONS,
    attachments: DEMO_ATTACHMENTS,
  },
  {
    id: 2,
    title: 'Module 2: Design Principles',
    meta: '6 lessons • 2h 05m',
    lessons: DEMO_LESSONS.map((lesson, index) => ({
      ...lesson,
      id: `m2-${index}`,
      status: 'unstarted',
      type: 'Video Lesson',
    })),
    attachments: DEMO_ATTACHMENTS.map((item) => ({ ...item, id: `m2-${item.id}` })),
  },
  { id: 3, title: 'Module 3: User Research & Personas', meta: '5 lessons • 1h 45m', lessons: [] },
  { id: 4, title: 'Module 4: Wireframing & Prototyping', meta: '7 lessons • 3h 10m', lessons: [] },
  { id: 5, title: 'Module 5: Visual Design & Typography', meta: '5 lessons • 2h 30m', lessons: [] },
  { id: 6, title: 'Module 6: Portfolio & Career Prep', meta: '4 lessons • 1h 30m', lessons: [] },
];

export type LearningPanelModule = {
  id: number;
  title: string;
  lessons: { id: string; title: string; meta: string; status: LessonStatus; current?: boolean }[];
};

export const LEARNING_PANEL_MODULES: LearningPanelModule[] = [
  {
    id: 1,
    title: 'Module 1: Foundations',
    lessons: [
      { id: 'p-1', title: 'Intro to UX Thinking', meta: '8 min', status: 'completed' },
      { id: 'p-2', title: 'User Research Basics', meta: '15 min', status: 'completed' },
    ],
  },
  {
    id: 2,
    title: 'Module 2: Wireframing',
    lessons: [
      { id: 'p-3', title: 'Low-Fidelity Sketches', meta: '12 min', status: 'completed' },
      { id: 'p-4', title: 'Digital Wireframes', meta: '20 min', status: 'completed' },
    ],
  },
  {
    id: 3,
    title: 'Module 3: Prototyping',
    lessons: [
      { id: 'p-5', title: 'Prototyping Principles', meta: '10 min', status: 'completed' },
      { id: 'p-6', title: 'Building Interactive Prototypes', meta: '10 min • Remaining', status: 'in-progress', current: true },
      { id: 'p-7', title: 'Overlays & Micro-interactions', meta: '18 min', status: 'unstarted' },
      { id: 'p-8', title: 'Prototype Testing', meta: '14 min', status: 'unstarted' },
    ],
  },
  {
    id: 4,
    title: 'Module 4: Handoff & Dev',
    lessons: [
      { id: 'p-9', title: 'Design Specs & Tokens', meta: '16 min', status: 'unstarted' },
      { id: 'p-10', title: 'Developer Collaboration', meta: '22 min', status: 'unstarted' },
    ],
  },
];

export const COURSE_STATS = {
  lessonCount: 32,
  completedLessons: 13,
  totalHours: 18,
  moduleLessons: 19,
  moduleCompleted: 13,
  progress: 35,
} as const;

export const PROFILE = {
  name: 'Merna Adel',
  role: 'UI/UX Designer',
  primaryTrack: 'UI/UX Design',
  internship: 'DesignCraft Agency',
  initials: 'MA',
  compositeScore: 87,
} as const;

// Literal Figma copy for 300:66834 / 67163 / 71934 / 71406: the title says "Data Analysis"
// while the curriculum below is UI/UX. Kept as designed and flagged in FIGMA_PROGRESS.md.
export const COURSE_DETAILS = {
  title: 'Master Data Analysis from Scratch to Insights',
  track: 'Data Analytics',
  instructor: 'Elena Vasquez',
  instructorRole: 'Head of Open Source Applications of aaa Company',
  instructorAvatar: '/images/course-avatar-elena.webp',
  rating: 4.8,
  students: '4,230+',
  weeks: 8,
  level: 'Intermediate',
  lessons: 32,
  hours: 18,
  description:
    'Learn how to analyze data, create interactive dashboards, and turn raw data into meaningful insights using Excel, SQL, Python, and Power BI.',
} as const;

// Literal video-page copy from 300:67693 / 300:68077 / 300:68461. The lesson list in the
// learning panel uses the shorter "Building Interactive Prototypes" title.
export const COURSE_VIDEO = {
  title: 'Building Interactive Prototypes in Figma',
  description:
    "Learn how to transform static designs into interactive, clickable prototypes using Figma's prototyping tools. We'll cover transitions, overlays, and smart animate.",
  duration: '32 min',
  module: 3,
} as const;
