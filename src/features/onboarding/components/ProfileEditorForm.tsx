import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Trash2, X } from 'lucide-react';
import { cn } from '@/shared/utils/cn';
import {
  OnboardingActions,
  OnboardingCard,
  OnboardingChip,
  OnboardingProgressBar,
} from '@/features/onboarding/components/shell/OnboardingShell';
import { SUGGESTED_SKILL_TAGS } from '@/features/onboarding/data/onboarding.fixtures';
import type { OnboardingProfileDraft } from '@/features/onboarding/types/onboarding.types';
import {
  computeProfileCompletion,
  MAX_EDUCATION_ITEMS,
  MAX_EXPERIENCE_ITEMS,
} from '@/features/onboarding/utils/validation';

const CURRENT_STATUS_OPTIONS = [
  'undergraduate',
  'freshGraduate',
  'careerSwitcher',
  'juniorEngineer',
] as const;

const ENGLISH_LEVEL_OPTIONS = ['A2', 'B1', 'B2', 'C1', 'C2'] as const;

function FieldTag({
  required,
  origin,
  filled,
}: {
  required?: boolean;
  origin?: 'id' | 'cv' | 'manual' | 'readonly';
  filled: boolean;
}) {
  const { t } = useTranslation();

  if (origin === 'id') {
    return (
      <span className="text-[10px] font-bold uppercase tracking-wide text-[var(--ob-green-700)]">
        {t('onboarding.profileForm.tags.fromNationalId')}
      </span>
    );
  }

  if (origin === 'cv') {
    return (
      <OnboardingChip tone="green" className="px-2 py-0.5 text-[10px]">
        {t('onboarding.profileForm.tags.fromCv')}
      </OnboardingChip>
    );
  }

  if (required && !filled) {
    return (
      <OnboardingChip tone="amber" className="px-2 py-0.5 text-[10px]">
        {t('onboarding.profileForm.tags.required')}
      </OnboardingChip>
    );
  }

  return null;
}

export function ProfileEditorForm({
  mode,
  profile,
  onChange,
  onBack,
  onContinue,
  isSaving,
  errorKey,
}: {
  mode: 'manual' | 'cv';
  profile: OnboardingProfileDraft;
  onChange: (patch: Partial<OnboardingProfileDraft>) => void;
  onBack: () => void;
  onContinue: () => void;
  isSaving: boolean;
  errorKey: string | null;
}) {
  const { t } = useTranslation();
  const [skillInput, setSkillInput] = useState('');
  const [addingSkill, setAddingSkill] = useState(false);

  const stats = computeProfileCompletion(profile);

  const updateField = (
    key: keyof Omit<OnboardingProfileDraft, 'skills' | 'additionalEducation' | 'experiences' | 'origins'>,
    value: string,
  ) => {
    const nextOrigins = { ...profile.origins };
    if (nextOrigins[key] === 'cv') {
      // Editing a CV field preserves the From CV tag but tracks editable value
    }
    onChange({
      [key]: value,
      origins: nextOrigins,
    });
  };

  const fieldToneClass = (
    value: string,
    options: { required?: boolean; readOnly?: boolean; origin?: 'id' | 'cv' | 'manual' | 'readonly' },
  ) => {
    if (options.readOnly) {
      return 'border-transparent bg-[var(--ob-input-fill)] text-[#334155] cursor-default';
    }
    if (options.required && value.trim().length === 0) {
      return 'border-[var(--ob-amber-400)] bg-[var(--ob-amber-50)] text-[var(--ob-navy)] focus:border-[var(--ob-blue-700)]';
    }
    if (options.origin === 'cv' || options.origin === 'id') {
      return 'border-transparent bg-[var(--ob-input-fill)] text-[#334155] focus:border-[var(--ob-blue-700)] focus:bg-white';
    }
    return 'border-[var(--ob-border)] bg-white text-[var(--ob-navy)] focus:border-[var(--ob-blue-700)]';
  };

  const handleAddSkill = (raw: string) => {
    const cleaned = raw.trim();
    if (!cleaned || profile.skills.includes(cleaned)) {
      setSkillInput('');
      setAddingSkill(false);
      return;
    }
    onChange({ skills: [...profile.skills, cleaned] });
    setSkillInput('');
    setAddingSkill(false);
  };

  const handleRemoveSkill = (skill: string) => {
    onChange({ skills: profile.skills.filter((s) => s !== skill) });
  };

  const handleAddEducation = () => {
    if (profile.additionalEducation.length >= MAX_EDUCATION_ITEMS) return;
    onChange({
      additionalEducation: [
        ...profile.additionalEducation,
        { id: `edu-${Date.now()}`, university: '', faculty: '', graduationYear: '' },
      ],
    });
  };

  const handleAddExperience = () => {
    if (profile.experiences.length >= MAX_EXPERIENCE_ITEMS) return;
    onChange({
      experiences: [
        ...profile.experiences,
        { id: `exp-${Date.now()}`, role: '', company: '', duration: '' },
      ],
    });
  };

  return (
    <div className="mt-6 space-y-5">
      {/* Progress Card */}
      <OnboardingCard className="px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <p className="text-[13px] font-semibold text-[var(--ob-navy)] sm:w-[165px] shrink-0">
            {t('onboarding.profileForm.progressLabel', {
              filled: stats.filledCount,
              total: stats.totalCount,
            })}
          </p>
          <div className="min-w-[140px] flex-1">
            <OnboardingProgressBar
              value={stats.percent}
              tone={stats.isComplete ? 'green' : 'navy'}
              heightClass="h-2"
              label={t('onboarding.profileForm.progressLabel', {
                filled: stats.filledCount,
                total: stats.totalCount,
              })}
            />
          </div>
          <OnboardingChip tone={stats.isComplete ? 'green' : 'amber'}>
            {stats.isComplete
              ? t('onboarding.profileForm.allRequiredDone')
              : t('onboarding.profileForm.requiredRemaining', {
                  count: stats.requiredRemainingCount,
                })}
          </OnboardingChip>
        </div>
      </OnboardingCard>

      {/* Section 1: Personal Information */}
      <OnboardingCard className="px-6 py-5">
        <h2 className="mb-4 text-[16px] font-bold text-[var(--ob-navy)]">
          {t('onboarding.profileForm.sections.personal')}
        </h2>
        <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="prof-fullname" className="text-[12px] font-semibold text-[#334155]">
                {t('onboarding.profileForm.fields.fullName')}
              </label>
              <FieldTag
                required
                origin={mode === 'cv' ? profile.origins.fullName : undefined}
                filled={profile.fullName.trim().length > 0}
              />
            </div>
            <input
              id="prof-fullname"
              type="text"
              value={profile.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              placeholder={t('onboarding.profileForm.placeholders.fullName')}
              className={cn(
                'h-10 w-full rounded-[8px] border px-3 text-[13px] outline-none transition placeholder:text-[var(--ob-slate-400)]',
                fieldToneClass(profile.fullName, {
                  required: true,
                  origin: mode === 'cv' ? profile.origins.fullName : undefined,
                }),
              )}
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="prof-email" className="text-[12px] font-semibold text-[#334155]">
                {t('onboarding.profileForm.fields.email')}
              </label>
            </div>
            <input
              id="prof-email"
              type="text"
              dir="ltr"
              readOnly
              value={profile.emailMasked}
              className={cn(
                'h-10 w-full rounded-[8px] border px-3 text-[13px] outline-none',
                fieldToneClass(profile.emailMasked, { readOnly: true }),
              )}
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="prof-phone" className="text-[12px] font-semibold text-[#334155]">
                {t('onboarding.profileForm.fields.phone')}
              </label>
            </div>
            <input
              id="prof-phone"
              type="text"
              dir="ltr"
              readOnly
              value={profile.phoneMasked}
              className={cn(
                'h-10 w-full rounded-[8px] border px-3 text-[13px] outline-none',
                fieldToneClass(profile.phoneMasked, { readOnly: true }),
              )}
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="prof-age" className="text-[12px] font-semibold text-[#334155]">
                {t('onboarding.profileForm.fields.age')}
              </label>
              <FieldTag origin={mode === 'cv' ? 'cv' : 'id'} filled />
            </div>
            <input
              id="prof-age"
              type="text"
              readOnly={mode === 'manual'}
              value={profile.age}
              onChange={(e) => updateField('age', e.target.value)}
              className={cn(
                'h-10 w-full rounded-[8px] border px-3 text-[13px] outline-none',
                fieldToneClass(profile.age, {
                  readOnly: mode === 'manual',
                  origin: mode === 'cv' ? 'cv' : 'id',
                }),
              )}
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="prof-gender" className="text-[12px] font-semibold text-[#334155]">
                {t('onboarding.profileForm.fields.gender')}
              </label>
              <FieldTag origin={mode === 'cv' ? 'cv' : 'id'} filled />
            </div>
            <input
              id="prof-gender"
              type="text"
              readOnly={mode === 'manual'}
              value={profile.gender}
              onChange={(e) => updateField('gender', e.target.value)}
              className={cn(
                'h-10 w-full rounded-[8px] border px-3 text-[13px] outline-none',
                fieldToneClass(profile.gender, {
                  readOnly: mode === 'manual',
                  origin: mode === 'cv' ? 'cv' : 'id',
                }),
              )}
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="prof-gov" className="text-[12px] font-semibold text-[#334155]">
                {t('onboarding.profileForm.fields.governorate')}
              </label>
              <FieldTag origin={mode === 'cv' ? 'cv' : 'id'} filled />
            </div>
            <input
              id="prof-gov"
              type="text"
              readOnly={mode === 'manual'}
              value={profile.governorate}
              onChange={(e) => updateField('governorate', e.target.value)}
              className={cn(
                'h-10 w-full rounded-[8px] border px-3 text-[13px] outline-none',
                fieldToneClass(profile.governorate, {
                  readOnly: mode === 'manual',
                  origin: mode === 'cv' ? 'cv' : 'id',
                }),
              )}
            />
          </div>
        </div>
      </OnboardingCard>

      {/* Section 2: Education */}
      <OnboardingCard className="px-6 py-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[16px] font-bold text-[var(--ob-navy)]">
            {t('onboarding.profileForm.sections.education')}
          </h2>
          {profile.additionalEducation.length < MAX_EDUCATION_ITEMS && (
            <button
              type="button"
              onClick={handleAddEducation}
              className="inline-flex items-center gap-1 rounded-full border border-dashed border-[#CBD5E1] px-3 py-1 text-xs font-semibold text-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              {t('onboarding.profileForm.addEducation')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="prof-university" className="text-[12px] font-semibold text-[#334155]">
                {t('onboarding.profileForm.fields.university')}
              </label>
              <FieldTag
                required
                origin={mode === 'cv' ? profile.origins.university : undefined}
                filled={profile.university.trim().length > 0}
              />
            </div>
            <input
              id="prof-university"
              type="text"
              value={profile.university}
              onChange={(e) => updateField('university', e.target.value)}
              placeholder={t('onboarding.profileForm.placeholders.university')}
              className={cn(
                'h-10 w-full rounded-[8px] border px-3 text-[13px] outline-none placeholder:text-[var(--ob-slate-400)]',
                fieldToneClass(profile.university, {
                  required: true,
                  origin: mode === 'cv' ? profile.origins.university : undefined,
                }),
              )}
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="prof-faculty" className="text-[12px] font-semibold text-[#334155]">
                {t('onboarding.profileForm.fields.faculty')}
              </label>
              <FieldTag
                required
                origin={mode === 'cv' ? profile.origins.faculty : undefined}
                filled={profile.faculty.trim().length > 0}
              />
            </div>
            <input
              id="prof-faculty"
              type="text"
              value={profile.faculty}
              onChange={(e) => updateField('faculty', e.target.value)}
              placeholder={t('onboarding.profileForm.placeholders.faculty')}
              className={cn(
                'h-10 w-full rounded-[8px] border px-3 text-[13px] outline-none placeholder:text-[var(--ob-slate-400)]',
                fieldToneClass(profile.faculty, {
                  required: true,
                  origin: mode === 'cv' ? profile.origins.faculty : undefined,
                }),
              )}
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="prof-grad-year" className="text-[12px] font-semibold text-[#334155]">
                {t('onboarding.profileForm.fields.graduationYear')}
              </label>
              <FieldTag required filled={profile.graduationYear.trim().length > 0} />
            </div>
            <input
              id="prof-grad-year"
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={profile.graduationYear}
              onChange={(e) => updateField('graduationYear', e.target.value.replace(/\D/g, '').slice(0, 4))}
              placeholder={t('onboarding.profileForm.placeholders.graduationYear')}
              className={cn(
                'h-10 w-full rounded-[8px] border px-3 text-[13px] outline-none placeholder:text-[var(--ob-slate-400)]',
                fieldToneClass(profile.graduationYear, { required: true }),
              )}
            />
          </div>
        </div>

        {profile.additionalEducation.length > 0 && (
          <div className="mt-4 space-y-3 border-t border-[var(--ob-hairline)] pt-4">
            {profile.additionalEducation.map((edu, idx) => (
              <div
                key={edu.id}
                className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--ob-border)] bg-[var(--ob-input-fill)]/40 p-3 sm:grid-cols-3"
              >
                <input
                  type="text"
                  value={edu.university}
                  aria-label={t('onboarding.profileForm.fields.university')}
                  placeholder={t('onboarding.profileForm.placeholders.university')}
                  onChange={(e) => {
                    const next = [...profile.additionalEducation];
                    next[idx] = { ...edu, university: e.target.value };
                    onChange({ additionalEducation: next });
                  }}
                  className="h-9 rounded-lg border border-[var(--ob-border)] bg-white px-3 text-xs text-[var(--ob-navy)] outline-none"
                />
                <input
                  type="text"
                  value={edu.faculty}
                  aria-label={t('onboarding.profileForm.fields.faculty')}
                  placeholder={t('onboarding.profileForm.placeholders.faculty')}
                  onChange={(e) => {
                    const next = [...profile.additionalEducation];
                    next[idx] = { ...edu, faculty: e.target.value };
                    onChange({ additionalEducation: next });
                  }}
                  className="h-9 rounded-lg border border-[var(--ob-border)] bg-white px-3 text-xs text-[var(--ob-navy)] outline-none"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={edu.graduationYear}
                    aria-label={t('onboarding.profileForm.fields.graduationYear')}
                    placeholder={t('onboarding.profileForm.placeholders.graduationYear')}
                    onChange={(e) => {
                      const next = [...profile.additionalEducation];
                      next[idx] = { ...edu, graduationYear: e.target.value };
                      onChange({ additionalEducation: next });
                    }}
                    className="h-9 flex-1 rounded-lg border border-[var(--ob-border)] bg-white px-3 text-xs text-[var(--ob-navy)] outline-none"
                  />
                  <button
                    type="button"
                    aria-label={t('onboarding.common.remove')}
                    onClick={() =>
                      onChange({
                        additionalEducation: profile.additionalEducation.filter((i) => i.id !== edu.id),
                      })
                    }
                    className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#FCA5A5] text-[var(--ob-red-700)] hover:bg-[var(--ob-red-100)]/40"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </OnboardingCard>

      {/* Section 3: Skills */}
      <OnboardingCard className="px-6 py-5">
        <h2 className="mb-3 text-[16px] font-bold text-[var(--ob-navy)]">
          {t('onboarding.profileForm.sections.skills')}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          {profile.skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ob-chip-blue)] px-3 py-1.5 text-[12px] font-semibold text-[var(--ob-blue-700)]"
            >
              <span>{skill}</span>
              <button
                type="button"
                aria-label={t('onboarding.profileForm.removeSkill', { skill })}
                onClick={() => handleRemoveSkill(skill)}
                className="rounded-full p-0.5 hover:bg-[var(--ob-blue-700)]/15"
              >
                <X className="size-3" aria-hidden="true" />
              </button>
            </span>
          ))}

          {addingSkill ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAddSkill(skillInput);
              }}
              className="inline-flex items-center gap-1.5"
            >
              <input
                type="text"
                autoFocus
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                placeholder={t('onboarding.profileForm.skillPlaceholder')}
                className="h-8 rounded-full border border-[var(--ob-blue-700)] bg-white px-3 text-xs text-[var(--ob-navy)] outline-none"
              />
              <button
                type="submit"
                className="h-8 rounded-full bg-[var(--ob-blue-700)] px-3 text-xs font-semibold text-white"
              >
                {t('onboarding.common.add')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setAddingSkill(false);
                  setSkillInput('');
                }}
                className="h-8 rounded-full border border-[var(--ob-border)] px-2.5 text-xs text-[var(--ob-slate-500)]"
              >
                {t('onboarding.common.cancel')}
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setAddingSkill(true)}
              className="rounded-full border border-dashed border-[#CBD5E1] px-3 py-1.5 text-[12px] font-semibold text-[var(--ob-blue-700)] hover:border-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
            >
              + {t('onboarding.profileForm.addSkill')}
            </button>
          )}
        </div>

        {/* Quick suggestions */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {SUGGESTED_SKILL_TAGS.filter((s) => !profile.skills.includes(s))
            .slice(0, 5)
            .map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => handleAddSkill(suggestion)}
                className="rounded-full border border-[var(--ob-border)] bg-white px-2.5 py-1 text-[11px] text-[var(--ob-slate-500)] hover:border-[var(--ob-blue-700)] hover:text-[var(--ob-blue-700)]"
              >
                + {suggestion}
              </button>
            ))}
        </div>
      </OnboardingCard>

      {/* Section 4: Experience & Languages */}
      <OnboardingCard className="px-6 py-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[16px] font-bold text-[var(--ob-navy)]">
            {t('onboarding.profileForm.sections.experienceAndLanguages')}
          </h2>
          {profile.experiences.length < MAX_EXPERIENCE_ITEMS && (
            <button
              type="button"
              onClick={handleAddExperience}
              className="inline-flex items-center gap-1 rounded-full border border-dashed border-[#CBD5E1] px-3 py-1 text-xs font-semibold text-[var(--ob-blue-700)] hover:bg-[var(--ob-chip-blue)]/40"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              {t('onboarding.profileForm.addExperience')}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-4 md:grid-cols-2">
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="prof-status" className="text-[12px] font-semibold text-[#334155]">
                {t('onboarding.profileForm.fields.currentStatus')}
              </label>
              <FieldTag required filled={profile.currentStatus.trim().length > 0} />
            </div>
            <select
              id="prof-status"
              value={profile.currentStatus}
              onChange={(e) => updateField('currentStatus', e.target.value)}
              className={cn(
                'h-10 w-full rounded-[8px] border px-3 text-[13px] outline-none',
                fieldToneClass(profile.currentStatus, { required: true }),
              )}
            >
              <option value="">{t('onboarding.profileForm.placeholders.currentStatus')}</option>
              {CURRENT_STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {t(`onboarding.profileForm.statusOptions.${opt}`)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label htmlFor="prof-english" className="text-[12px] font-semibold text-[#334155]">
                {t('onboarding.profileForm.fields.englishLevel')}
              </label>
              <FieldTag required filled={profile.englishLevel.trim().length > 0} />
            </div>
            <select
              id="prof-english"
              value={profile.englishLevel}
              onChange={(e) => updateField('englishLevel', e.target.value)}
              className={cn(
                'h-10 w-full rounded-[8px] border px-3 text-[13px] outline-none',
                fieldToneClass(profile.englishLevel, { required: true }),
              )}
            >
              <option value="">{t('onboarding.profileForm.placeholders.englishLevel')}</option>
              {ENGLISH_LEVEL_OPTIONS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl} — {t(`onboarding.profileForm.englishOptions.${lvl}`)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {profile.experiences.length > 0 && (
          <div className="mt-4 space-y-3 border-t border-[var(--ob-hairline)] pt-4">
            {profile.experiences.map((exp, idx) => (
              <div
                key={exp.id}
                className="grid grid-cols-1 gap-3 rounded-xl border border-[var(--ob-border)] bg-[var(--ob-input-fill)]/40 p-3 sm:grid-cols-3"
              >
                <input
                  type="text"
                  value={exp.role}
                  aria-label={t('onboarding.profileForm.experienceRole')}
                  placeholder={t('onboarding.profileForm.experienceRole')}
                  onChange={(e) => {
                    const next = [...profile.experiences];
                    next[idx] = { ...exp, role: e.target.value };
                    onChange({ experiences: next });
                  }}
                  className="h-9 rounded-lg border border-[var(--ob-border)] bg-white px-3 text-xs text-[var(--ob-navy)] outline-none"
                />
                <input
                  type="text"
                  value={exp.company}
                  aria-label={t('onboarding.profileForm.experienceCompany')}
                  placeholder={t('onboarding.profileForm.experienceCompany')}
                  onChange={(e) => {
                    const next = [...profile.experiences];
                    next[idx] = { ...exp, company: e.target.value };
                    onChange({ experiences: next });
                  }}
                  className="h-9 rounded-lg border border-[var(--ob-border)] bg-white px-3 text-xs text-[var(--ob-navy)] outline-none"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={exp.duration}
                    aria-label={t('onboarding.profileForm.experienceDuration')}
                    placeholder={t('onboarding.profileForm.experienceDuration')}
                    onChange={(e) => {
                      const next = [...profile.experiences];
                      next[idx] = { ...exp, duration: e.target.value };
                      onChange({ experiences: next });
                    }}
                    className="h-9 flex-1 rounded-lg border border-[var(--ob-border)] bg-white px-3 text-xs text-[var(--ob-navy)] outline-none"
                  />
                  <button
                    type="button"
                    aria-label={t('onboarding.common.remove')}
                    onClick={() =>
                      onChange({
                        experiences: profile.experiences.filter((i) => i.id !== exp.id),
                      })
                    }
                    className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#FCA5A5] text-[var(--ob-red-700)] hover:bg-[var(--ob-red-100)]/40"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </OnboardingCard>

      {errorKey && (
        <p role="alert" className="text-end text-xs font-semibold text-[var(--ob-red-700)]">
          {t(errorKey)}
        </p>
      )}

      <OnboardingActions
        onBack={onBack}
        nextLabel={t('onboarding.profileForm.continueToPlans')}
        onNext={onContinue}
        nextDisabled={!stats.isComplete}
        nextLoading={isSaving}
        caption={
          stats.isComplete
            ? undefined
            : t('onboarding.profileForm.captionCompleteRequired', {
                count: stats.requiredRemainingCount,
              })
        }
      />
    </div>
  );
}
