export interface LandingUiCopy {
  nav: {
    brand: string;
    home: string;
    internship: string;
    recruitment: string;
    pricing: string;
    about: string;
    contact: string;
  };
  hero: {
    line1: string;
    line2: string;
    highlight: string;
    exploreCourses: string;
    ratingScore: string;
    lovedBy: string;
    heroAlt: string;
  };
  services: {
    chip: string;
    title: string;
    subtitle: string;
    learnMore: string;
  };
  work: {
    title: string;
    subtitle: string;
  };
  mentorship: {
    cta: string;
    badgeExpert: string;
    badgeTopMentor: string;
  };
  pricing: {
    chip: string;
    startNow: string;
  };
  testimonials: {
    chip: string;
  };
  video: {
    overviewCaption: string;
    durationLabel: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  footer: {
    description: string;
    copyright: string;
    newsletterTitle: string;
    newsletterBody: string;
    newsletterCta: string;
  };
}

export const LANDING_UI_COPY: Record<'en' | 'ar', LandingUiCopy> = {
  en: {
    nav: {
      brand: 'InternsHub',
      home: 'Home',
      internship: 'Internship',
      recruitment: 'Recruitment',
      pricing: 'Pricing',
      about: 'About Us',
      contact: 'Contact Us',
    },
    hero: {
      line1: 'Learn Skills. Gain',
      line2: 'Experience. Build',
      highlight: 'Your Career.',
      exploreCourses: 'Explore Courses',
      ratingScore: '4.9',
      lovedBy: 'Loved by 12,000+ learners',
      heroAlt: 'Learners collaborating together at InternsHub',
    },
    services: {
      chip: 'OUR PATH',
      title: 'Everything You Need to Become Job-Ready',
      subtitle: 'A clear path from your first lesson to your first role.',
      learnMore: 'Learn more',
    },
    work: {
      title: 'Real Work, Real Skills',
      subtitle: 'Four ways you practice like a team inside a real company.',
    },
    mentorship: {
      cta: 'Explore Mentorship',
      badgeExpert: 'Expert',
      badgeTopMentor: 'Top Mentor',
    },
    pricing: {
      chip: 'PRICING',
      startNow: 'Start Now',
    },
    testimonials: {
      chip: 'TESTIMONIALS',
    },
    video: {
      overviewCaption: 'Watch the project overview',
      durationLabel: '1:13',
      ctaTitle: 'Ready to take your career to the next level?',
      ctaSubtitle: 'Join InternsHub and start building real experience today.',
      ctaButton: 'Sign Up Free',
    },
    footer: {
      description:
        'A learning platform that helps you build practical skills from zero to pro, with clear paths and real projects.',
      copyright: 'InternsHub. All rights reserved.',
      newsletterTitle: 'Start Learning Today',
      newsletterBody:
        'Join a community of curious learners and get the latest courses, tips, and opportunities straight to your inbox.',
      newsletterCta: 'Join Now',
    },
  },
  ar: {
    nav: {
      brand: 'InternsHub',
      home: 'الرئيسية',
      internship: 'التدريب',
      recruitment: 'التوظيف',
      pricing: 'الأسعار',
      about: 'من نحن',
      contact: 'تواصل معنا',
    },
    hero: {
      line1: 'تعلّم المهارات. اكتسب',
      line2: 'الخبرة. ابنِ',
      highlight: 'مسارك المهني.',
      exploreCourses: 'استكشف الدورات',
      ratingScore: '4.9',
      lovedBy: 'يثق بنا أكثر من 12,000 متعلم',
      heroAlt: 'متعلمون يتعاونون معاً في InternsHub',
    },
    services: {
      chip: 'مسارنا',
      title: 'كل ما تحتاجه لتصبح جاهزاً لسوق العمل',
      subtitle: 'مسار واضح من أول درس حتى أول وظيفة.',
      learnMore: 'اعرف المزيد',
    },
    work: {
      title: 'عمل حقيقي، مهارات حقيقية',
      subtitle: 'أربع طرق تتدرب بها كفريق داخل شركة حقيقية.',
    },
    mentorship: {
      cta: 'استكشف الإرشاد',
      badgeExpert: 'خبير',
      badgeTopMentor: 'مرشد متميز',
    },
    pricing: {
      chip: 'الباقات',
      startNow: 'ابدأ الآن',
    },
    testimonials: {
      chip: 'آراء المتعلمين',
    },
    video: {
      overviewCaption: 'شاهد النظرة العامة للمشروع',
      durationLabel: '1:13',
      ctaTitle: 'هل أنت مستعد للانتقال بمسارك المهني إلى المستوى التالي؟',
      ctaSubtitle: 'انضم إلى InternsHub وابدأ في بناء خبرة حقيقية اليوم.',
      ctaButton: 'سجّل مجاناً',
    },
    footer: {
      description:
        'منصة تعليمية تساعدك على بناء مهارات عملية من الصفر للاحتراف عبر مسارات واضحة ومشاريع حقيقية.',
      copyright: 'InternsHub. جميع الحقوق محفوظة.',
      newsletterTitle: 'ابدأ التعلّم اليوم',
      newsletterBody:
        'انضم إلى مجتمع المتعلمين واحصل على أحدث الدورات والنصائح والفرص مباشرة في بريدك.',
      newsletterCta: 'اشترك الآن',
    },
  },
};
