# Development notes

Notes for team members. The public overview is in the [README](../README.md); every change is listed in [`PROJECT_LOG.md`](PROJECT_LOG.md).

## Design decisions

| Topic | Decision |
| --- | --- |
| Unit | Single characters only: real characters vs. pseudo-characters (no words). |
| Who it is for | Learners of Chinese; researchers who need to check participants' Chinese level; Chinese teachers. |
| Native speakers | Tested as the difficulty baseline: real characters most native speakers do not know, and pseudo-characters they take for real, are dropped. |
| Validity | The team collects participants' Chinese proficiency test scores (for example TOCFL) and checks for a positive correlation with the test score. |
| Stimuli | Every item is an image rendered in Noto Serif TC with the pseudo-character maker. Pseudo-characters that already exist in Unicode are not used. |
| Test length | 90 items per test, real : pseudo = 2 : 1 (60 and 30), as in LEXTALE_CH. |
| Main score | Averaged score (0 to 100); the Ghent score is also reported. This holds only while the form has exactly 60 real and 30 pseudo items. |
| System | Built by the team (not Pavlovia, JATOS or similar). |
| Database (full system) | MySQL 8.0 or later, `utf8mb4`, `utf8mb4_bin` for character columns. |
| Hosting for the pilot | No server. The pilot runs on GitHub Pages and saves results to a Google Sheet. |
| Licenses | Code: MIT. Item bank and stimulus images: CC BY 4.0. Frequency counts from the Ministry of Education tables are not covered by CC BY. |

## Two versions of the test

Both share the test logic (trial display, keys, reaction-time measurement) but differ in where they run and where results go.

| | Pilot page (no maintenance) | Full system |
| --- | --- | --- |
| Code | `web/pilot.html`, `web/apps-script/Code.gs` | `server/`, `web/index.html` |
| Runs on | GitHub Pages | A server the team runs (Docker Compose) |
| Results go to | A Google Sheet owned by the team, through an Apps Script web app | MySQL database |
| Status | Live | Skeleton; not deployed |
| Docs | [`pilot-hosting.md`](pilot-hosting.md) | [`../server/README.md`](../server/README.md) |

Item analysis: `analysis.html` on the pilot site reads the latest runs from the results sheet and shows per-item statistics. See [`../web/README.md`](../web/README.md).

## Item set

The pilot item set, how it was made and how the real characters were chosen are described in the item set's own README under `stimuli/sets/`. The final test will be one fixed set of 60 real and 30 pseudo items, chosen from the pilot data with classical item analysis (percent correct, point-biserial correlation) and item response theory (IRT) [TBD].

## Open issues

1. **Hosting of the full system.** Whether the school or the lab can host it, and who maintains it. To be discussed with the supervisor. Until then the pilot uses the no-maintenance setup.
2. **Manual review of the item set.** Not finished. See the item set's README.
3. **cjkvi-ids license.** Structure strings were looked up in cjkvi-ids. Its license is GPL-2.0 [Unverified, confidence 60%; check the cjkvi-ids repository]; whether storing these strings is fine needs to be confirmed.
4. **Participant recruitment.** Channels and target numbers for native speakers and learners [TBD].
5. **Matching stroke counts.** Whether real and pseudo items should be matched on mean stroke count [TBD].
6. **Items are public.** The repository and the pilot site are public, so the items and which ones are real can be seen by anyone who looks at the item set or the page's files. The README does not point to them. Whether the final fixed set should be kept out of the public repository is [TBD].
