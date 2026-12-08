import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Calendar,
  Check,
  CheckCheck,
  MessageSquare,
  MoreVertical,
  Paperclip,
  Plus,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react';

import { ROUTES } from '@/app/routes';
import { Badge, Card, EmptyState, Input } from '@/shared/components/ui';
import {
  MentorAvatar,
  MentorshipPrimaryButton,
} from '@/features/mentorship/components/MentorshipParts';
import { MOCK_CONVERSATIONS, type Conversation, type Message } from '@/features/mentorship/data/chatData';
import '@/features/mentorship/styles/mentorship.css';

export default function ChatPage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [activeConversationId, setActiveConversationId] = useState<string>(
    MOCK_CONVERSATIONS[0]?.id ?? '',
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);

  const filteredConversations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return conversations;
    return conversations.filter(
      (c) =>
        c.mentorName.toLowerCase().includes(query) ||
        c.mentorRole.toLowerCase().includes(query) ||
        c.tags.some((tag) => tag.toLowerCase().includes(query)),
    );
  }, [conversations, searchQuery]);

  const activeConversation =
    conversations.find((c) => c.id === activeConversationId) ?? filteredConversations[0] ?? null;

  const activeTrack = activeConversation?.mentorTrack ?? 'Frontend Development';

  function handleSendMessage(e: FormEvent) {
    e.preventDefault();
    if (!activeConversation || !inputText.trim() || isSending) return;

    setIsSending(true);
    const trimmed = inputText.trim();
    const newMessage: Message = {
      id: String(Date.now()),
      sender: 'student',
      text: trimmed,
      time: new Intl.DateTimeFormat(i18n.language, {
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date()),
      read: false,
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== activeConversation.id) return c;
        return {
          ...c,
          lastMessage: trimmed,
          lastMessageTime: t('mentorship.chat.todayDivider'),
          unreadCount: 0,
          messages: [...c.messages, newMessage],
        };
      }),
    );

    setInputText('');
    setIsSending(false);
  }

  return (
    <div data-theme-area="mentorship" className="mentorship-app w-full space-y-5 pb-6 text-[var(--ms-ink)]">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <div className="flex items-center gap-3.5">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-[var(--ms-primary)] text-white shadow-[var(--ms-shadow-card)]">
            <MessageSquare className="size-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[var(--ms-ink)]">
              {t('mentorship.chat.title')}
            </h1>
            <p className="text-xs text-[var(--ms-muted)]">{t('mentorship.chat.subtitle')}</p>
          </div>
        </div>

        <Badge tone="brand">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--ms-primary)]" />
          <span>{t('mentorship.chat.activeTrack', { track: activeTrack })}</span>
        </Badge>
      </div>

      {/* 3-Column Chat Workspace */}
      {conversations.length === 0 ? (
        <EmptyState
          icon={<MessageSquare className="size-5" />}
          title={t('mentorship.chat.noConversationsTitle')}
          description={t('mentorship.chat.noConversationsBody')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:min-h-[620px] lg:grid-cols-12">
          {/* Column 1: Conversations List */}
          <Card
            padded={false}
            className="flex flex-col overflow-hidden rounded-[20px] border-[var(--ms-border)] bg-[var(--ms-surface)] shadow-[var(--ms-shadow-card)] lg:col-span-4 xl:col-span-3"
          >
            <div className="flex items-center justify-between px-4 pb-3 pt-4">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-[var(--ms-ink)]">
                  {t('mentorship.chat.conversationsTitle')}
                </h2>
                <span className="flex size-5 items-center justify-center rounded-full bg-[var(--ms-surface-tint)] text-[11px] font-bold text-[var(--ms-primary)]">
                  {conversations.length}
                </span>
              </div>

              <Link
                to={ROUTES.mentorshipMentors}
                aria-label={t('mentorship.chat.newConversation')}
                className="flex size-8 items-center justify-center rounded-xl border border-[var(--ms-border)] bg-[var(--ms-surface-muted)] text-[var(--ms-ink)] transition hover:border-[var(--ms-border-tint)] hover:bg-[var(--ms-surface-tint)] hover:text-[var(--ms-primary)]"
              >
                <Plus className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="px-4 pb-3">
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute start-3 top-1/2 size-3.5 -translate-y-1/2 text-[var(--ms-subtle)]"
                />
                <Input
                  type="search"
                  placeholder={t('mentorship.chat.searchPlaceholder')}
                  aria-label={t('mentorship.chat.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="!h-9 !rounded-xl !border-[var(--ms-border-soft)] !bg-[var(--ms-surface-muted)] !ps-8 !text-xs"
                />
              </div>
            </div>

            <div className="flex-1 space-y-1 overflow-y-auto px-2 pb-2">
              {filteredConversations.length === 0 ? (
                <div className="px-3 py-8 text-center text-xs text-[var(--ms-muted)]">
                  {t('mentorship.chat.noConversationsTitle')}
                </div>
              ) : (
                filteredConversations.map((conv) => {
                  const isSelected = conv.id === activeConversation?.id;
                  return (
                    <button
                      key={conv.id}
                      type="button"
                      onClick={() => setActiveConversationId(conv.id)}
                      className={`group relative flex w-full items-start gap-3 rounded-2xl p-3 text-start transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ms-primary)] ${
                        isSelected
                          ? 'border-s-4 border-s-[var(--ms-primary)] bg-[var(--ms-surface-tint)]'
                          : 'hover:bg-[var(--ms-surface-muted)]'
                      }`}
                    >
                      <MentorAvatar
                        name={conv.mentorName}
                        avatarUrl={conv.avatarUrl}
                        online={conv.isOnline}
                        className="size-10 rounded-full text-xs"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="truncate text-xs font-bold text-[var(--ms-ink)]">
                            <bdi>{conv.mentorName}</bdi>
                          </h3>
                          <span className="shrink-0 text-[10px] font-medium text-[var(--ms-subtle)]">
                            {conv.lastMessageTime}
                          </span>
                        </div>

                        {conv.tags[0] && (
                          <span className="mt-1 inline-block rounded-md bg-[var(--ms-surface)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--ms-primary)]">
                            {conv.tags[0]}
                          </span>
                        )}

                        <p className="mt-1 line-clamp-2 text-[11px] text-[var(--ms-muted)]">
                          <bdi>{conv.lastMessage}</bdi>
                        </p>
                      </div>

                      {Boolean(conv.unreadCount) && (
                        <span
                          aria-hidden="true"
                          className="mt-1 size-2 shrink-0 rounded-full bg-[var(--ms-primary)]"
                        />
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <div className="mt-auto flex items-center gap-2 border-t border-[var(--ms-border-soft)] px-4 py-3 text-[11px] text-[var(--ms-muted)]">
              <ShieldCheck
                className="size-3.5 shrink-0 text-[var(--ms-primary)]"
                aria-hidden="true"
              />
              <span className="truncate">{t('mentorship.chat.privacyNote')}</span>
            </div>
          </Card>

          {/* Column 2: Active Message Thread */}
          <Card
            padded={false}
            className="flex min-h-[520px] flex-col overflow-hidden rounded-[20px] border-[var(--ms-border)] bg-[var(--ms-surface)] shadow-[var(--ms-shadow-card)] lg:col-span-8 xl:col-span-6"
          >
            {activeConversation ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ms-border-soft)] p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <MentorAvatar
                      name={activeConversation.mentorName}
                      avatarUrl={activeConversation.avatarUrl}
                      online={activeConversation.isOnline}
                      className="size-9 rounded-full text-xs"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h2 className="truncate text-sm font-bold text-[var(--ms-ink)]">
                          <bdi>{activeConversation.mentorName}</bdi>
                        </h2>
                        <Badge tone="brand">{activeConversation.mentorTrack}</Badge>
                      </div>
                      <p className="truncate text-[11px] text-[var(--ms-muted)]">
                        <bdi>{activeConversation.mentorRole}</bdi>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {activeConversation.sessionChipLabel && (
                      <Link
                        to={ROUTES.mentorshipSessionDetails.replace(
                          ':id',
                          activeConversation.sessionId ?? 'session-tariq-1',
                        )}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--ms-border-tint)] bg-[var(--ms-surface-tint)] px-3 py-1.5 text-[11px] font-semibold text-[var(--ms-primary)] transition hover:bg-[var(--ms-surface-tint-hover)]"
                      >
                        <Calendar className="size-3.5" aria-hidden="true" />
                        <span>{activeConversation.sessionChipLabel}</span>
                      </Link>
                    )}

                    <button
                      type="button"
                      aria-label={t('mentorship.chat.moreOptions')}
                      className="rounded-lg p-1.5 text-[var(--ms-muted)] transition hover:bg-[var(--ms-surface-muted)] hover:text-[var(--ms-ink)]"
                    >
                      <MoreVertical className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Messages Feed */}
                <div className="flex-1 space-y-4 overflow-y-auto bg-[var(--ms-surface-muted)]/60 p-5">
                  <div className="flex justify-center">
                    <span className="rounded-full border border-[var(--ms-border-soft)] bg-[var(--ms-surface)] px-3 py-1 text-[10px] font-semibold text-[var(--ms-muted)]">
                      {t('mentorship.chat.todayDivider')}
                    </span>
                  </div>

                  {activeConversation.messages.length === 0 ? (
                    <EmptyState
                      title={t('mentorship.chat.emptyThreadTitle')}
                      description={t('mentorship.chat.emptyThreadBody')}
                    />
                  ) : (
                    activeConversation.messages.map((msg) => {
                      const isMentor = msg.sender === 'mentor';
                      if (isMentor) {
                        return (
                          <div key={msg.id} className="flex items-start gap-2.5">
                            <MentorAvatar
                              name={activeConversation.mentorName}
                              avatarUrl={activeConversation.avatarUrl}
                              className="mt-0.5 size-7 rounded-full text-[10px]"
                            />
                            <div className="max-w-[75%]">
                              <div className="rounded-2xl rounded-ss-xs border border-[var(--ms-border-soft)] bg-[var(--ms-surface)] px-4 py-3 text-xs leading-relaxed text-[var(--ms-ink-body)] shadow-2xs">
                                <bdi>{msg.text}</bdi>
                              </div>
                              <span className="mt-1 block px-1 text-[10px] text-[var(--ms-subtle)]">
                                {msg.time}
                              </span>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div key={msg.id} className="flex flex-col items-end">
                          <div className="max-w-[75%]">
                            <div className="rounded-2xl rounded-se-xs border border-[var(--ms-border-tint)] bg-[var(--ms-surface-tint)] px-4 py-3 text-xs leading-relaxed text-[var(--ms-ink)] shadow-2xs">
                              <bdi>{msg.text}</bdi>
                            </div>
                            <div className="mt-1 flex items-center justify-end gap-1 px-1 text-[10px] text-[var(--ms-subtle)]">
                              <span>{msg.time}</span>
                              {msg.read ? (
                                <CheckCheck
                                  className="size-3 text-[var(--ms-primary)]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Check className="size-3" aria-hidden="true" />
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Composer */}
                <div className="border-t border-[var(--ms-border-soft)] bg-[var(--ms-surface)] p-4">
                  <form
                    onSubmit={handleSendMessage}
                    className="flex items-center gap-2 rounded-full border border-[var(--ms-border)] bg-[var(--ms-surface)] p-1.5 ps-3.5 shadow-2xs focus-within:border-[var(--ms-primary)]"
                  >
                    <button
                      type="button"
                      aria-label={t('mentorship.chat.attachFile')}
                      className="rounded-full p-1.5 text-[var(--ms-muted)] transition hover:bg-[var(--ms-surface-muted)] hover:text-[var(--ms-primary)]"
                    >
                      <Paperclip className="size-4" aria-hidden="true" />
                    </button>

                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder={t('mentorship.chat.composerPlaceholder')}
                      aria-label={t('mentorship.chat.composerPlaceholder')}
                      className="min-w-0 flex-1 bg-transparent text-xs text-[var(--ms-ink)] placeholder:text-[var(--ms-subtle)] outline-none"
                    />

                    <MentorshipPrimaryButton
                      type="submit"
                      size="sm"
                      isLoading={isSending}
                      disabled={!inputText.trim() || isSending}
                      aria-label={t('mentorship.chat.send')}
                      className="!h-8 !rounded-full !px-4 !text-xs"
                    >
                      <Send className="size-3.5 rtl:-scale-x-100" aria-hidden="true" />
                    </MentorshipPrimaryButton>
                  </form>
                </div>
              </>
            ) : null}
          </Card>

          {/* Column 3: Mentor Profile & Upcoming Session Rail */}
          {activeConversation && (
            <Card
              padded={false}
              className="flex flex-col items-center rounded-[20px] border-[var(--ms-border)] bg-[var(--ms-surface)] p-5 shadow-[var(--ms-shadow-card)] lg:col-span-12 xl:col-span-3"
            >
              <div className="mt-2">
                <MentorAvatar
                  name={activeConversation.mentorName}
                  avatarUrl={activeConversation.avatarUrl}
                  online={activeConversation.isOnline}
                  verified
                  className="size-20 rounded-2xl text-xl shadow-sm"
                />
              </div>

              <h3 className="mt-3 text-center text-sm font-extrabold text-[var(--ms-ink)]">
                <bdi>{activeConversation.mentorName}</bdi>
              </h3>
              <p className="mt-0.5 text-center text-xs text-[var(--ms-muted)]">
                <bdi>{activeConversation.mentorRole}</bdi>
              </p>

              <Badge tone="brand" className="mt-2.5">
                {activeConversation.mentorTrack}
              </Badge>

              <div className="mt-6 w-full space-y-3 rounded-2xl border border-[var(--ms-border-soft)] bg-[var(--ms-surface-muted)] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--ms-subtle)]">
                    {t('mentorship.chat.upcomingSessionLabel')}
                  </span>
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-[var(--ms-primary)]"
                  />
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[var(--ms-primary)] text-white">
                    <Calendar className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[var(--ms-ink)]">
                      {activeConversation.upcomingSession?.date ?? 'Wednesday, Oct 25'}
                    </p>
                    <p className="text-[11px] text-[var(--ms-muted)]">
                      {activeConversation.upcomingSession?.time ?? '4:30 PM – 5:15 PM'}
                    </p>
                    <p className="mt-0.5 text-[10px] text-[var(--ms-subtle)]">
                      {activeConversation.upcomingSession?.subtitle ?? '45 min 1:1 Video Review'}
                    </p>
                  </div>
                </div>

                <MentorshipPrimaryButton
                  size="sm"
                  onClick={() =>
                    navigate(
                      ROUTES.mentorshipSessionDetails.replace(
                        ':id',
                        activeConversation.sessionId ?? 'session-tariq-1',
                      ),
                    )
                  }
                  className="w-full !h-9 !text-xs"
                >
                  {t('mentorship.chat.viewSession')}
                </MentorshipPrimaryButton>

                <Link
                  to={ROUTES.mentorshipMentorProfile.replace(':id', activeConversation.mentorId)}
                  className="flex h-9 w-full items-center justify-center rounded-[10px] border border-[var(--ms-border)] bg-[var(--ms-surface)] text-xs font-semibold text-[var(--ms-ink)] transition hover:border-[var(--ms-border-tint)] hover:text-[var(--ms-primary)]"
                >
                  {t('mentorship.chat.viewMentorProfile')}
                </Link>
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
