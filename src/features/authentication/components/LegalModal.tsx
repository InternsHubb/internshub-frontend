import { useEffect, useId, useRef } from 'react';
import { useTranslation } from 'react-i18next';

export type LegalDocKind = 'terms' | 'privacy';

interface LegalModalProps {
  isOpen: boolean;
  activeDoc: LegalDocKind;
  onSelectDoc: (doc: LegalDocKind) => void;
  onClose: () => void;
}

type LegalSection = {
  code: string;
  title: string;
  body: string;
};

export default function LegalModal({ isOpen, activeDoc, onSelectDoc, onClose }: LegalModalProps) {
  const { t } = useTranslation();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isPrivacy = activeDoc === 'privacy';
  const title = isPrivacy ? t('auth.register.privacy') : t('auth.register.terms');
  const subtitle = t('auth.register.legalSubtitle');
  const sections: LegalSection[] = isPrivacy
    ? [
        {
          code: '01',
          title: t('auth.register.legalPrivacySec1Title'),
          body: t('auth.register.privacyContent'),
        },
        {
          code: '02',
          title: t('auth.register.legalPrivacySec2Title'),
          body: t('auth.register.legalPrivacySec2Body'),
        },
        {
          code: '03',
          title: t('auth.register.legalPrivacySec3Title'),
          body: t('auth.register.legalPrivacySec3Body'),
        },
        {
          code: '04',
          title: t('auth.register.legalSec4Title'),
          body: t('auth.register.legalSec4Body'),
        },
      ]
    : [
        {
          code: '01',
          title: t('auth.register.legalTermsSec1Title'),
          body: t('auth.register.termsContent'),
        },
        {
          code: '02',
          title: t('auth.register.legalTermsSec2Title'),
          body: t('auth.register.legalTermsSec2Body'),
        },
        {
          code: '03',
          title: t('auth.register.legalTermsSec3Title'),
          body: t('auth.register.legalTermsSec3Body'),
        },
        {
          code: '04',
          title: t('auth.register.legalSec4Title'),
          body: t('auth.register.legalSec4Body'),
        },
      ];

  return (
    <div
      className="auth-modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#0a1228]/68 p-4 backdrop-blur-[8px] sm:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="auth-modal-dialog-enter flex max-h-[88vh] w-full max-w-[760px] flex-col overflow-hidden rounded-[28px] border border-white/30 bg-white shadow-[0_35px_100px_rgba(11,31,77,0.28)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between gap-5 border-b border-[#e3e9f4] px-6 pt-6 pb-5 sm:px-7"
          style={{ backgroundImage: 'linear-gradient(165deg, #ffffff 6%, #f3f6fc 94%)' }}
        >
          <div className="min-w-0">
            <span className="inline-flex items-center rounded-full bg-[#fff5da] px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#a86f06]">
              {t('auth.register.legalBadge')}
            </span>
            <h3 id={titleId} className="mt-2.5 text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[#111b33]">
              {title}
            </h3>
            <p className="mt-1 text-xs text-[#46536b]">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('auth.common.close')}
            className="grid size-[38px] shrink-0 cursor-pointer place-items-center rounded-[12px] border border-[#e3e9f4] bg-white text-[22px] leading-none text-[#143578] transition hover:bg-[#f3f6fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e6bf0]"
          >
            &times;
          </button>
        </div>

        {/* Legal document tabs */}
        <div role="tablist" aria-label={t('auth.register.legalTabsLabel')} className="flex items-center gap-1.5 px-6 pt-3 sm:px-7">
          <button
            type="button"
            role="tab"
            aria-selected={!isPrivacy}
            onClick={() => onSelectDoc('terms')}
            className={`min-h-[38px] cursor-pointer rounded-[10px] px-4 text-xs font-medium transition ${
              !isPrivacy
                ? 'bg-[#e9f0fb] text-[#143578]'
                : 'text-[#46536b] hover:bg-[#f3f6fc] hover:text-[#111b33]'
            }`}
          >
            {t('auth.register.terms')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isPrivacy}
            onClick={() => onSelectDoc('privacy')}
            className={`min-h-[38px] cursor-pointer rounded-[10px] px-4 text-xs font-medium transition ${
              isPrivacy
                ? 'bg-[#e9f0fb] text-[#143578]'
                : 'text-[#46536b] hover:bg-[#f3f6fc] hover:text-[#111b33]'
            }`}
          >
            {t('auth.register.privacy')}
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 sm:px-7">
          <div className="flex items-start gap-3 rounded-[14px] border border-[#f7dda0] bg-[#fff5da] p-4">
            <span
              aria-hidden="true"
              className="mt-0.5 grid size-[22px] shrink-0 place-items-center rounded-full border border-[#a86f06] text-xs font-semibold text-[#a86f06]"
            >
              i
            </span>
            <div>
              <p className="text-xs font-semibold text-[#a86f06]">{t('auth.register.legalNoticeTitle')}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#46536b]">{t('auth.register.legalNoticeBody')}</p>
            </div>
          </div>

          <div className="mt-3 divide-y divide-[#e3e9f4]">
            {sections.map((section) => (
              <div key={section.code} className="flex items-start gap-3.5 py-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-[#e9f0fb] text-[11px] font-semibold text-[#1b47a0]">
                  {section.code}
                </span>
                <div className="min-w-0">
                  <h4 className="text-[13px] font-semibold text-[#111b33]">{section.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#46536b]">{section.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e3e9f4] bg-[#f3f6fc] px-6 py-4 sm:px-7">
          <p className="text-[11px] text-[#46536b]">{t('auth.register.legalFooterHint')}</p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-[13px] bg-[linear-gradient(167deg,#1b47a0_0%,#143578_100%)] px-6 text-[13px] font-semibold text-white shadow-[0_10px_18px_rgba(27,71,160,0.2)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2e6bf0]"
          >
            {t('auth.register.returnToRegistration')}
          </button>
        </div>
      </div>
    </div>
  );
}
