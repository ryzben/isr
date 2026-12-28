# Changelog

## 2026-12-28 — Finalize round 1: quick fixes (`fix/finalize-1`)

### Fixed
- Search: a five-digit zip code finds the schools with that zip in their address (`zipOf` in `assets/school-core.js`). It never matches a house number.
- Wording: "in preview" and "free during preview" are gone from sign in, sign up, the homepage and school profiles.
- Account: removed the hidden "Inquiries: coming soon" panel. "Close account" now says it sends us a request, which is what it does.

### Added
- New review alert: when a parent submits a review, we get an email with the school and the rating (Formspree, same as new jobs). The review text, name and email are not sent.

### Database changes made by hand the same day (approved by AB)
Source: each school's own website, read on 2026-12-28. Address and phone were empty unless an old value is shown.
- `al-arqam-islamic-school`: 6990 65th St, Sacramento, CA 95823; (916) 391-3333
- `al-ghazaly-school`: city Wayne → Fairfield; address 970 Black Oak Ridge Rd, Wayne, NJ 07470 → 369 Passaic Avenue, Fairfield, NJ 07004; phone (862) 377-0876
- `al-iman-school`: 8989 Van Wyck Expy, Jamaica, NY 11435 (town and zip from public school directories); (718) 297-6522; website (was empty) https://al-imanschool.org
- `arqams-academy`: 2401 5th St S, St. Petersburg, FL 33705
- `brighter-horizons-academy`: 3145 Stars Dr, Garland, TX 75044; (972) 675-2062
- `granada-islamic-school`: 3003 Scott Blvd, Santa Clara, CA 95054; (408) 980-1161
- `islamic-school-of-columbia-mo`: address 408 Locust St, Columbia, MO → 408 Locust St, Columbia, MO 65201; phone (573) 442-1556
- `new-horizon-school-pasadena`: 651 N. Orange Grove Blvd, Pasadena, CA 91103; (626) 795-5186
- `noor-ul-iman-school`: 4137 Route 1 South, Monmouth Junction, NJ 08852; (732) 329-1800
- `razi-school`: 55-11 Queens Blvd, Woodside, NY 11377; (718) 779-0711
- `rising-star-academy`: 4613 Cottage Place, Union City, NJ 07087
- `source` and `source_url` were filled in for the nine of these that had none.

## 2026-12-28 — Fixes from the weekly website test (`fix/site-test-2026-12`)

Source: the test of 2026-12-22 (13 failures). The blog search box was already removed on 2026-12-24; the other 12 are fixed here. Design, wording and search are unchanged apart from what is listed.

### Fixed
- Grade filter: grades are read as ranges, so "PreK–12" counts as elementary, middle and high. Middle school lists 49 of the 58 schools instead of 18, elementary 52 instead of 51 (VPK–12 was missed), high school 35 as before. Schools with no grades still show under no level. Rules and wordings: `gradeRanges` in `assets/school-core.js`, `tests/site-test-fixes.test.mjs`.
- Database outage: `data/schools.json` (the copy used only while Supabase is down) had 29 of 58 schools. It is up to date, and every Vercel build now refreshes it. A school, state or city that the copy doesn't have is reported as "temporarily unavailable" (503), never as "not found" (404).
- Write a review: star ratings and choice pills work with the keyboard, with a visible focus. The right arrow adds a star. Submitting without a rating now says so. The "This is about" choices on `/contact` had the same problem.
- Phones, school profile: long values (programs, email addresses) wrap instead of making the page scroll sideways, and the "Is this your school?" box puts its button under the text.
- Phones, directory: the Save heart sits under the picture instead of covering the logo or initials.
- Link previews: `claim`, `compare`, `jobs`, `membership`, `post-a-job`, `signin` and `signup` have full preview tags. The preview image is now a PNG (`assets/og-image.png`, same content as the SVG, 1200x630), because Facebook, LinkedIn and X don't show SVG.
- Search engines: `/compare` and `/membership` are in the sitemap; `/signin` and `/signup` are `noindex`.
- Privacy policy: removed the two mentions of the prayer-times widget and the Aladhan API, which the site no longer uses. "Last updated" is December 28, 2026.
- Headings: no page skips a level. Sizes and styles are unchanged.
- Compare box on school profiles: the search field has a name for screen readers and a visible focus.

### Database changes made by hand the same day
Source: each school's own website, read on 2026-12-28.
- `rappahannock-islamic-school-of-excellence`: phone (was empty) → (703) 493-0805
- `harmony-academy`: email (was empty) → admin@harmonyma.org
- `noorwood-academy`: email → nowa.admin@noorwood.org (was a staff member's personal address, not repeated here)

## 2026-12-24 — Database changes made by hand (old values kept here so they can be undone)

School records in Supabase `public.schools`, old value → new value:
- `bayaan-academy`: city Thonotosassa → Temple Terrace; address → 10917 N. 56th Street, Temple Terrace, FL 33617; phone → (813) 442-4539; grades K–11 → K–12 (also in the description).
- `noor-ul-iman-school`: website niischool.org → https://www.nuischool.org
- `brighter-horizons-academy`: website (empty) → https://www.bhaprep.org
- `granada-islamic-school`: grades K–8 → PreK–12 (also in the description).
- `al-arqam-islamic-school`: website https://alarqam.com (now a "domain for sale" page) → https://www.alarqamislamicschool.org (address and phone match).
- `american-youth-academy`: website https://ayatampa.org (does not open) → https://www.ayatampa.org
- `muslim-center-school`: website https://muslimcenter-ny.org (does not open) → https://www.muslimcenterschool.org
- `al-noor-school`: website https://alnoorschool.org ("under construction") → https://www.alnoornyc.org
- `al-noor-school`: address and phone (both empty) → 675 4th Ave, Brooklyn, NY 11232; (718) 768-7181. Source: the school's own site.
- `muslim-center-school`: address and phone (both empty) → 137-58 Geranium Ave, Flushing, NY 11355; (718) 460-2127. Source: the school's own contact page.
- Nine schools that had no website (website, address and phone were empty unless an old value is shown). Source: each school's own site.
  - `alazhar-school`: website https://www.alazharschool.net
  - `clara-mohammed-school-of-miami`: website https://claramohammedschool.org
  - `salah-tawfik-elementary-and-middle-school`: website https://stemschool.net; address 5457 NW 108th Ave → 5455 NW 108th Ave
  - `austin-peace-academy`: https://www.apacademy.org; 5110 Manor Rd, Austin, TX 78723; (512) 926-1737
  - `darul-arqam-school`: https://www.darularqamschools.org; 11815 Adel Rd, Houston, TX 77067 (North campus); (281) 583-1984
  - `good-tree-academy`: https://goodtreeacademy.org; 3600 K Ave, Plano, TX 75074; (972) 836-6322
  - `ilm-academy`: https://ilmacademy.org; 1209 Conrad Sauer Dr, Houston, TX 77043; (713) 464-4720
  - `the-iman-academy`: https://www.imanacademy.org; 6240 Highway 6 South, Houston, TX 77083 (Southwest campus); (281) 498-1345
  - `the-qalam-collegiate-academy`: website https://myqca.org; address (was empty) 1625 Ferris Rd, Garland, TX 75044; city Richardson → Garland
- Four listings hidden from visitors (status pending → rejected, migration 11) because no website or contact could be found and they could not be confirmed as real schools: `dallas-islamic-school`, `iqra-academy-of-irving`, `an-noor-academy-of-san-antonio`, `river-city-academy`. To show one again, set its status back to pending.
- `ties-the-islamic-education-school`: website (was empty) http://aicp.org/index.php/weekday-full-time-schools/33-usa-davie-fl, its page on the parent organization's site.

Jobs: 11 more openings in `public.job_posts`, read on each school's site the same day: Universal School (2), Legacy Learning Center (4), Noorwood Academy (5). Later the same evening: American Youth Academy (1) and Darussalam Seminary (1). To remove every job that we listed ourselves: `update public.job_posts set status = 'closed' where source_url is not null;`

## 2026-12-24 — Jobs listed from schools' own websites (`feat/jobs-sourced`)

### Added
- Jobs can carry `source_url` and `checked_on` (migration 10). The page says where we found the job, the date we checked it, and that the school did not send it.
- First 13 openings, read on each school's careers page on 2026-12-24: Granada (5), Brighter Horizons (4), Noor-Ul-Iman (4). Descriptions are our own words. They come down after 30 days unless checked again.

## 2026-12-24 — Jobs: schools post, teachers apply (`feat/jobs`)

### Added
- `/jobs`: open jobs with search, job type and state. Applications go straight to the school.
- `/post-a-job`: free form for any listed school, no account. An admin publishes each post from the new Jobs tab in `/admin`. Posts come down on the closing date, 60 days at most.
- Migration 09 (`job_posts`). Visitors can read only published, open jobs, and never the sender's name or email.

### Changed
- More menu: Jobs, Compare schools, School visit checklist. The footer links to Jobs and Post a job.

## 2026-12-24 — More menu and Resources page: only things that work (`fix/more-menu`)

### Changed
- More menu and phone menu: Compare schools, School visit checklist, Write a review. Removed: Jobs (coming soon), For schools (same as "Add or claim a school" in the header) and Community (opened Resources again). The `/jobs` and `/membership` addresses still work.
- Footer: the "For educators" link to the unopened Jobs page is removed.
- `/blog` (Resources): the parent guide plus three working tools. Removed the unpublished "coming soon" articles, a search box that did nothing and the email sign-up box (the footer has one).

## 2026-12-24 — School Life Snapshot, five pilot schools (`feat/school-life-snapshot`)

### Added
- School profiles: a "School Life Snapshot" section (daily prayer, Quran and hifz, Arabic, Ramadan, Eid, halal food, uniform). Each answer links to where the school publishes it; anything not found says "Not yet confirmed". No scores.
- Compare page: the same seven rows when a compared school has a Snapshot.
- Data and rules live in `assets/school-life.js`. Pilot: Al-Furqan, Bayaan, Brighter Horizons, Noor-Ul-Iman, Granada. No database changes.

## 2026-12-24 — "Paid memberships are coming soon" becomes "Everything here is free for schools"

### Changed
- `/membership`, the More menu (now "For schools") and Terms section 6 say that the site is free. The page address is unchanged.

## 2026-12-24 — Write a review without signing in first (`fix/review-before-sign-in`)

### Fixed
- `/write-review` opens for everyone. Signing in (or creating an account) is asked for only on Submit, and the review is kept in the visitor's browser meanwhile (3 days at most, removed once submitted). An expired session no longer loses the text.
- Opening the page without a school (homepage and footer links) now shows a school picker. It used to ask for sign-in and then land on the directory.
- The school box shows the school being reviewed. It always said "Al-Furqan Academy, Jacksonville".
- Phones: the page no longer scrolls sideways.

### Unchanged
- An account is still required to submit, and every review is still read before it is published. No database changes.

## 2026-12-09 — Homepage hero: School Finder story steps (`feat/hero-story-steps`)

### Changed (homepage hero panel only)
- One shared 10-second loop drives all panel motion. The map pin hops along the building tops and lands on the school house at about 4.0s with a small bounce. The house glows for about 2s, and the pin fades out from 9.0 to 9.6s. The pin path is computed from the layout so it never covers the row 01 label.
- The school house now carries a "SCHOOL" label above the door.
- A light runs down the dashed line, stopping at the center of rows 01–05 at 4.1, 5.2, 6.3, 7.4 and 8.5s (evenly spaced, then a hold on row 05 until the reset). A gold check pops in on each of rows 01–04 as the light reaches it. The active row is lightly highlighted and its label turns gold. Chips "6–8", "Quran" and "Hifz" turn gold in turn. The row 05 check pulses once. Everything resets at the end of the loop.
- Step labels: "01 · Find schools near you", "02 · Choose the grade level", "03 · Pick your programs", "04 · Hear from parents", "05 · Your school, found" (one line each). The panel's screen-reader label lists the same steps.
- Desktop: the hero's two columns are now 1fr / 1.22fr with a 40px gap (the headline stays on 3 lines at 1280–1440px). Tablet and mobile layouts are unchanged.
- Row labels are brighter when idle (90% cream instead of 70%): contrast is at least 6.6:1 on every row, 5.6:1 under a row highlight (WCAG AA needs 4.5:1). The gold active color (at least 4.7:1) is unchanged.
- Reduced motion: no motion or glow. The pin sits on the school, all checks and the selected chips are shown, the light is hidden, and labels keep their normal color.

### Unchanged
- Hero headline, intro text, search, popular links and colors.
## 2026-12-09 — Parent journey audit fixes (`fix/audit-parent-journey`)

### Fixed
- Homepage spacing: two sections on the same background no longer stack both paddings. The gap after "Browse schools by state" goes from 224px to 112px of padding (80px on tablet and phone), and the newsletter → partners gap from 184px to 112px. Boundaries where the background color changes keep their padding on each side.
- Homepage: the visit checklist card fills the container width on desktop and tablet instead of stopping at 760px. Phone layout unchanged.
- The homepage, directory and school profiles arrive with real content in the first response. Before, they were static shells filled in by JavaScript after a Supabase request, so crawlers, visitors without JavaScript and slow phones saw "—", "Loading schools…" and "Loading reviews…". A slow or failed request also showed a false "School not found" (an 8-second watchdog and network errors both used the not-found screen).
  - `/` and `/directory` are now rendered by `api/home-page.mjs` and `api/directory-page.mjs` from `templates/home.html` and `templates/directory.html`. Profiles (`api/school-page.mjs`, `templates/school.html`) now render the whole body: details, contact, reviews and similar schools.
  - The browser only adds interactivity (filters, photos, votes, Save, Compare) and uses the data embedded in the page, with no second request.
- "School not found" (404) appears only when no listing has that address. If the database is unreachable the profile says "temporarily unavailable" (503, not cached).
- Directory has three distinct states:
  - listings;
  - "No matching schools", with Clear all filters, See all in the state, and other states with listings;
  - "We couldn't load the school list" (503), with Try again and Browse by state.
- If counts can't load they are hidden, never shown as dashes. "Browse by state" falls back to a list baked at build time.
- The directory search, filters and Browse by state work without JavaScript. The search box now has `name="q"`.
- `?city=jacksonville` (any casing) selects Jacksonville and lists only Jacksonville schools.
- Unknown reviews (load failure) are no longer shown as "No published reviews yet". Zero approved reviews reads "No published reviews yet" everywhere (was "Be the first to review").
- Homepage school cards show accreditation only when it has a source.

### Changed
- One shared module, `assets/school-core.js`, provides:
  - counts, filtering, status wording and tuition text;
  - directory cards, profile sections and review markup.

  The server and the browser both use it, so counts and wording always match.
- Homepage below the hero, in order:
  1. Browse schools by state (map pins link to state pages, plus a state list)
  2. A few school profiles (eyebrow renamed from "Featured schools"; not paid placement)
  3. Islamic school visit checklist
  4. For school administrators (`#for-schools`): Add a school, Claim a listing, Suggest a correction; requests are reviewed manually

  Then the stats band, reviews, newsletter and organizations. The latter are now labeled "Listed for reference only; none is a partner of this site."
- Removed from the homepage: prayer times, the jobs waitlist section, the "Coming soon" articles, and the audience cards (which included the jobs card). The hero (wording, search, School Finder animation) is byte-for-byte unchanged.
- Navigation: "List Your School" became "Add or claim a school" (→ `/#for-schools`), desktop and mobile. The footer "For Schools" column now lists Add a school, Claim a listing and Suggest a correction.
- Profile:
  - A plain-language status note under the badge ("This listing has not been claimed by a school representative.").
  - A "Suggest a correction" button in the side card.
  - Website and phone shown as buttons and in the header line, or "Not provided".
  - Contact rows always show Address, Phone, Website and Email ("Not provided" when missing).
  - A new "About this listing" section with three separate blocks: Listing ownership, Where this information comes from (source and last checked, from migration 07's columns), and Accreditation.
- Tuition shows the school year when `tuition_school_year` is set ("Annual tuition, 2025-26 school year"), "Annual tuition (school year not provided)" when it isn't, and "Tuition not provided" when there is no tuition.
- `/school?id=x` redirects to `/schools/x`. `/school`, `/school.html` and `/templates/*` redirect to the right page.

### Wording
- Reviews, one true statement on the homepage, About, Terms, write-review, contact FAQ and the parent guide: "Anyone with an account can submit a review. Our team reads each one before it is published and removes content that breaks our review guidelines. We don't verify reviewers' identities, and no one can pay to publish, remove or change a review."
- Removed the guide's false claims that schools can pay for premium listings and better placement, and that "every review is verified independently". The contact FAQ "Do premium listings affect ratings?" was answered truthfully.
- The checklist is the "Islamic school visit checklist" everywhere, with 24 items. The "12 questions" and "10-point" counts are gone.
- "Download the checklist" now links to the checklist card. The card downloads a real PDF, `/islamic-school-visit-checklist.pdf` (2 pages, built from the guide by `scripts/build-checklist-pdf.mjs`), instead of printing the web page.
- The guide's "Up next" (all "Coming soon") was removed.
- Footer and About: "Islamic School Review is operated by RFALA LLC."

### Added (not run)
- `supabase-migration-08-tuition-school-year.sql` (+ checks, rollback): adds `schools.tuition_school_year`. **Not run.** The site works without it.

### Tests
- `tests/server-render.test.mjs` (21 tests) covers:
  - first-response content;
  - shared counts;
  - the three directory states;
  - no-JS search;
  - 404 vs 503;
  - review unknown vs zero;
  - profile blocks;
  - wording;
  - checklist count and PDF;
  - RFALA line;
  - nav.

### Not done (needs a decision)
- Measurement (searches with no results, profile opens from search, website/phone clicks): the site has no analytics. Website and phone links carry `data-track` attributes, ready for whichever tool is chosen.

## 2026-12-09 — Verified badge behind a flag, accreditation sources (`feat/verified-accreditation`)

- Verified badge, "Verified first" sort and similar-school ordering only while the `verifiedBadge` flag is on (off until the claim flow exists).
- Accreditation shown only with `accreditation_source`; otherwise "Not provided". No guessing from descriptions, no hard-coded values.
- /admin: accreditation source and checked date, listing source fields. Needs migration 07 before deploy.
- `scripts/stamp-assets.mjs` (content-hash `?v=`), `scripts/check-public-files.mjs`, `.vercelignore` (build script re-included), business-rule tests.

## 2026-12-09 — Automatic state and city pages (`fix/auto-state-city-pages`)

### Added
- `assets/us-states.js`: the one list of all 50 states + DC (code, full name, slug, and state-page title, meta description and breadcrumb). Used by the server templates, the build script, the directory, the school profile and the homepage.
- Build step: `vercel.json` `buildCommand` runs `scripts/generate-seo-pages.mjs` on every deploy. It reads every school from Supabase, lists the state and city pages that exist, and bakes a fallback copy of the directory's "Browse by state" list and state count. No hard-coded state or city lists.
- Directory: the "Browse by state" list and the state count load live from the data on every page load (like the state dropdown), so no rebuild is ever needed for a new state.
- `/states/massachusetts` and `/states/ma` redirect (301) to `/states/MA`.
- `tests/state-city-pages.test.mjs`.

### Fixed
- The school profile breadcrumb showed "MA" instead of "Massachusetts" (the profile page had a 6-state name list). Profile titles and social titles now use the full state name, matching the server-rendered title.
- Directory: the intro named only 6 states. The baked "Browse by state" list missed MA, NV, VA and WY. Search text only recognized 5 states ("Cambridge, MA" now selects Massachusetts).
- Homepage: state names for MA, NV and WY showed as codes.
- "Similar schools": when no other school is in the same state, the rail now shows the most recent listings, headed "Other schools on ISR", instead of "No similar schools listed yet."
- A state or city with no schools (e.g. `/states/OH`) now shows the site's normal 404 page.

### Unchanged
- State, city and school pages and `sitemap.xml` are still rendered live from Supabase. Existing pages (Florida, Texas and all others) render byte-for-byte the same, and the 60-word noindex rule is the same. No visual design changes.
