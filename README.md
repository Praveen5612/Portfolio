# Portfolio CMS + Admin Panel + Analytics System

A full-stack Portfolio with CMS, CRM, Visitor Analytics, Lead Management, and Email System.

> Project status, change history and roadmap: [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + React Router 8 + Vite 8 + Tailwind CSS 4 |
| Backend | Node.js 24 + Express 5 (ES Modules) |
| Database | PostgreSQL (Aiven cloud or self-hosted) |
| Email | Nodemailer + Gmail SMTP |
| Auth | JWT (jsonwebtoken) |
| Theme | ink `#0B0B0C` · white `#FFFFFF` · lime `#C6F432`, as `ink-*` / `brand-*` in `frontend/src/styles/index.css` |
| File Upload | Multer → Cloudinary (local `uploads/` folder when Cloudinary isn't configured) |
| Analytics | Custom + geoip-lite |
| Animations | Motion, tsParticles, Locomotive Scroll |
| Charts | Chart.js + react-chartjs-2 |

---

## Project Structure

```
portfolio-system/
├── backend/
│   ├── src/
│   │   ├── app.js           # Express app (also used by api/index.js on Vercel)
│   │   ├── server.js        # Local entry point
│   │   ├── config/          # env validation, PostgreSQL pool, mail transport
│   │   ├── core/            # ApiError, response envelope, logger, constants
│   │   ├── middleware/      # auth, validation, rate limits, uploads, errors
│   │   ├── utils/           # jwt, hashing, email, pagination, slugs, JSON helpers
│   │   ├── database/        # schema.js + migrate.js
│   │   ├── routes/          # Mounts every module router
│   │   └── modules/<name>/  # routes → controller → service → model (+ validate)
│   ├── scripts/             # One-off content seed/update scripts
│   ├── uploads/             # File storage (gitignored)
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── animations/  # Motion-based effects (tilt, reveal, count-up, marquee, particles)
    │   │   ├── public/      # PublicLayout, LeadPopup, sections
    │   │   └── admin/       # AdminLayout
    │   ├── context/         # AuthContext, SettingsContext
    │   ├── pages/
    │   │   ├── public/      # Home, About, Projects, ProjectDetail, Contact, Blog
    │   │   └── admin/       # Dashboard, Projects, Skills, Experience,
    │   │                    # Leads, Messages, Visitors, Blog, Resume,
    │   │                    # Settings, Profile
    │   ├── services/        # axios client + one API module per backend module
    │   ├── styles/          # Tailwind v4 CSS (theme + component classes)
    │   └── utils/           # analytics, pagination
    ├── .env.example
    └── package.json
```

---

## Quick Start

### 1. Clone & Setup

```bash
git clone https://github.com/Praveen5612/Portfolio.git
cd Portfolio
```

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your PostgreSQL credentials and Gmail App Password
# Put the database CA certificate at backend/certs/ca.pem and set DB_SSL_CA=./certs/ca.pem
npm install                       # Node 24+ required
npm run db:check                  # Read-only: tests the connection, lists what is missing
npm run db:migrate                # Creates tables/columns + first admin (prints a temporary password)
npm run db:seed                   # Optional: loads the portfolio content (replaces content tables)
npm run dev                       # Starts on port 5000 with auto-reload
```

### 3. Frontend Setup

```bash
cd frontend
cp .env.example .env
# Default VITE_API_URL=/api works with the Vite dev proxy
npm install
npm run dev                       # Starts on port 5173
npm run snapshot                  # Optional: refresh the built-in content snapshot from the live API
```

### 4. Access

| URL | Description |
|-----|-------------|
| http://localhost:5173 | Portfolio (public) |
| http://localhost:5173/admin | Admin login |
| http://localhost:5000/api | Backend health check |
| http://localhost:5000/api/test-db | Database connectivity check |

**First admin:** `npm run db:migrate` creates an admin with `ADMIN_EMAIL` / `ADMIN_NAME` and prints a
temporary password once. Log in and change it immediately.

---

## Environment Variables

### Backend `.env`

See [`backend/.env.example`](backend/.env.example) for every variable with notes.

### How to get Gmail App Password
1. Go to Google Account → Security
2. Enable 2-Factor Authentication
3. Search "App Passwords"
4. Generate a new app password for "Mail"
5. Copy the 16-character password

### Frontend `.env`

See [`frontend/.env.example`](frontend/.env.example).

---

## Features

### Public Portfolio
- **Home**: Hero section, featured projects, skills
- **About**: Bio, work experience timeline, skills
- **Projects**: Filterable project grid with tech stack
- **Contact**: Form with email notification + auto-reply
- **Project pages**: Each project has its own page (`/projects/:slug`) with features, stack and links
- **Resume**: Download / view the PDF on the About page (`/resume` redirects there)
- **Blog**: Posts with tags, search

### Admin Panel (`/admin`)
- **Dashboard**: Real-time analytics, charts, recent activity
- **Projects**: Full CRUD, image upload, publish/draft
- **Skills**: Manage with proficiency bars
- **Experience**: Timeline management
- **Leads**: Lead pipeline (New → Contacted → Replied → Closed)
- **Messages**: View + reply via Gmail SMTP
- **Visitors**: IP, location, device, browser tracking
- **Blog**: Create/edit posts with HTML content
- **Resume**: Upload + manage PDF versions
- **Settings**: Site config, SEO, social links
- **Profile**: Name, email, avatar, password

### Analytics Tracked
- IP Address, Country, State, City (via geoip-lite)
- Browser, OS, Device type
- Pages visited, time on page
- Traffic source (Google, LinkedIn, Direct, etc.)
- Resume downloads
- Project clicks (view, live demo, GitHub)
- UTM parameters

### Lead Capture
- Popup after configurable delay (default 25s)
- Fields: Name, Email, Phone, Company, Message, Reason
- Status pipeline management
- Admin notes per lead

### Email System
- Contact notification to admin
- Auto-reply to visitor (configurable)
- Admin reply from panel → sent via Gmail SMTP
- Email logs stored in DB

---

## Deployment on Vercel

One Vercel project serves both parts (see `vercel.json`): the frontend is built to `frontend/dist`,
and `/api/*` runs the Express app through `api/index.js`. Pushing to `main` deploys.

1. In Vercel → Project → Settings → Environment Variables, add every variable from `backend/.env.example`:
   - `NODE_ENV=production`
   - `FRONTEND_URL`, `PORTFOLIO_URL`, `RESUME_URL` → your live site URL
   - `DB_SSL_CA` → the certificate **text** (from `-----BEGIN CERTIFICATE-----` to `-----END CERTIFICATE-----`), not a file path
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (Cloudinary Console → Settings → API Keys): required for uploads, because Vercel can't store files
2. Run `npm run db:migrate` locally against the production database before deploying code that needs new columns.
3. Check `https://<your-site>/api/test-db`: it reports "Database connected", or an error code with a hint.
4. Check `https://<your-site>/api/test-storage`: it reports "Cloudinary connected", or a hint about which value is wrong.

Uploaded files (project images, avatar, resume PDF) go to Cloudinary under `portfolio/<projects|blogs|resumes|profile|misc>/`; the database stores the full URL, and replacing or deleting an item removes its old file. Resume PDFs open through `/api/resume/file/:id`, which redirects to a short-lived signed link (new Cloudinary accounts block public PDF links).

---

## Database Schema

PostgreSQL, 23 tables (defined in `backend/src/database/schema.js`):

| Area | Tables |
|---|---|
| Admin | `admins`, `login_logs` |
| Content | `projects`, `skills`, `work_experience`, `services`, `blogs`, `education`, `certifications`, `achievements`, `settings`, `social_links` |
| Resume | `resumes`, `resume_downloads` |
| Leads & contact | `leads`, `lead_notes`, `contact_messages`, `message_replies` |
| Analytics | `visitors`, `visitor_sessions`, `page_views`, `visitor_events`, `project_clicks` |

Foreign keys: notes/replies are deleted with their lead/message; logs, clicks and downloads keep their
history (reference set to NULL) when an admin, project or resume is deleted.

---

## Security Notes

1. `JWT_SECRET`: at least 32 random characters (`node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`)
2. Change the temporary admin password after the first login; changing it signs out other sessions
3. Never commit `.env` or `backend/certs/` (both are git-ignored)
4. Keep `DB_SSL=true` and set `DB_SSL_CA` so the database certificate is verified
5. Admin-written HTML (hero title, about text, blog posts) is sanitized before display
6. Uploads accept JPEG/PNG/GIF/WebP/PDF only; names are random and never come from the client (Cloudinary, or local disk with an extension derived from the checked type)

---

## Customization

1. **Edit hero content**: Admin → Settings → Home
2. **Add your bio**: Admin → Settings → About
3. **Add projects**: Admin → Projects → Add Project
4. **Add skills**: Admin → Skills → Add Skill
5. **Upload resume**: Admin → Resume → Upload
6. **Configure email**: Set `GMAIL_USER` and `GMAIL_APP_PASSWORD` in `.env`
7. **Set contact info**: Admin → Settings → Contact
8. **Add social links**: Admin → Settings → Social Links
