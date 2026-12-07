# Figma Progress — Courses Screens

Figma file: **EdTech** (`GON40lKdrVcLpiNEhnbYDa`), page **UI After Updates**.

- Screenshot status: `saved` · `invalid` · `duplicate-of-67163` · `needs-review` · `screenshot-pending` · `—`
- Visual verification: `verified` · `not-checked`
- Implementation: `todo` · `done` · `blocked` · `skipped`

> Figma connector in this environment exposes `get_file_nodes` / `render_images` / `get_file`
> but **not** `get_design_context` / `get_screenshot`. Screenshots are rendered with
> `render_images` (PNG, scale 2) into `docs/figma-screens/`.

## Screens

| # | Node | Screen | Screenshot | Verified | Impl | Mapped file | Notes |
|---|------|--------|------------|----------|------|-------------|-------|
| 1 | 300:64807 | Locked 3m + Profile/timeline panel | — | — | done | `pages/CoursesCatalogPage.tsx` (`?state=locked`) | `ProfilePanel variant="locked"` + `CoursesEmptyState`. Demo state via query param. |
| 2 | 300:65085 | Locked 3m + Choose Your Growth Plan | — | — | done | `pages/PlansPage.tsx` (`/dashboard/courses/plans`, `?state=plans`) | `UpgradePlans`; prices from placeholder config. |
| 3 | 300:65363 | Your Required Courses dropdown | — | — | done | `components/RequiredCoursesDropdown.tsx` | Used in catalog header. |
| 4 | 300:65393 | Filters panel (default + selected) | — | — | done | `components/CoursesFiltersPanel.tsx` | Default state has disabled Apply. |
| 5 | 300:65512 | Download Successful dialog | — | — | done | `components/DownloadStatusDialog.tsx` | Preview via `?dialog=success`. |
| 6 | 300:65521 | Download Failed dialog | — | — | done | `components/DownloadStatusDialog.tsx` | Shown when the service rejects. |
| 7 | 300:65529 | 6m catalog | — | — | done | `pages/CoursesCatalogPage.tsx` (index) | Titled “Courses Related To Your Track” in the implemented copy. |
| 8 | 300:66398 | Your Courses / Finished Courses + Profile panel | — | — | done | `pages/CoursesCatalogPage.tsx` (`?state=my`) | `EnrolledCourseCard` / `FinishedCourseCard`. |
| 9 | 300:66834 | Course details — pre-enrollment | — | — | done | `pages/CourseDetailsPage.tsx` | Layout later aligned to the 71934/71406 frames (no hero, description under title). |
| 10 | 300:67163 | Course details — enrolled (13/32) | — | — | done | `pages/CourseDetailsPage.tsx` (`?state=enrolled`) | Layout aligned to 71934. |
| 11 | 300:67693 | Video course — 35% progress | — | — | done | `pages/CourseVideoPage.tsx` | Layout aligned to 68077/68461. |
| 12 | 300:68077 | Video 100% + final quiz row | saved `docs/figma-screens/300_68077.png` | verified | done | `pages/CourseVideoPage.tsx` (`?state=complete`) | 100% panel, all lessons green, final quiz locked. |
| 13 | 300:68461 | Video, learning panel collapsed | saved `docs/figma-screens/300_68461.png` | verified | done | `pages/CourseVideoPage.tsx` (`?panel=collapsed`) | Panel toggle collapses the lesson list. |
| 14 | 300:68691 | All lessons complete — Get Your Certificate | saved `docs/figma-screens/300_68691.png` | verified | done | `pages/CourseVideoPage.tsx` (`?state=certificate`) | Celebration card with “Get Your Certificate” CTA. No certificate route exists, so the CTA opens details `?state=completed` for now (flagged in the report); illustration cropped from this frame into `public/assets/courses/course-celebration.png`. |
| 15 | 300:69933 | All lessons complete — Take The Quiz | saved `docs/figma-screens/300_69933.png` | verified | done | `pages/CourseVideoPage.tsx` (`?state=quiz`) | Celebration card with “Take The Quiz” CTA → `courseQuizPath(id)`. |
| 16 | 300:71192 | Standalone Course learning panel (340×1351) | saved `docs/figma-screens/300_71192.png` | verified | done | `components/CourseLearningPanel.tsx` | Completed variant of the panel. |
| 17 | 300:71406 | Details — completed 32/32 | saved `docs/figma-screens/300_71406.png` | verified | done | `pages/CourseDetailsPage.tsx` (`?state=completed`) | “Course Completed!” rail, 32/32, 100%, green progress bars. |
| 18 | 300:71934 | Details — enrolled (same as 67163) | saved `docs/figma-screens/300_71934.png` | verified | done | `pages/CourseDetailsPage.tsx` (`?state=enrolled`) | Distinct from 71406 (13/32 vs 32/32); layout matches 67163. |
| 19 | 300:72327 | Quiz in progress (Q4/20) | saved `docs/figma-screens/300_72327.png` (headed Chrome + pixel crop) | verified | done | `pages/CourseQuizPage.tsx` (`?state=in-progress`, default) | 4/20 answered, Q4 active, B selected, navy bar. |
| 20 | 367:37070 | Quiz last question 20/20 Results | saved `docs/figma-screens/367_37070.png` | verified | done | `pages/CourseQuizPage.tsx` (`?state=last-question`) | 20/20, full navy bar, all pills green, “Results” button calls `submitQuizAttempt` (not connected). |
| 21 | 300:72472 | Review passed 90% | saved `docs/figma-screens/300_72472.png` | verified | done | `pages/CourseQuizPage.tsx` (`?state=review-pass`) | Green full bar, score card 90%, B correct, “Take Your Certificate”. |
| 22 | 300:72619 | Review failed 45% | saved `docs/figma-screens/300_72619.png` | verified | done | `pages/CourseQuizPage.tsx` (`?state=review-fail`) | Red full bar, score card 45%, B correct + C chosen-wrong, two CTAs. |
| 23 | 300:72767 | Result — Congratulations! You Passed! | saved `docs/figma-screens/300_72767.png` | verified | done | `pages/CourseQuizPage.tsx` (`?state=result-pass`) | Illustration cropped to `public/assets/courses/quiz-pass.png`; card “Your Score: 90%”. |
| 24 | 300:72921 | Result — Don't Give Up! | saved `docs/figma-screens/300_72921.png` | verified | done | `pages/CourseQuizPage.tsx` (`?state=result-fail`) | Illustration cropped to `public/assets/courses/quiz-fail.png`; card 40% vs body 45% kept literal. |

## Track B retry log

| Pass | Time (UTC) | Result |
|------|-----------|--------|
| 1 | 2026-12-02 | All 13 pending nodes returned `Provider rate limit was exceeded.` (probe: 300:65529). None promoted. |
| 2 | 2026-12-02 | Same error after 45s backoff (probes: 300:68077/300:68461/300:68691, then 300:68077). None promoted. |
| 3 | 2026-12-02 | Same error after 90s backoff (probe: 300:71406). None promoted. Retry limit reached — stayed `spec-pending`. |

## Screenshot download log

`render_images` (PNG, scale 2, `useAbsoluteBounds`) — worked intermittently, so nodes were requested in small batches.

| Batch | Nodes | Result |
|-------|-------|--------|
| 1 | 300:68077 | saved |
| 2 | 300:68461, 300:68691, 300:69933, 300:71192, 300:71406, 300:71934 | saved (6 files; first attempt returned “Provider request outcome is unknown”, retried after 25s) |
| 3 | 300:72327, 367:37070, 300:72472, 300:72619, 300:72767, 300:72921 | failed — `Provider rate limit was exceeded.` (3 attempts, 40s/80s backoff) |
| 4 (session 3) | 300:72327 + 367:37070, then 300:72472 + 300:72619, then 300:72767 + 300:72921 | all failed — `Provider rate limit was exceeded.` (30s/60s/120s/120s backoff). No new files saved. |
| 5 (session 4) | 300:72327 + 367:37070 (x2), 300:72327, 367:37070, 300:72472 + 300:72619 (x2), 300:72767 + 300:72921 (x2) | all failed — `Provider rate limit was exceeded.` after 30s/60s/120s backoff. No new files saved; all six remain `screenshot-pending`. |
| 6 (session 5) | all six nodes | **saved via fallback:** headed offscreen Chrome rendered the Figma viewer (node-id URL, 100%, UI hidden, DPR 1.5) to 2400×2100 PNGs, then a PowerShell pixel-run scan cropped each raw capture to the frame (2156×1614). `render_images` was not used because it kept returning `Provider rate limit was exceeded.` |

## Known Figma inconsistencies (kept literal)

- **66834 / 67163 / 71934** — the title says “Master Data Analysis…” while the curriculum is UI/UX.
- **300:72921** — score card shows 40% while body copy says 45%; frame is named “successed” but depicts failure.
- **300:72472 / 300:72619** — result headers say “You answered 4/20” while the review bar is drawn full width.
- **300:72327 / 367:37070 / 300:72472 / 300:72619** — every question screen reuses the same “What is the main purpose of Data Analysis?” placeholder question and A–D options; Q4 and Q20 are represented only by the active pill.
- **300:72472** — three visible wrong pills (Q2, Q5, Q6) imply 17/20 = 85%, but the score card says 90%. Kept literal: visible wrong pills as drawn; the remaining wrongs needed for 90% are not shown.
- **300:72619** — the same three visible wrong pills appear on a 45% result; the additional 8 wrong questions are hidden below the crop.
- **300:65085** — 12 Months is 3499 EGP/month and 6 Months is 5499 EGP/month (looks reversed).
- **300:71406** — rail shows 32/32 completed while the curriculum still shows one lesson “In Progress”. Kept literal.
- **300:68461 vs 300:71934** — both show “Course Content” collapsed, but 71934 keeps the “Module Progress” row visible while 68461 hides it. Implemented with the module-progress row always visible.

## Notes

- Design tokens were appended to `src/styles/tokens.css` (see final report); the old purple palette was left untouched.
- All content in `data/coursesScreensData.ts` is placeholder content; no course content API exists yet.
- The courses dashboard routes were moved out of `StudentLayout` so these screens can render `CoursesShell`.
- Screenshots are reference-only assets; temporary Figma image URLs are never referenced from code.
- The celebration illustration is cropped from `docs/figma-screens/300_68691.png` into `public/assets/courses/course-celebration.png`.
- Responsive check for rows 12–18: LTR + RTL at 390 / 768 / 1440 CSS px; `scrollWidth === innerWidth` at 390 in both directions.
- Quiz result illustrations are cropped from the reference captures into `public/assets/courses/quiz-pass.png` (700×720, from 300:72767) and `quiz-fail.png` (760×585, from 300:72921).
- `CourseQuizPage` previews every state with `?state=in-progress|last-question|review-pass|review-fail|result-pass|result-fail`. The Results button calls `submitQuizAttempt` (throws `BackendNotConnectedError`) and shows an inline error instead of faking a result; result/review screens are preview states only.
- “Take The Certificate” / “Take Your Certificate” temporarily navigate to course details `?state=completed` because no certificate route exists yet.
- The Figma frames put the module 2 lessons and its attachment cards in separate cards, while module 1 groups them. Implemented as one grouped card per module (module 1 pattern) for both.
