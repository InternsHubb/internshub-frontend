# Internships Feature (`src/features/internships/`)

**Owner:** Developer 6 — Student Dashboard Home, Internship Journey & Squad Project Workspace

## Owned Routes (`routes.tsx`)

All routes compose inside the shared `StudentLayout` under `/dashboard` (`ProtectedRoute`):

Each internship plan has its own route tree (`<plan>` = `3-months`, `6-months`, `12-months`):

| Route | Component | Sidebar Footer Slot |
|---|---|---|
| `/dashboard` (index) | `pages/DashboardHomePage.tsx` | — |
| `/dashboard/internship/3-months` | `pages/ThreeMonthsInternshipPage.tsx` | `InternshipSidebarFooter` |
| `/dashboard/internship/6-months` | `pages/SixMonthsInternshipPage.tsx` | `InternshipSidebarFooter` |
| `/dashboard/internship/12-months` | `pages/TwelveMonthsInternshipPage.tsx` | `InternshipSidebarFooter` (required courses) |
| `/dashboard/internship/<plan>/project` | `pages/ProjectPage.tsx` | `InternshipSidebarFooter` |
| `/dashboard/internship/<plan>/project/details` | `pages/ProjectDetailsPage.tsx` | `InternshipSidebarFooter` |
| `/dashboard/internship/<plan>/project/review` | `pages/ProjectReviewPage.tsx` | `InternshipSidebarFooter` |
| `/dashboard/internship/<plan>/project/done` | `pages/ProjectDonePage.tsx` | `InternshipSidebarFooter` |
| `/dashboard/internship/<plan>/project/completed` | `pages/ProjectCompletedPage.tsx` | `InternshipSidebarFooter` |
| `/dashboard/internship/<plan>/project/final-review` | `pages/ProjectFinalReviewPage.tsx` | `InternshipSidebarFooter` |
| `/dashboard/internship/<plan>/project/results` | `pages/ProjectResultsPage.tsx` | `InternshipSidebarFooter` |

- Journey frames: `?state=<id>` (ids in `data/internshipDashboard.ts` → `INTERNSHIP_STATES`, e.g.
  `github-missing`, `squad-you-ready`) or `?step=<stepper step>`.
- Legacy `/dashboard/internship[/project/...]?plan=3m|6m|12m` URLs redirect to the matching plan
  (`components/LegacyInternshipRedirect.tsx`); no `?plan` opens 3 months.
- Backend is disconnected: each plan reads its mock (`data/plans/*.mock.ts`) via `hooks/useInternshipPlan.ts`.

## Folder Structure

- `pages/` — Dashboard home, internship journey page, and all 7 squad project workflow pages
- `components/` — Journey views (`CoursesStageView`, `InterviewReviewView`, `FindingSquadView`, `SquadReadyView`), sprint & kanban board (`SprintSelect`, `TaskBoard`, `ProjectWork`, `ProjectDetailsModal`, `GithubUsernameCard`), `InternshipSidebarFooter`, and `home/` widgets
- `hooks/` — `useInternship.ts`, `useHomeActivity.ts`, `useSquadBoard.ts`
- `data/` — `internshipDashboard.ts` (journey frames), `plans/` (`planJourney.ts` + one mock per plan)
- `utils/` — `internship.ts`, `homeJourney.ts`, `homeShared.ts`
- `services/` — `internshipsService.ts` (clean future backend boundary)
- `types/` — `internships.types.ts`
- `locales/` — `en.json` and `ar.json` (namespace: `internships`)

## Future Backend Dependencies (`services/internshipsService.ts`)

- Active enrollment, package & track resolution
- Technical interview status & assigned level
- Squad details, formation state & team roster
- Sprint list, sprint task board & drag/drop task status transitions
- GitHub username persistence
- Dashboard home next mentor session & today's active sprint task
