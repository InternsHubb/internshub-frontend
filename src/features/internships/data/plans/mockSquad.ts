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
