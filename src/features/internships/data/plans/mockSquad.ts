import seniorPhoto from '@/features/internships/assets/journey/senior-photo.webp';
import { AVATARS } from '@/features/internships/data/internshipDashboard';
import type { PlanMock } from '@/features/internships/data/plans/planJourney';
import type { SquadDetailsDto } from '@/features/internships/types/internships.types';

// Squad shown in the "pre start" and project frames (Figma 66:36603): three members, seat 4
// open, Senior "Ahmed Ahmed Ali". Shared by the plan mocks while the backend is disconnected.
export function mockSquad(): SquadDetailsDto {
  const joinedAt = '2026-10-23T09:00:00.000Z';
  return {
    id: 'mock-squad-1',
    trackId: 'track-uiux',
    trackName: 'UI/UX',
    trackCode: 'UIUX',
    level: 'Mid',
    status: 'Forming',
    seniorUserId: 'mock-senior-1',
    seniorName: 'Ahmed Ahmed Ali',
    seniorEmail: 'senior@example.com',
    repositoryUrl: 'https://github.com/internshub/taskflow',
    startedAt: null,
    createdAt: joinedAt,
    members: [
      { userId: 'mock-member-1', fullName: 'Merna Adel', email: 'merna@example.com', joinedAt },
      { userId: 'mock-member-2', fullName: 'Ahmed Ali', email: 'ahmed@example.com', joinedAt },
      { userId: 'mock-member-3', fullName: 'Sama Kassem', email: 'sama@example.com', joinedAt },
    ],
  };
}

// "Your project" card of the "pre start" frames (66:36603).
export const MOCK_PROJECT = {
  name: 'TaskFlow — Task Management App',
  description:
    'Build a task management application where users can organize tasks, track progress, and collaborate with their team.',
  sprints: 4,
  sprintWeeks: 1,
};

// People details for the Profile card, the squad members and the Senior (66:35325, 66:36769,
// 66:36862). Member contacts are placeholders.
export const MOCK_PEOPLE: PlanMock['people'] = {
  profile: { name: 'Merna Adel', initials: 'MA', role: 'UI/UX Designer', track: 'UI/UX Design', company: 'DesignCraft Agency' },
  members: {
    'mock-member-1': { avatar: AVATARS.girl, track: 'UI/UX', trackTone: 'uiux', github: 'Merna.Adel2' },
    'mock-member-2': { avatar: AVATARS.curly, track: 'FRONTEND', trackTone: 'frontend', github: 'Ahmed.Ali' },
    'mock-member-3': { avatar: AVATARS.beanie, track: 'AI', trackTone: 'ai', github: 'Sama.Kassem' },
  },
  seniorPhoto,
};
