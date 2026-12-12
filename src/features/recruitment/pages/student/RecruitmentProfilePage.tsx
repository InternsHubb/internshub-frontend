import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Code2,
  Eye,
  Globe,
  Pencil,
  Plus,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { ROUTES } from '@/app/routes';
import { Modal } from '@/shared/components/ui/Modal';
import { projectDescriptions } from '@/features/recruitment/data/student/mockRecruitmentData';
import { useRecruitment } from '@/features/recruitment/context/RecruitmentContext';
import { PageHeader } from '@/features/recruitment/components/student/PageHeader';
import {
  RECRUITMENT_NAVY_BUTTON,
  RECRUITMENT_PRIMARY_BUTTON,
  RECRUITMENT_SECONDARY_BUTTON,
  RECRUITMENT_SHELL_CARD,
  RECRUITMENT_WHITE_BUTTON,
} from '@/features/recruitment/components/student/ui';

const CERTIFICATES = [
  {
    id: 'uiux-fundamentals',
    title: 'UI/UX Design Fundamentals',
    issuer: 'InternsHub Academy · Aug 2024',
    credentialId: 'IH-2024-0192',
    icon: 'award' as const,
  },
  {
    id: 'react-patterns',
    title: 'React Advanced Patterns',
    issuer: 'InternsHub Academy · Sep 2024',
    credentialId: 'IH-2026-0441',
    icon: 'code' as const,
  },
  {
    id: 'figma-mastery',
    title: 'Figma Mastery',
    issuer: 'InternsHub Academy · Oct 2024',
    credentialId: 'IH-2024-0388',
    icon: 'pencil' as const,
  },
];

export function StudentRecruitmentProfile() {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage?.startsWith('ar') ? 'ar' : 'en';
  const { studentProfile, updateStudentProfile, scoreBreakdown } = useRecruitment();

  const [tab, setTab] = useState<'overview' | 'score'>('overview');
  const [isEmployerPreview, setIsEmployerPreview] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<(typeof CERTIFICATES)[number] | null>(
    null,
  );
  const [linkStatusMessage, setLinkStatusMessage] = useState('');

  // Draft state for Edit Profile modal
  const [draftTitle, setDraftTitle] = useState(studentProfile.title);
  const [draftAbout, setDraftAbout] = useState(
    locale === 'ar' ? studentProfile.aboutAr : studentProfile.aboutEn,
  );
  const [draftAvailable, setDraftAvailable] = useState(studentProfile.available);
  const [draftSkills, setDraftSkills] = useState<string[]>(studentProfile.skills);
  const [newSkill, setNewSkill] = useState('');

  const openEditModal = () => {
    setDraftTitle(studentProfile.title);
    setDraftAbout(locale === 'ar' ? studentProfile.aboutAr : studentProfile.aboutEn);
    setDraftAvailable(studentProfile.available);
    setDraftSkills([...studentProfile.skills]);
    setNewSkill('');
    setIsEditOpen(true);
  };

  const handleSaveProfile = () => {
    updateStudentProfile({
      title: draftTitle.trim() || studentProfile.title,
      available: draftAvailable,
      skills: draftSkills,
      ...(locale === 'ar'
        ? { aboutAr: draftAbout.trim() || studentProfile.aboutAr }
        : { aboutEn: draftAbout.trim() || studentProfile.aboutEn }),
    });
    setIsEditOpen(false);
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (!trimmed || draftSkills.includes(trimmed)) return;
    setDraftSkills((prev) => [...prev, trimmed]);
    setNewSkill('');
  };

  const handleSocialAction = (label: string, url: string) => {
    setLinkStatusMessage(`${label}: ${url}`);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title={t('recruitment.studentScreens.profile.title')}
        subtitle={t('recruitment.studentScreens.profile.subtitle')}
        action={
          isEmployerPreview ? (
            <button
              type="button"
              onClick={() => setIsEmployerPreview(false)}
              className={RECRUITMENT_WHITE_BUTTON}
            >
              <X className="size-3.5" aria-hidden="true" />
              {t('recruitment.studentScreens.profile.exitPreview', 'Exit Preview')}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={openEditModal}
                className={RECRUITMENT_PRIMARY_BUTTON}
              >
                <Pencil className="size-3.5" aria-hidden="true" />
                {t('recruitment.studentScreens.profile.edit')}
              </button>
              <button
                type="button"
                onClick={() => setIsEmployerPreview(true)}
                className={RECRUITMENT_WHITE_BUTTON}
              >
                <Eye className="size-3.5" aria-hidden="true" />
                {t('recruitment.studentScreens.profile.preview')}
              </button>
            </>
          )
        }
      />

      {/* Visibility / Preview Banner */}
      {isEmployerPreview ? (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#B9CDEE] bg-[#E0EAFF] px-4 py-2.5 text-xs font-semibold text-[#0D2455]"
        >
          <span className="flex items-center gap-2">
            <Eye className="size-4 text-[#1B47A0]" aria-hidden="true" />
            {t(
              'recruitment.studentScreens.profile.employerPreviewBanner',
              'Employer Preview Mode — Viewing your profile exactly as discovered by employers.',
            )}
          </span>
          <button
            type="button"
            onClick={() => setIsEmployerPreview(false)}
            className="text-xs font-bold text-[#1B47A0] hover:underline"
          >
            {t('recruitment.studentScreens.profile.exitPreview', 'Exit Preview')}
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#D1F7E5] px-4 py-2.5 text-xs font-semibold text-[#0F6B43]">
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#10B981]" aria-hidden="true" />
            {t('recruitment.studentScreens.profile.visibility')}
          </span>
          <Link
            to={ROUTES.recruitmentEligibility}
            className="inline-flex items-center gap-1 font-bold text-[#0F6B43] hover:underline"
          >
            {t('recruitment.studentScreens.profile.viewEligibility')}
            <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      )}

      {/* Main White Container */}
      <div className={RECRUITMENT_SHELL_CARD}>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Left Column */}
          <div className="space-y-4">
            {/* Identity Card */}
            <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5 text-center">
              <div className="relative mx-auto flex size-[72px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#4E6891_0%,#7187AB_100%)] text-[22px] font-bold text-white shadow-sm">
                {studentProfile.initials}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0.5 end-0.5 size-4 rounded-full border-2 border-white bg-[#10B981]"
                />
              </div>

              <h2 className="mt-3 text-[15px] font-bold text-[#111B33]">{studentProfile.name}</h2>
              <p className="mt-0.5 text-xs text-[#6B7A94]">{studentProfile.title}</p>

              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#EEF3FC] px-3 py-1 text-[11px] font-medium text-[#111B33]">
                <span
                  className={`size-1.5 rounded-full ${
                    studentProfile.available ? 'bg-[#10B981]' : 'bg-[#94A3B8]'
                  }`}
                  aria-hidden="true"
                />
                {studentProfile.available
                  ? t('recruitment.studentScreens.profile.available')
                  : t('recruitment.studentScreens.profile.unavailable', 'Not taking offers')}
              </span>

              <div className="mt-4 flex justify-center gap-2">
                <button
                  type="button"
                  aria-label="Portfolio website"
                  onClick={() => handleSocialAction('Portfolio', studentProfile.portfolioUrl)}
                  className="flex size-8 items-center justify-center rounded-lg bg-[#F4F7FC] text-[#46536B] transition hover:bg-[#E0EAFF] hover:text-[#1B47A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                >
                  <Globe className="size-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="LinkedIn profile"
                  onClick={() => handleSocialAction('LinkedIn', studentProfile.linkedinUrl)}
                  className="flex size-8 items-center justify-center rounded-lg bg-[#F4F7FC] text-[#46536B] transition hover:bg-[#E0EAFF] hover:text-[#1B47A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                >
                  <BriefcaseBusiness className="size-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="GitHub profile"
                  onClick={() => handleSocialAction('GitHub', studentProfile.githubUrl)}
                  className="flex size-8 items-center justify-center rounded-lg bg-[#F4F7FC] text-[#46536B] transition hover:bg-[#E0EAFF] hover:text-[#1B47A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                >
                  <Code2 className="size-3.5" aria-hidden="true" />
                </button>
              </div>

              {linkStatusMessage ? (
                <p
                  role="status"
                  dir="ltr"
                  className="mt-2.5 truncate rounded-lg bg-[#EEF3FC] px-2.5 py-1 text-[10px] font-medium text-[#1B47A0]"
                >
                  {linkStatusMessage}
                </p>
              ) : null}
            </section>

            {/* Composite Score Blue Card */}
            <section className="rounded-[20px] bg-[linear-gradient(145deg,#1D4AA3_0%,#143578_100%)] p-5 text-white shadow-[0_12px_28px_-14px_rgba(13,36,85,0.6)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-[#C4D1EA]">
                  {t('recruitment.studentScreens.profile.compositeScore')}
                </span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                  {t('recruitment.studentScreens.profile.topPercent')}
                </span>
              </div>

              <p className="mt-2 text-[28px] font-bold leading-none">{studentProfile.score}%</p>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/25">
                <div
                  className="h-full rounded-full bg-white"
                  style={{ width: `${studentProfile.score}%` }}
                />
              </div>

              <div className="mt-4 space-y-2">
                {scoreBreakdown.map((item) => (
                  <div
                    key={item.label.en}
                    className="flex items-center justify-between gap-2 text-[10px]"
                  >
                    <span className="truncate text-[#D7E3F8]">{item.label[locale]}</span>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="h-1 w-10 overflow-hidden rounded-full bg-white/20">
                        <span
                          className="block h-full rounded-full bg-white"
                          style={{ width: `${item.score}%` }}
                        />
                      </span>
                      <span className="w-7 text-end font-semibold text-white">{item.score}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Track & Training Card */}
            <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.08em] text-[#6B7A94]">
                {t('recruitment.studentScreens.profile.trackTraining')}
              </p>
              <div className="divide-y divide-[#F4F6FA] text-xs">
                <ProfileFact
                  label={t('recruitment.studentScreens.profile.primaryTrack')}
                  value={studentProfile.primaryTrack}
                />
                <ProfileFact
                  label={t('recruitment.studentScreens.profile.internship')}
                  value={studentProfile.internship}
                />
                <ProfileFact
                  label={t('recruitment.studentScreens.profile.mentor')}
                  value={studentProfile.mentor}
                />
                <ProfileFact
                  label={t('recruitment.studentScreens.profile.cohort')}
                  value={studentProfile.cohort}
                />
              </div>
            </section>
          </div>

          {/* Right Main Area */}
          <div className="min-w-0">
            {/* Segmented Tab Switcher */}
            <div
              role="tablist"
              aria-label={t('recruitment.studentScreens.profile.title')}
              className="mb-4 flex rounded-xl bg-[#EEF3FC] p-1"
            >
              <button
                role="tab"
                type="button"
                aria-selected={tab === 'overview'}
                onClick={() => setTab('overview')}
                className={`flex-1 rounded-lg px-4 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0] ${
                  tab === 'overview'
                    ? 'bg-white text-[#111B33] shadow-xs'
                    : 'text-[#46536B] hover:text-[#111B33]'
                }`}
              >
                {t('recruitment.studentScreens.profile.overview')}
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={tab === 'score'}
                onClick={() => setTab('score')}
                className={`flex-1 rounded-lg px-4 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0] ${
                  tab === 'score'
                    ? 'bg-white text-[#111B33] shadow-xs'
                    : 'text-[#46536B] hover:text-[#111B33]'
                }`}
              >
                {t('recruitment.studentScreens.profile.scoreDetails')}
              </button>
            </div>

            {tab === 'overview' ? (
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                {/* Sub-column 1: About + Projects */}
                <div className="space-y-4">
                  <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
                    <h2 className="text-sm font-bold text-[#111B33]">
                      {t('recruitment.studentScreens.profile.about')}
                    </h2>
                    <p className="mt-2.5 text-xs leading-5 text-[#46536B]">
                      {locale === 'ar' ? studentProfile.aboutAr : studentProfile.aboutEn}
                    </p>
                  </section>

                  <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
                    <h2 className="text-sm font-bold text-[#111B33]">
                      {t('recruitment.studentScreens.profile.projects')}
                    </h2>
                    <div className="mt-3 space-y-3">
                      {projectDescriptions.map((project) => (
                        <article
                          key={project.title}
                          className="rounded-2xl bg-[#EEF3FC]/75 p-4"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-[13px] font-bold text-[#111B33]">
                              {project.title}
                            </h3>
                            <span className="shrink-0 text-[11px] font-medium text-[#6B7A94]">
                              2024
                            </span>
                          </div>
                          <p className="mt-1.5 text-[11px] leading-4 text-[#46536B]">
                            {project.description[locale]}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {project.tags.map((item) => (
                              <span
                                key={item}
                                className="rounded-md bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#111B33]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                </div>

                {/* Sub-column 2: Skills + Internship Experience + Certificates */}
                <div className="space-y-4">
                  <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
                    <h2 className="text-sm font-bold text-[#111B33]">
                      {t('recruitment.studentScreens.profile.skills')}
                    </h2>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {studentProfile.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-[#EEF3FC] px-3 py-1 text-[11px] font-semibold text-[#111B33]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </section>

                  <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
                    <h2 className="text-sm font-bold text-[#111B33]">
                      {t('recruitment.studentScreens.profile.experience')}
                    </h2>
                    <div className="mt-3 flex items-start gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#0D9488] text-sm font-bold text-white">
                        D
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-[13px] font-bold text-[#111B33]">
                              {t('recruitment.studentScreens.profile.role')}
                            </h3>
                            <p className="text-[11px] text-[#6B7A94]">
                              {t('recruitment.studentScreens.profile.experienceCompanyDate')}
                            </p>
                          </div>
                          <span className="shrink-0 text-sm font-bold text-[#0D2455]">92%</span>
                        </div>
                        <p className="mt-2 text-[11px] leading-4 text-[#6B7A94]">
                          {projectDescriptions[0].description[locale]}
                        </p>
                      </div>
                    </div>
                  </section>

                  <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5">
                    <h2 className="text-sm font-bold text-[#111B33]">
                      {t('recruitment.studentScreens.profile.certificates')}
                    </h2>
                    <div className="mt-3 space-y-2.5">
                      {CERTIFICATES.map((cert) => (
                        <button
                          key={cert.id}
                          type="button"
                          onClick={() => setSelectedCertificate(cert)}
                          className="flex w-full items-center gap-3 rounded-xl bg-[#F4F7FC] px-3.5 py-3 text-start transition hover:bg-[#E9F0FB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B47A0]"
                        >
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#1B47A0] shadow-xs">
                            {cert.icon === 'award' ? (
                              <Award className="size-4" aria-hidden="true" />
                            ) : cert.icon === 'code' ? (
                              <Code2 className="size-4" aria-hidden="true" />
                            ) : (
                              <Pencil className="size-4" aria-hidden="true" />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-xs font-bold text-[#111B33]">
                              {cert.title}
                            </span>
                            <span className="block truncate text-[11px] text-[#6B7A94]">
                              {cert.issuer}
                            </span>
                          </span>
                          <ChevronRight
                            className="size-4 shrink-0 text-[#6B7A94] rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            ) : (
              <section className="rounded-[20px] border border-[#EDF0F5] bg-white p-5 sm:p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-[15px] font-bold text-[#111B33]">
                      {t('recruitment.studentScreens.profile.scoreDetails')}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#6B7A94]">
                      {t(
                        'recruitment.studentScreens.profile.scoreDetailsSubtitle',
                        'Verified performance breakdown across your InternsHub milestones.',
                      )}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#15803D]">
                    {t('recruitment.studentScreens.profile.topPercent')}
                  </span>
                </div>

                <div className="space-y-4">
                  {scoreBreakdown.map((item) => (
                    <div key={item.label.en} className="rounded-xl bg-[#F8FAFF] p-4">
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#111B33]">{item.label[locale]}</span>
                        <span className="font-bold text-[#1B47A0]">{item.score}%</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E3E9F4]">
                        <div
                          className="h-full rounded-full bg-[linear-gradient(90deg,#1B47A0_0%,#22D3E6_100%)]"
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Modal
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        title={t('recruitment.studentScreens.profile.edit')}
        description={t('recruitment.studentScreens.profile.subtitle')}
        footer={
          <div className="flex flex-wrap justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditOpen(false)}
              className={RECRUITMENT_SECONDARY_BUTTON}
            >
              {t('recruitment.studentScreens.opportunityDetails.cancel')}
            </button>
            <button type="button" onClick={handleSaveProfile} className={RECRUITMENT_NAVY_BUTTON}>
              <Check className="size-3.5" aria-hidden="true" />
              {t('recruitment.studentScreens.profile.saveChanges', 'Save Changes')}
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label htmlFor="profile-role-title" className="block text-xs font-semibold text-[#111B33]">
              {t('recruitment.studentScreens.profile.roleLabel', 'Role / Headline')}
            </label>
            <input
              id="profile-role-title"
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-xl border border-[#DCE3F0] bg-[#F8FAFF] px-3 text-sm text-[#111B33] outline-none focus:border-[#1B47A0] focus:ring-2 focus:ring-[#22D3E6]"
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#EDF0F5] bg-[#F8FAFF] px-3.5 py-2.5">
            <span className="text-xs font-semibold text-[#111B33]">
              {t('recruitment.studentScreens.profile.available')}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={draftAvailable}
              onClick={() => setDraftAvailable((v) => !v)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
                draftAvailable ? 'bg-[#1B47A0]' : 'bg-[#CBD5E1]'
              }`}
            >
              <span
                className={`inline-block size-4 transform rounded-full bg-white transition ${
                  draftAvailable ? 'translate-x-6 rtl:-translate-x-6' : 'translate-x-1 rtl:-translate-x-1'
                }`}
              />
            </button>
          </div>

          <div>
            <label htmlFor="profile-about" className="block text-xs font-semibold text-[#111B33]">
              {t('recruitment.studentScreens.profile.about')}
            </label>
            <textarea
              id="profile-about"
              rows={4}
              value={draftAbout}
              onChange={(e) => setDraftAbout(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#DCE3F0] bg-[#F8FAFF] p-3 text-xs leading-5 text-[#111B33] outline-none focus:border-[#1B47A0] focus:ring-2 focus:ring-[#22D3E6]"
            />
          </div>

          <div>
            <label htmlFor="profile-new-skill" className="block text-xs font-semibold text-[#111B33]">
              {t('recruitment.studentScreens.profile.skills')}
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                id="profile-new-skill"
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                placeholder="Add a skill..."
                className="h-9 flex-1 rounded-xl border border-[#DCE3F0] bg-[#F8FAFF] px-3 text-xs text-[#111B33] outline-none focus:border-[#1B47A0]"
              />
              <button
                type="button"
                onClick={addSkill}
                className={RECRUITMENT_SECONDARY_BUTTON}
              >
                <Plus className="size-3.5" aria-hidden="true" />
                Add
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {draftSkills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 rounded-full bg-[#EEF3FC] px-2.5 py-1 text-[11px] font-semibold text-[#111B33]"
                >
                  {skill}
                  <button
                    type="button"
                    aria-label={`Remove ${skill}`}
                    onClick={() => setDraftSkills((prev) => prev.filter((s) => s !== skill))}
                    className="rounded-full p-0.5 text-[#6B7A94] hover:bg-white hover:text-[#DC2626]"
                  >
                    <X className="size-3" aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </Modal>

      {/* Certificate Detail Modal */}
      <Modal
        open={!!selectedCertificate}
        onOpenChange={(open) => {
          if (!open) setSelectedCertificate(null);
        }}
        title={selectedCertificate?.title ?? ''}
        description={selectedCertificate?.issuer}
        footer={
          <button
            type="button"
            onClick={() => setSelectedCertificate(null)}
            className={RECRUITMENT_NAVY_BUTTON}
          >
            {t('recruitment.studentScreens.common.close')}
          </button>
        }
      >
        {selectedCertificate ? (
          <div className="rounded-2xl border border-[#DCE3F0] bg-[#F8FAFF] p-4 text-xs text-[#46536B]">
            <p>
              <strong className="text-[#111B33]">Credential ID:</strong>{' '}
              <span dir="ltr">{selectedCertificate.credentialId}</span>
            </p>
            <p className="mt-1.5">
              <strong className="text-[#111B33]">Recipient:</strong> {studentProfile.name}
            </p>
            <p className="mt-1.5">
              <strong className="text-[#111B33]">Status:</strong> Verified by InternsHub Academy
            </p>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}

function ProfileFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 py-2 first:pt-0 last:pb-0">
      <span className="text-[#6B7A94]">{label}</span>
      <span className="text-end font-semibold text-[#111B33]">{value}</span>
    </div>
  );
}
