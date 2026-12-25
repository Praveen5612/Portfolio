# Project Status

Single source of truth for what has been done, what is known to be limited, and what comes next.
Update it with every change: add an entry at the top of **Change log**, move finished roadmap items
there, and add new items to the roadmap.

_Last updated: 2026-12-25_

---

## Current state

| Area | State |
|---|---|
| Live site | https://portfolio-seven-rouge-vu8wm48kad.vercel.app (deploys on every push to `main`) |
| Frontend | React 19, React Router 8, Vite 8, Tailwind CSS 4, Motion. Admin pages lazy-loaded. Main bundle 569 KB (186 KB gzip). |
| Design | Three colors: ink `#0B0B0C`, white `#FFFFFF`, lime `#C6F432`, defined once as `ink-*` / `brand-*` in `frontend/src/styles/index.css`. |
| Pages | **Home**: hero → experience (short) → featured projects → skills → CTA. **About**: intro + resume PDF → stats → experience timeline → education, achievements, certifications → services. **Projects**: text-only cards → **project detail page** (`/projects/:slug`) with overview, features, stack and live/GitHub links. **Contact**. `/resume` redirects to About. No section is repeated across pages. |
| Backend | Node.js 24, Express 5 (ES modules), Joi validation, JWT auth, Winston logging. |
| Database | PostgreSQL (Aiven), 20 tables, 5 foreign keys, 17 indexes, `updated_at` triggers. TLS with CA verification. |
| Uploads | Cloudinary (`portfolio/` folder). Local `backend/uploads/` only when `CLOUDINARY_*` is not set. Resume PDFs served through signed links. |
| Hosting | One Vercel project: static frontend + Express API as a serverless function (`vercel.json`, `api/index.js`). |
| Content | Loaded from the 2026 resume with `npm run db:seed`; built-in snapshot (`npm run snapshot`) for instant first paint. |

### Health checks

| URL | Expected |
|---|---|
| `/api/test-db` | "Database connected" (or an error code with a hint) |
| `/api/test-storage` | "Cloudinary connected" (or which `CLOUDINARY_*` value is wrong) |

### Database commands (run in `backend/`)

| Command | What it does |
|---|---|
| `npm run db:check` | Read-only: connection, TLS, tables, columns, indexes, foreign keys, triggers, admins. Prints a hint on failure. |
| `npm run db:migrate` | Creates or upgrades everything; safe to run repeatedly. Creates the first admin and prints a temporary password once. |
| `npm run db:seed` | Replaces portfolio content (projects, skills, experience, services, education, certifications, achievements, social links) and upserts public settings. One transaction. |

Run `db:migrate` against production **before** pushing code that depends on new columns.

---

## Next steps (content, no code needed)

1. **Project details**: fill in `long_description` for richer detail pages (Overview falls back to the short description). Project images are stored but not shown on the public site.
2. **Resume PDF**: Admin → Resume → Upload. The Download / View PDF buttons on About appear once one is uploaded.
3. **Cloudinary on Vercel**: make sure `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` are set, then check `/api/test-storage`.
4. **Refresh the snapshot** after content changes: `cd frontend && npm run snapshot`, commit, push.
5. **Drop the retired tables**: run `cd backend && npm run db:migrate` once against Aiven. It drops `blogs`, `leads` and `lead_notes` (all empty); a table that still holds rows is kept with a warning.

---

## Change log

Newest first.

### 2026-12-25: Admin → About page
- New admin screen **About Page** (sidebar, after Experience) with tabs for everything on About that was only editable through the seed script: **Education**, **Certifications**, **Achievements**, **Services** and the **Stats** row.
- Add / edit / delete in a form for each list, services can be hidden without deleting, stats can be reordered. An empty section stays hidden on the public page.
- New admin API: `POST /api/resume/{education|certifications|achievements}`, `PUT|DELETE …/:id` (login required, validated; certificate links must be http(s)). Services `PUT/DELETE` now answer 404 for a missing id and 400 for a bad id; service icons are limited to the ones the site can draw.

### 2026-12-25: Removed unused features and files
- **Blog removed** everywhere: admin page, public pages (they were never routed), API module, `blogs` table, `blogs/` upload folder.
- **Leads removed** everywhere: admin page, nav link, dashboard "Total Leads" card and "Recent Leads" panel, API module, `leads` and `lead_notes` tables. Nothing created leads since the popup was removed; the Contact form → Messages is the one inbox.
- `db:migrate` drops retired tables only while they are empty (otherwise it warns and keeps them). Schema: 20 tables, 5 foreign keys, 17 indexes.
- Removed duplicate and dead API routes: `/api/admin/*` (same as `/api/auth/profile|password|login-logs`), `/api/upload/misc`, `PUT /api/projects/:id/publish` (the admin uses `PATCH /:id/status`), `/api/dashboard/recent-leads`; unused role middleware and model/service helpers.
- Frontend: removed ~25 unused API client functions (some called routes that never existed), an unused axios client copy, unused CSS utilities (`btn-ghost`, `card-hover`, `no-scrollbar`), the old `frontend/vercel.json`, and `.gitkeep` placeholders (upload folders are created on demand).
- **Fixed**: Admin → Visitors → clicking a visitor now opens its details (it called a function that didn't exist).
- **Fixed**: Admin → Settings → About now edits the text the About page actually shows (`about_long`).
- Admin → Settings: removed fields the site never used (Tagline, Resume URL, Meta Keywords, OG Image URL) and the Analytics tab (Google Analytics ID was never loaded).

### 2026-12-25: Project detail pages, Resume merged into About
- Projects: cards are text only (role, title, summary, top tech, duration), no images and no external links; hover changes colors only (3D tilt removed everywhere, `TiltCard` deleted). The whole card opens `/projects/:slug`.
- New project detail page: overview, key features, role/duration/platform, tech stack, live site and source code links, previous/next project. Unknown or unpublished projects show "Project not found".
- Security: the public `GET /api/projects/:id` no longer returns unpublished drafts (by id or slug).
- Resume page removed; About now holds the resume PDF (download / view), education, achievements and certifications. `/resume` redirects to `/about`; "Resume" left the navbar.
- Page changes scroll to the top (needed for opening a project from the list).
- Main bundle 583 KB → 571 KB.

### 2026-12-25: Lighter and cleaner
- Removed libraries: `@tsparticles/*` (hero particles), `locomotive-scroll` (CSS smooth scroll is enough), `react-type-animation` (subtitle now static and never cut off). Main bundle 730 KB → 583 KB (gzip 233 → 189 KB).
- Hero background: soft glow + faint CSS grid, no animation libraries.
- Lead popup removed (it was a third contact form); Admin → Settings "Leads" tab removed with it. Leads already collected stay in Admin → Leads.
- CTA banner: dark card, copy matching the profile, LinkedIn taken from social links (no hard-coded URL).
- Resume header and footer tagline come from settings (were hard-coded / generic).
- Contact page: LinkedIn and GitHub buttons.
- Services: every icon name in the data now has an icon (4 of 6 showed the same fallback).
- Home sections spaced tighter: page height 3,650 px → 3,500 px.
- Deleted unused `LeadPopup`, `AnimatedBackground`, `AnimatedButton`.

### 2026-12-25: Slimmer pages, no duplicate sections
- Home: hero (with hackathon badge) → experience (short) → featured projects → skills → CTA. Page height 5,300 px → 3,650 px.
- About: intro → stats → full experience timeline → What I Do (services).
- Resume: unchanged; the only place for education, certifications and achievements.
- Removed duplicates: Education & Certifications (was on 3 pages), Hackathon & Awards (2 pages, one card), CTA banner (2 pages), tech marquee (listed tech that isn't in the skills).
- Stats show exact values (Home used to append "+" to every number).
- Deleted unused components: `EducationSection`, `AwardsSection`, `Marquee`.

### 2026-12-25: Brand colors
- Whole frontend uses three colors: ink `#0B0B0C`, white `#FFFFFF`, lime `#C6F432` (red/amber kept only for errors and warnings).
- Defined once in `frontend/src/styles/index.css` (`@theme`): `ink-50…950` for surfaces and text, `brand-50…950` for accents. All slate/blue/emerald/purple/... classes and hard-coded colors (charts, toasts, favicon, theme-color) moved to them.
- Solid lime backgrounds use dark `ink-950` text for contrast.
- `index.html` gets the canonical link and `og:url` of the live site (`npm run snapshot`, `SITE_URL` to override).
- `vite.config.js`: proxy target can be overridden with `BACKEND_URL`.

### 2026-12-25: Cloudinary uploads
- Uploads stream straight to Cloudinary (`backend/src/config/cloudinary.js`) when `CLOUDINARY_URL` or `CLOUDINARY_CLOUD_NAME` / `_API_KEY` / `_API_SECRET` are set; otherwise they're saved to the local folder as before.
- Files go to `<CLOUDINARY_FOLDER>/<projects|blogs|resumes|profile|misc>/<random id>`; images as image assets, PDFs as raw files.
- The database stores the full `https://res.cloudinary.com/...` URL. Replacing an avatar/thumbnail/gallery or deleting a project/blog/resume deletes the old file; only this account's files under the site folder can be deleted.
- Resume PDFs open through `GET /api/resume/file/:id` (add `?download=1` to download), which redirects to a 10-minute signed Cloudinary link: new Cloudinary accounts block public PDF URLs ("deny or ACL failure").
- Cloudinary rejecting a file (e.g. a fake image) returns 400 to the admin instead of 502.
- Fix: the fresh token issued after a password change could be rejected when the database clock ran slightly ahead of the server's.
- `GET /api/test-storage`: reports Cloudinary connected, or which value is wrong, without echoing credentials.
- Frontend: one `fileUrl()` helper (`frontend/src/utils/fileUrl.js`) for every image and file link. Also fixes admin pages that requested local files at `/api/uploads/...` (404).
- Verified: end-to-end PostgreSQL test in local, Cloudinary (faked uploader) and Vercel modes; real account round trip (image upload, public URL, delete; PDF upload, signed view and download, delete).

### 2026-12-23: Instant real content (no placeholder flash)
- Pages render real content on the first paint instead of "Portfolio" / "Your Name" placeholders that changed after loading.
- `frontend/src/data/snapshot.json` (built in) holds the public content; `npm run snapshot` in `frontend/` refreshes it from the live API and writes the real `<title>`, description and Open Graph tags into `index.html`.
- `usePublicData` hook: shows the last copy this browser saw (or the snapshot), refreshes from the API in the background, saves the result.
- Failed background reads on public pages no longer show "Network Error" toasts to visitors.
- Added a favicon.

### 2026-12-23: Security and bug audit
Security:
- Uploads saved with an extension derived from the verified MIME type (an `.html` file can no longer be stored and served).
- Admin-written HTML sanitized with DOMPurify (hero title, about text, blog posts).
- `javascript:` links rejected (social links, project links: http/https/mailto only).
- Password change revokes older sessions (`admins.password_changed_at`) and returns a fresh token.
- Login: constant-time response for unknown emails, JWT algorithm pinned to HS256, new passwords ≥ 8 characters.
- Login rate limit counts failed attempts only (10/hour).
- Length limits on all public inputs; tracking `event_data` capped at 2 KB; integer-only time values.
- Security headers on all responses (`vercel.json`); root lockfile vulnerability fixed.

Bugs:
- Project form: unchecking "Published" was overridden by a hidden status field; projects stayed public.
- Admin project list: Status badge showed the lifecycle value; Featured badge never showed "Yes".
- Resume download failed when the visitor had no session id; tracking is now best-effort.

### 2026-12-23: Content
- `backend/scripts/seed_portfolio.js` rebuilt from the 2026 resume; outdated MySQL-era scripts removed.

### 2026-12-23: Vercel deployment fixes
- Build: `vite` and plugins are regular dependencies (Vercel skips devDependencies with `NODE_ENV=production`).
- Startup errors are shown as JSON with the variable name instead of `FUNCTION_INVOCATION_FAILED`.
- `DB_SSL_CA` accepts the certificate text however it was pasted (spaces, `\n`, quotes).
- One database connection per serverless instance with a 5 s idle timeout (Aiven free tier has ~20 connections).
- The database closes idle sessions itself (`idle_session_timeout`: 20 s on Vercel, 5 min locally), because frozen serverless instances can't run their own idle timers and kept connections open until the database ran out of slots.
- `/api/test-db` reports an error code and plain-language hint, never secrets.

### 2026-12-23: MySQL → PostgreSQL
- `pg` driver behind a small adapter in `config/db.js` (`?` placeholders, `insertId`, booleans as 0/1), so models kept one calling style.
- Schema converted (identity columns, CHECK lists, JSONB, TIMESTAMPTZ, triggers for `updated_at`).
- Kept MySQL behaviour where the app relied on it: case-insensitive admin email, id-or-slug lookups, dates not shifted by time zones, clean 4xx errors for bad input.

### 2026-12-23: Database review
- Lead and message statuses aligned with the admin UI (`new/contacted/replied/closed`, `new/read/replied/archived`).
- Added foreign keys (CASCADE for notes/replies, SET NULL for logs/clicks/downloads), indexes, UTC time zone.
- Added `db:check` and an idempotent `db:migrate`.

### 2026-12-23: Dependency upgrade
- Backend: Express 5, helmet 9, express-rate-limit 8, multer 2, nodemailer 11, bcryptjs 3, joi 18. Removed uuid, nodemon, dotenv, morgan (replaced by Node built-ins).
- Frontend: React 19, React Router 8 (`react-router`), Vite 8, Tailwind 4, Motion; removed react-helmet-async, react-countup, react-fast-marquee.

### 2026-12-23: Restructure and cleanup
- Environment-first configuration: `backend/.env.example` documents every variable; `config/env.js` validates them at startup.
- Backend reorganized into `config/`, `core/`, `database/`, `middleware/`, `modules/`, `utils/`; legacy files removed.
- Express 5 native async errors (no `asyncHandler`), consistent `{ success, message, data, meta }` responses, `ApiError`.

### Verification (latest: 2026-12-25)
- End-to-end test against a real PostgreSQL (local, Cloudinary and Vercel modes): migrate twice, every admin action, cascades, uploads, each security fix.
- Headless browser test: all public pages, contact form, admin login and the 11 admin pages.
- Full-page screenshots of Home, About, Projects, a project detail page and Contact reviewed after each design change; cards checked to move 0 px on hover.
- `npm audit`: 0 vulnerabilities (root, backend, frontend).
- Secret scan before every commit: no credentials in the repository.

---

## Known limitations

| Limitation | Impact |
|---|---|
| No resume PDF uploaded yet | About shows no Download / View buttons until one is uploaded (see Next steps). |
| Project images not shown publicly | Admin can still upload them; they're stored but the public site is text-only by design. |
| Rate limits are per serverless instance | Login and form limits are weaker in production than locally. |
| JWT stored in `localStorage` | An XSS bug would expose the admin token; mitigated by sanitization and validation. |
| Automated tests live outside the repo | Regressions are only caught by re-running the tests manually. |
| Main JS bundle 571 KB | React, router, the animation library and icon sets load together; public pages could be split further. |
| Overlapping columns | `resumes.status` vs `is_active`, `contact_messages.is_read` vs `status`. |
| Snapshot can go stale | First-time visitors see the content from the last `npm run snapshot` for a moment, until the API answers. |

---

## Roadmap

Ordered by priority. Move items to the change log when done.

### Priority 1: security and production readiness
1. **Rotate credentials** that were shared during setup: Aiven database password, Gmail app password, Cloudinary API secret, admin password; update Vercel and `backend/.env`.
2. **Tests in the repository + CI**: add the end-to-end PostgreSQL test and API tests under `backend/tests/`, run them with GitHub Actions on every push and pull request.
3. **Branch protection on `main`** with required CI checks, so broken builds don't deploy.

### Priority 2: hardening
4. **Shared rate limiting** (Upstash Redis store or Vercel Firewall rules) so limits hold across instances.
5. **httpOnly cookie sessions** instead of `localStorage` tokens (with CSRF protection).
6. **Content-Security-Policy** for the frontend.
7. **Error monitoring** (e.g. Sentry) for the API and frontend.
8. **Database backups** check and restore test (Aiven backup policy for the plan in use).

### Priority 3: product and quality
9. **SEO**: sitemap.xml, robots.txt, an Open Graph share image (site and per project).
10. **Simplify overlapping columns** (single publish/status field per table) with a migration.
11. **Performance**: split the public bundle further (icons, motion on demand), serve Cloudinary images resized (`f_auto,q_auto,w_…`), regenerate the snapshot at build time.
12. **Analytics retention**: delete raw visitor events after N days; cookie/consent notice if required.
13. **Linting and formatting**: ESLint + Prettier for backend and frontend, enforced in CI.
14. **TypeScript** migration, module by module, starting with the backend.

Done: ~~Cloud storage for uploads~~ (Cloudinary, 2026-12-25) · ~~Remove particles / locomotive-scroll~~ (2026-12-25) · ~~Merge Leads and Messages / enable or remove the blog~~ (both removed, 2026-12-25) · ~~Admin pages for education, certifications, achievements, services, stats~~ (2026-12-25).

---

## How to verify a change

```bash
cd backend && npm run db:check            # database reachable and up to date
cd frontend && npm run build              # frontend builds
curl https://<site>/api/test-db           # production database connection
curl https://<site>/api/test-storage      # production file storage
```

After deploying, load the home page, log in to `/admin`, and open the dashboard.
