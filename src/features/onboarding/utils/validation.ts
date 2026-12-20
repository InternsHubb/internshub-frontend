import type { OnboardingProfileDraft } from '@/features/onboarding/types/onboarding.types';

export const CV_MAX_BYTES = 5 * 1024 * 1024;
export const OTP_LENGTH = 6;
export const NATIONAL_ID_LENGTH = 14;
export const MAX_EXPERIENCE_ITEMS = 5;
export const MAX_EDUCATION_ITEMS = 4;

const CV_MIME_BY_EXTENSION: Readonly<Record<string, 'pdf' | 'docx'>> = {
  pdf: 'pdf',
  docx: 'docx',
};

const REQUIRED_PROFILE_FIELDS = [
  'fullName',
  'university',
  'faculty',
  'graduationYear',
  'currentStatus',
  'englishLevel',
] as const;

export type RequiredProfileFieldKey = (typeof REQUIRED_PROFILE_FIELDS)[number];

export function validateOtpCode(code: string): boolean {
  return /^\d{6}$/.test(code.trim());
}

export function validateEmailAddress(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validatePhoneNumber(phone: string): boolean {
  const normalized = phone.replace(/[\s()-]/g, '');
  return /^(\+?[1-9]\d{7,14}|01[0125]\d{8})$/.test(normalized);
}

export function validateEgyptianNationalId(nationalId: string): {
  valid: boolean;
  derived?: { age: string; genderKey: 'female' | 'male'; governorate: string };
} {
  const digits = nationalId.replace(/\D/g, '');
  if (digits.length !== NATIONAL_ID_LENGTH || !/^[23]\d{13}$/.test(digits)) {
    return { valid: false };
  }

  const centuryPrefix = digits[0] === '2' ? 1900 : 2000;
  const year = centuryPrefix + Number(digits.slice(1, 3));
  const month = Number(digits.slice(3, 5));
  const day = Number(digits.slice(5, 7));

  const currentYear = new Date().getFullYear();
  if (month < 1 || month > 12 || day < 1 || day > 31 || year > currentYear - 16) {
    return { valid: false };
  }

  const approxAge = String(Math.max(18, Math.min(45, currentYear - year)));
  const genderDigit = Number(digits[12]);
  const genderKey: 'female' | 'male' = genderDigit % 2 === 0 ? 'female' : 'male';
  const govCode = digits.slice(7, 9);
  const govMap: Record<string, string> = {
    '01': 'Cairo',
    '02': 'Alexandria',
    '21': 'Giza',
    '12': 'Dakahlia',
  };

  return {
    valid: true,
    derived: {
      age: approxAge,
      genderKey,
      governorate: govMap[govCode] ?? 'Giza',
    },
  };
}

export function detectCvFileType(file: File): 'pdf' | 'docx' | null {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  if (ext in CV_MIME_BY_EXTENSION) {
    return CV_MIME_BY_EXTENSION[ext];
  }
  if (file.type === 'application/pdf') return 'pdf';
  if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    return 'docx';
  }
  return null;
}

export function validateCvFile(file: File): {
  valid: boolean;
  errorKey?: 'onboarding.uploadCv.errors.type' | 'onboarding.uploadCv.errors.empty' | 'onboarding.uploadCv.errors.size';
  fileType?: 'pdf' | 'docx';
} {
  const fileType = detectCvFileType(file);
  if (!fileType) {
    return { valid: false, errorKey: 'onboarding.uploadCv.errors.type' };
  }
  if (file.size <= 0) {
    return { valid: false, errorKey: 'onboarding.uploadCv.errors.empty' };
  }
  if (file.size > CV_MAX_BYTES) {
    return { valid: false, errorKey: 'onboarding.uploadCv.errors.size' };
  }
  return { valid: true, fileType };
}

export function formatFileSizeLabel(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.max(1, Math.round(kb))} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export type ProfileCompletionStats = {
  filledCount: number;
  totalCount: number;
  requiredMissingKeys: RequiredProfileFieldKey[];
  requiredRemainingCount: number;
  percent: number;
  isComplete: boolean;
};

/**
 * Counts profile completion across the 11 core onboarding fields cleanly
 * and enforces the 6 mandatory profile fields uniformly across manual & review steps.
 */
export function computeProfileCompletion(profile: OnboardingProfileDraft): ProfileCompletionStats {
  const coreFields = [
    profile.fullName,
    profile.emailMasked,
    profile.phoneMasked,
    profile.age,
    profile.gender,
    profile.governorate,
    profile.university,
    profile.faculty,
    profile.graduationYear,
    profile.currentStatus,
    profile.englishLevel,
  ];

  const filledCount = coreFields.filter((v) => v.trim().length > 0).length;
  const totalCount = coreFields.length;
  const requiredMissingKeys = REQUIRED_PROFILE_FIELDS.filter(
    (key) => profile[key].trim().length === 0,
  );
  const requiredRemainingCount = requiredMissingKeys.length;
  const percent = Math.round((filledCount / totalCount) * 100);

  return {
    filledCount,
    totalCount,
    requiredMissingKeys,
    requiredRemainingCount,
    percent,
    isComplete: requiredRemainingCount === 0,
  };
}

export type PaymentValidationErrors = {
  cardholderName?: string;
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
};

export function formatCardNumberGroups(raw: string): string {
  return raw
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function formatExpirySlash(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
}

export function validatePaymentPreviewForm(values: {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}): PaymentValidationErrors {
  const errors: PaymentValidationErrors = {};
  if (values.cardholderName.trim().length < 3) {
    errors.cardholderName = 'onboarding.payment.errors.cardholderName';
  }
  const cardDigits = values.cardNumber.replace(/\D/g, '');
  if (cardDigits.length !== 16) {
    errors.cardNumber = 'onboarding.payment.errors.cardNumber';
  }
  const expDigits = values.expiryDate.replace(/\D/g, '');
  if (expDigits.length !== 4) {
    errors.expiryDate = 'onboarding.payment.errors.expiry';
  } else {
    const mm = Number(expDigits.slice(0, 2));
    if (mm < 1 || mm > 12) {
      errors.expiryDate = 'onboarding.payment.errors.expiry';
    }
  }
  const cvvDigits = values.cvv.replace(/\D/g, '');
  if (cvvDigits.length < 3 || cvvDigits.length > 4) {
    errors.cvv = 'onboarding.payment.errors.cvv';
  }
  return errors;
}
