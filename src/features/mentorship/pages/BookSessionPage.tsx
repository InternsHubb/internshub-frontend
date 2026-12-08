import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Pencil,
} from 'lucide-react';

import { ROUTES } from '@/app/routes';
import { Badge, Card, EmptyState, Input } from '@/shared/components/ui';
import {
  getShortTimezoneLabel,
  MentorAvatar,
  MentorshipNotice,
  MentorshipPrimaryButton,
} from '@/features/mentorship/components/MentorshipParts';
import { useMentorship } from '@/features/mentorship/context/MentorshipContext';
import type { BookingDraft, Mentor, MentorSlot } from '@/features/mentorship/types/mentorship';

const WEEK_WINDOW = 7;

interface DayChip {
  dayKey: string;
  weekdayShort: string;
  dayNumber: string;
  monthLabel: string;
  isWeekend: boolean;
  slots: MentorSlot[];
}

function buildWeekDays(slots: MentorSlot[], language: string): DayChip[] {
  if (slots.length === 0) return [];

  // Anchor week on the Monday of the earliest open slot so week chips (MON..SUN) match Screen 4 cleanly.
  const firstOpen = slots.find((slot) => slot.available) ?? slots[0];
  const anchor = new Date(firstOpen.startsAt);
  const monday = new Date(anchor);
  const dayOfWeek = monday.getDay();
  const offsetToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  monday.setDate(monday.getDate() + offsetToMonday);
  monday.setHours(0, 0, 0, 0);

  const grouped = new Map<string, MentorSlot[]>();
  for (const slot of slots) {
    const list = grouped.get(slot.dayKey) ?? [];
    list.push(slot);
    grouped.set(slot.dayKey, list);
  }

  const weekdayFmt = new Intl.DateTimeFormat(language, { weekday: 'short' });
  const dayFmt = new Intl.DateTimeFormat(language, { day: 'numeric' });
  const monthFmt = new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric' });

  const days: DayChip[] = [];
  for (let i = 0; i < 14; i++) {
    const current = new Date(monday);
    current.setDate(monday.getDate() + i);
    const key = `${current.getFullYear()}-${String(current.getMonth() + 1).padStart(2, '0')}-${String(
      current.getDate(),
    ).padStart(2, '0')}`;
    const dayIdx = current.getDay();
    days.push({
      dayKey: key,
      weekdayShort: weekdayFmt.format(current).toUpperCase(),
      dayNumber: dayFmt.format(current),
      monthLabel: monthFmt.format(current),
      isWeekend: dayIdx === 6 || dayIdx === 0,
      slots: grouped.get(key) ?? [],
    });
  }
  return days;
}

function NoAvailableSlots({ mentor }: { mentor: Mentor }) {
  const { t } = useTranslation();
  return (
    <div className="space-y-6 pb-8">
      <Link
        to={ROUTES.mentorshipMentors}
        className="text-xs font-semibold text-[var(--ms-primary)] hover:underline"
      >
        {t('mentorship.booking.back')}
      </Link>
      <EmptyState
        icon={<Calendar className="size-6" />}
        title={t('mentorship.booking.noSlots')}
        description={t(
          mentor.slotsError ? 'mentorship.live.slotsError' : 'mentorship.booking.noSlotsDescription',
        )}
        action={
          <Link
            to={ROUTES.mentorshipMentors}
            className="inline-flex h-10 items-center rounded-[10px] bg-[var(--ms-primary)] px-5 text-xs font-bold text-white"
          >
            {t('mentorship.booking.otherMentors')}
          </Link>
        }
      />
    </div>
  );
}

function BookingSlots({ mentor }: { mentor: Mentor }) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { draft, balance, trackName, isBackendPreviewMode, setBookingDraft } = useMentorship();
  const topicInputRef = useRef<HTMLInputElement | null>(null);

  const openSlots = useMemo(() => mentor.slots.filter((s) => s.available), [mentor.slots]);
  const defaultSlot =
    (draft?.mentorId === mentor.id ? openSlots.find((s) => s.id === draft.slotId) : null) ??
    openSlots.find((s) => s.startsAt.includes('16:30')) ??
    openSlots[0];

  const [selectedDayKey, setSelectedDayKey] = useState<string>(defaultSlot.dayKey);
  const [selectedSlotId, setSelectedSlotId] = useState<string>(defaultSlot.id);
  const [weekPage, setWeekPage] = useState(0);

  const weekDays = useMemo(() => buildWeekDays(mentor.slots, i18n.language), [mentor.slots, i18n.language]);
  const visibleDays = weekDays.slice(weekPage * WEEK_WINDOW, weekPage * WEEK_WINDOW + WEEK_WINDOW);
  const daySlots = useMemo(
    () => mentor.slots.filter((slot) => slot.dayKey === selectedDayKey),
    [mentor.slots, selectedDayKey],
  );
  const selectedSlot =
    daySlots.find((slot) => slot.id === selectedSlotId && slot.available) ??
    daySlots.find((slot) => slot.available) ??
    defaultSlot;

  const topicSchema = useMemo(
    () =>
      z.object({
        topic: z
          .string()
          .trim()
          .min(1, t('mentorship.booking.topicErrorRequired'))
          .min(5, t('mentorship.booking.topicErrorMin')),
      }),
    [t],
  );

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<{ topic: string }>({
    resolver: zodResolver(topicSchema),
    defaultValues: {
      topic:
        draft?.topic ||
        (isBackendPreviewMode ? 'React state management in a large application' : ''),
    },
  });

  const watchedTopic = watch('topic');
  const shortTimezone = getShortTimezoneLabel();
  const hasNoSessionsLeft = balance !== null && balance.remaining === 0;
  const resolvedTrack = mentor.trackNames[0] ?? trackName ?? 'Frontend Development';
  const topicField = register('topic');

  const handleSelectDay = (day: DayChip) => {
    setSelectedDayKey(day.dayKey);
    const firstOpen = day.slots.find((slot) => slot.available);
    if (firstOpen) {
      setSelectedSlotId(firstOpen.id);
    }
  };

  const onSubmit = ({ topic }: { topic: string }) => {
    if (!selectedSlot) return;
    const nextDraft: BookingDraft = {
      mentor,
      slot: selectedSlot,
      mentorId: mentor.id,
      slotId: selectedSlot.id,
      startsAt: selectedSlot.startsAt,
      durationMinutes: selectedSlot.durationMinutes,
      topic: topic.trim(),
    };
    setBookingDraft(nextDraft);
    navigate(ROUTES.mentorshipConfirmBooking, { state: { draft: nextDraft } });
  };

  return (
    <div className="mentorship-booking space-y-5 pb-8">
      {/* Page Title & Right Icon Tile */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ms-ink)] sm:text-[30px]">
              {t('mentorship.booking.title')}
            </h1>
            <Badge tone="brand">{t('mentorship.booking.chipDuration')}</Badge>
          </div>
          <p className="max-w-2xl text-xs text-[var(--ms-muted)] sm:text-sm">
            {t('mentorship.booking.subtitleWithMentor', { mentor: mentor.name })}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="hidden size-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--ms-border-tint)] bg-[var(--ms-surface-tint)] text-[var(--ms-primary)] sm:flex"
        >
          <Calendar className="size-5" />
        </div>
      </div>

      {/* Mentor Strip */}
      <Card
        padded={false}
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[var(--ms-border)] bg-[var(--ms-surface)] px-5 py-4 shadow-[var(--ms-shadow-card)]"
      >
        <div className="flex items-center gap-3.5">
          <MentorAvatar
            name={mentor.name}
            avatarUrl={mentor.avatarUrl}
            online
            className="size-11 rounded-full text-sm"
          />
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold text-[var(--ms-ink)]">
                <bdi>{mentor.name}</bdi>
              </h2>
              <Badge tone="success">{t('mentorship.booking.available')}</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ms-muted)]">
              {mentor.title && (
                <span>
                  <bdi>{mentor.title}</bdi>
                </span>
              )}
              <Badge tone="brand">{resolvedTrack}</Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Policy Strip */}
      <div className="flex items-center gap-2.5 rounded-xl border border-[var(--ms-border-tint)] bg-[var(--ms-surface-tint)] px-4 py-3 text-xs text-[var(--ms-ink-body)]">
        <Info className="size-4 shrink-0 text-[var(--ms-primary)]" aria-hidden="true" />
        <p>{t('mentorship.booking.policyBanner')}</p>
      </div>

      {/* Main 2-Column Booking Form */}
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
      >
        <div className="space-y-5 lg:col-span-8">
          {/* Card 1: Select Date */}
          <Card
            padded={false}
            className="space-y-4 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)] sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-[var(--ms-ink)]">
                  {t('mentorship.booking.selectDate')} <span className="text-danger">*</span>
                </h2>
                <p className="text-xs text-[var(--ms-muted)]">
                  {t('mentorship.booking.selectDateSub', { mentor: mentor.name })}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[var(--ms-ink)]">
                  {visibleDays[0]?.monthLabel}
                </span>
                <button
                  type="button"
                  disabled={weekPage === 0}
                  onClick={() => setWeekPage((page) => Math.max(0, page - 1))}
                  aria-label={t('mentorship.booking.previousWeek')}
                  className="flex size-7 items-center justify-center rounded-lg border border-[var(--ms-border)] bg-[var(--ms-surface)] text-[var(--ms-ink-body)] transition hover:bg-[var(--ms-surface-muted)] disabled:opacity-40"
                >
                  <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={(weekPage + 1) * WEEK_WINDOW >= weekDays.length}
                  onClick={() => setWeekPage((page) => page + 1)}
                  aria-label={t('mentorship.booking.nextWeek')}
                  className="flex size-7 items-center justify-center rounded-lg border border-[var(--ms-border)] bg-[var(--ms-surface)] text-[var(--ms-ink-body)] transition hover:bg-[var(--ms-surface-muted)] disabled:opacity-40"
                >
                  <ChevronRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
              {visibleDays.map((day) => {
                const openCount = day.slots.filter((s) => s.available).length;
                const isSelected = day.dayKey === selectedDayKey;
                const isDisabled = day.isWeekend || openCount === 0;

                return (
                  <button
                    key={day.dayKey}
                    type="button"
                    disabled={isDisabled}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectDay(day)}
                    className={`flex min-h-[82px] flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2.5 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)] ${
                      isSelected
                        ? 'border-[var(--ms-primary)] bg-[var(--ms-primary)] text-white shadow-sm'
                        : isDisabled
                          ? 'cursor-not-allowed border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] text-[var(--ms-subtle)] opacity-75'
                          : 'border-[var(--ms-border)] bg-[var(--ms-surface)] text-[var(--ms-ink)] hover:border-[var(--ms-border-tint)] hover:bg-[var(--ms-surface-tint)]'
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase">{day.weekdayShort}</span>
                    <span className="text-lg font-extrabold leading-none">{day.dayNumber}</span>
                    <span
                      className={`text-[10px] font-medium ${
                        isSelected
                          ? 'text-white/90'
                          : isDisabled
                            ? 'text-[var(--ms-subtle)]'
                            : 'text-[var(--ms-primary)]'
                      }`}
                    >
                      {day.isWeekend
                        ? t('mentorship.booking.weekend')
                        : openCount === 0
                          ? t('mentorship.booking.noSlots')
                          : t('mentorship.booking.slotsCount', { count: openCount })}
                    </span>
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Card 2: Available Time Slots */}
          <Card
            padded={false}
            className="space-y-4 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)] sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-bold text-[var(--ms-ink)]">
                    {t('mentorship.booking.availableTimeSlots')}
                  </h2>
                  {selectedSlot && <Badge tone="brand">{selectedSlot.shortDate}</Badge>}
                </div>
                <p className="mt-1 text-xs text-[var(--ms-muted)]">
                  {t('mentorship.booking.timezoneSub')}
                </p>
              </div>

              <div className="flex items-center gap-3 text-[11px] text-[var(--ms-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[var(--ms-online-dot)]" />
                  <span>{t('mentorship.booking.legendAvailable')}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[var(--ms-primary)]" />
                  <span>{t('mentorship.booking.legendSelected')}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[var(--ms-subtle)]" />
                  <span>{t('mentorship.booking.legendUnavailable')}</span>
                </span>
              </div>
            </div>

            {daySlots.length === 0 ? (
              <EmptyState
                title={t('mentorship.booking.noDaySlotsTitle')}
                description={t('mentorship.booking.noDaySlotsBody')}
              />
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {daySlots.map((slot) => {
                  const isSelected = slot.available && slot.id === selectedSlot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={!slot.available}
                      aria-pressed={isSelected}
                      onClick={() => slot.available && setSelectedSlotId(slot.id)}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-start transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)] ${
                        isSelected
                          ? 'border-[var(--ms-primary)] bg-[var(--ms-primary)] text-white shadow-sm'
                          : !slot.available
                            ? 'cursor-not-allowed border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] text-[var(--ms-subtle)]'
                            : 'border-[var(--ms-border)] bg-[var(--ms-surface)] text-[var(--ms-ink)] hover:border-[var(--ms-border-tint)] hover:bg-[var(--ms-surface-tint)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold">{slot.shortTime}</p>
                        <p
                          className={`mt-0.5 text-[10px] ${
                            isSelected ? 'text-white/80' : 'text-[var(--ms-muted)]'
                          }`}
                        >
                          {slot.time}
                        </p>
                      </div>

                      {isSelected ? (
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-[var(--ms-primary)]">
                          <Check className="size-3 stroke-[3]" aria-hidden="true" />
                        </span>
                      ) : !slot.available ? (
                        <span className="shrink-0 rounded-full bg-[var(--ms-border-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--ms-muted)]">
                          {t('mentorship.booking.unavailable')}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            )}
          </Card>

          {/* Card 3: Discussion Topic */}
          <Card
            padded={false}
            className="space-y-3 rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)] sm:p-6"
          >
            <div>
              <label htmlFor="booking-topic" className="text-sm font-bold text-[var(--ms-ink)]">
                {t('mentorship.booking.topicTitle')} <span className="text-danger">*</span>
              </label>
              <p className="mt-0.5 text-xs text-[var(--ms-muted)]">
                {t('mentorship.booking.topicHint')}
              </p>
            </div>

            <div className="relative">
              <Input
                id="booking-topic"
                hasError={Boolean(errors.topic)}
                placeholder={t('mentorship.booking.topicPlaceholder')}
                aria-describedby={errors.topic ? 'booking-topic-error' : undefined}
                {...topicField}
                ref={(el) => {
                  topicField.ref(el);
                  topicInputRef.current = el;
                }}
                className="!pe-10 !text-xs"
              />
              <button
                type="button"
                aria-label={t('mentorship.booking.editTopicLabel')}
                onClick={() => topicInputRef.current?.focus()}
                className="absolute end-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--ms-muted)] transition hover:bg-[var(--ms-surface-muted)] hover:text-[var(--ms-primary)]"
              >
                <Pencil className="size-3.5" aria-hidden="true" />
              </button>
            </div>

            {errors.topic?.message && (
              <p id="booking-topic-error" role="alert" className="text-xs font-medium text-danger">
                {errors.topic.message}
              </p>
            )}
          </Card>
        </div>

        {/* Right Sticky Column: SESSION DETAILS */}
        <aside className="lg:col-span-4">
          <Card
            padded={false}
            className="sticky top-6 overflow-hidden rounded-[18px] border-[var(--ms-border)] bg-[var(--ms-surface)] shadow-[var(--ms-shadow-card)]"
          >
            <div className="ms-hero-band space-y-2 p-5 text-white">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.08em] text-white/80">
                <Calendar className="size-3.5" aria-hidden="true" />
                <span>{t('mentorship.booking.summaryTitle')}</span>
              </div>
              <p className="text-base font-extrabold leading-snug">{selectedSlot.date}</p>
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-2.5 py-1 text-xs font-semibold">
                <Clock className="size-3.5" aria-hidden="true" />
                <span>{selectedSlot.time}</span>
              </div>
            </div>

            <div className="space-y-4 p-5 text-xs">
              <div className="flex items-start justify-between gap-2 border-b border-[var(--ms-border-soft)] pb-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                  {t('mentorship.booking.mentor')}
                </span>
                <div className="text-end">
                  <p className="font-bold text-[var(--ms-ink)]">
                    <bdi>{mentor.name}</bdi>
                  </p>
                  {mentor.title && (
                    <p className="text-[10px] text-[var(--ms-muted)]">
                      <bdi>{mentor.title}</bdi>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-b border-[var(--ms-border-soft)] pb-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                  {t('mentorship.booking.durationLabel')}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--ms-ink)]">
                  <Clock className="size-3.5 text-[var(--ms-muted)]" aria-hidden="true" />
                  <span>
                    {t('mentorship.common.minutesFull', { count: selectedSlot.durationMinutes })}
                  </span>
                </span>
              </div>

              <div className="space-y-2 border-b border-[var(--ms-border-soft)] pb-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                    {t('mentorship.common.topicLabel')}
                  </span>
                  {watchedTopic?.trim() && (
                    <Badge tone="brand">{t('mentorship.booking.selectedBadge')}</Badge>
                  )}
                </div>
                <p className="rounded-xl bg-[var(--ms-surface-muted)] px-3 py-2.5 italic text-[var(--ms-ink-body)]">
                  <bdi>
                    “{watchedTopic?.trim() || t('mentorship.booking.topicEmptyFallback')}”
                  </bdi>
                </p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--ms-subtle)]">
                  {t('mentorship.booking.timezoneLabel')}
                </span>
                <span className="font-medium text-[var(--ms-ink-body)]">{shortTimezone}</span>
              </div>

              {balance && (
                <div className="space-y-2 rounded-xl border border-[var(--ms-border-tint)] bg-[var(--ms-surface-tint)] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[var(--ms-ink-body)]">
                      {t('mentorship.common.mentorshipBalance')}
                    </span>
                    <span className="font-bold text-[var(--ms-primary)]">
                      {t('mentorship.common.sessionsRemainingCount', {
                        remaining: balance.remaining,
                      })}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-[var(--ms-primary)]"
                      style={{
                        width: `${balance.total ? (balance.remaining / balance.total) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              {hasNoSessionsLeft && (
                <p role="alert" className="rounded-lg bg-warning-soft p-3 text-xs text-warning">
                  {t('mentorship.live.noSessionsLeft')}
                </p>
              )}

              <MentorshipPrimaryButton
                type="submit"
                disabled={hasNoSessionsLeft}
                rightIcon={<ArrowRight className="size-4 rtl:rotate-180" />}
                className="w-full !h-11 !text-xs"
              >
                {t('mentorship.booking.continueConfirmation')}
              </MentorshipPrimaryButton>

              <p className="text-center text-[11px] leading-relaxed text-[var(--ms-muted)]">
                {t('mentorship.booking.footerNote')}
              </p>
            </div>
          </Card>
        </aside>
      </form>
    </div>
  );
}

export default function BookSessionPage() {
  const { id } = useParams<{ id: string }>();
  const { getMentorById } = useMentorship();
  const { t } = useTranslation();

  const mentor = getMentorById(id ?? '');
  if (!mentor) {
    return (
      <MentorshipNotice title={t('mentorship.live.mentorNotFound')}>
        <Link
          to={ROUTES.mentorshipMentors}
          className="text-sm font-semibold text-[var(--ms-primary)] hover:underline"
        >
          {t('mentorship.booking.otherMentors')}
        </Link>
      </MentorshipNotice>
    );
  }

  const openSlots = mentor.slots.filter((slot) => slot.available);
  return openSlots.length ? <BookingSlots key={mentor.id} mentor={mentor} /> : <NoAvailableSlots mentor={mentor} />;
}
