import type { ChatThread } from '@/features/mentorship/types/mentorship';

export type Message = {
  id: string;
  sender: 'mentor' | 'student';
  text: string;
  time: string;
  read?: boolean;
};

export type Conversation = {
  id: string;
  mentorId: string;
  mentorName: string;
  mentorRole: string;
  mentorTrack: string;
  avatarUrl: string;
  isOnline: boolean;
  lastMessage: string;
  lastMessageTime: string;
  tags: string[];
  unreadCount?: number;
  sessionId?: string;
  sessionChipLabel?: string;
  upcomingSession?: {
    date: string;
    time: string;
    subtitle?: string;
  };
  messages: Message[];
};

// PREVIEW: Fixture conversations preserved in chatData.ts matching Screen 13 ("Messages").
export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'alex-vance',
    mentorId: 'alex-vance',
    mentorName: 'Alex Vance',
    mentorRole: 'Senior Frontend Engineer & UI Architect',
    mentorTrack: 'Frontend Development',
    avatarUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    isOnline: true,
    lastMessage: 'Sure — send me the part you want to review.',
    lastMessageTime: '2:14 PM',
    tags: ['Frontend Mentor'],
    unreadCount: 1,
    sessionId: 'session-tariq-1',
    sessionChipLabel: 'Session Wed · 4:30 PM',
    upcomingSession: {
      date: 'Wednesday, Oct 25',
      time: '4:30 PM – 5:15 PM',
      subtitle: '45 min 1:1 Video Review',
    },
    messages: [
      {
        id: '1',
        sender: 'mentor',
        text: 'Hi Maya! What would you like to work on before our next session?',
        time: '2:05 PM',
      },
      {
        id: '2',
        sender: 'student',
        text: "Send me the part that's causing trouble and we can go through it together.",
        time: '2:12 PM',
        read: true,
      },
    ],
  },
  {
    id: 'elena-rostova',
    mentorId: 'tariq-ramos',
    mentorName: 'Elena Rostova',
    mentorRole: 'Full-Stack Mentor',
    mentorTrack: 'Frontend Development',
    avatarUrl:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    isOnline: true,
    lastMessage: 'Great job finishing the state module!',
    lastMessageTime: 'Yesterday',
    tags: ['Full-Stack Mentor'],
    unreadCount: 0,
    sessionId: 'session-elena-2',
    sessionChipLabel: 'Session Fri · 6:30 PM',
    upcomingSession: {
      date: 'Friday, Nov 15',
      time: '6:30 PM – 7:15 PM',
      subtitle: '45 min 1:1 Video Review',
    },
    messages: [
      {
        id: '1',
        sender: 'mentor',
        text: 'Great job finishing the state module! Review the pull request notes before Friday.',
        time: 'Yesterday',
      },
    ],
  },
  {
    id: 'marcus-chen',
    mentorId: 'zackary-huang',
    mentorName: 'Marcus Chen',
    mentorRole: 'UI Architect',
    mentorTrack: 'Frontend Development',
    avatarUrl:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    isOnline: false,
    lastMessage: "Let's review the hierarchy next Monday.",
    lastMessageTime: 'Oct 18',
    tags: ['UI Architect'],
    unreadCount: 0,
    sessionId: 'session-alex-completed',
    sessionChipLabel: 'Session Mon · 3:00 PM',
    upcomingSession: {
      date: 'Monday, Oct 30',
      time: '3:00 PM – 3:45 PM',
      subtitle: '45 min 1:1 Video Review',
    },
    messages: [
      {
        id: '1',
        sender: 'mentor',
        text: "Let's review the component hierarchy and tokens next Monday.",
        time: 'Oct 18',
      },
    ],
  },
];

export const MOCK_CHAT_THREADS: ChatThread[] = MOCK_CONVERSATIONS.map((conv) => ({
  id: conv.id,
  mentorId: conv.mentorId,
  participantName: conv.mentorName,
  avatarUrl: conv.avatarUrl,
  roleLabel: conv.tags[0] ?? conv.mentorRole,
  trackLabel: conv.mentorTrack,
  isOnline: conv.isOnline,
  lastMessage: conv.lastMessage,
  lastMessageAt: conv.lastMessageTime,
  unreadCount: conv.unreadCount ?? 0,
  sessionId: conv.sessionId,
  sessionChipLabel: conv.sessionChipLabel,
  upcomingSession: conv.upcomingSession
    ? {
        date: conv.upcomingSession.date,
        time: conv.upcomingSession.time,
        subtitle: conv.upcomingSession.subtitle ?? '45 min 1:1 Video Review',
      }
    : undefined,
  messages: conv.messages.map((msg) => ({
    id: msg.id,
    threadId: conv.id,
    author: msg.sender === 'student' ? 'me' : 'them',
    body: msg.text,
    sentAt: msg.time,
    read: msg.read,
  })),
}));
