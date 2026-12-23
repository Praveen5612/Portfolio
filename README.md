# Portfolio CMS + Admin Panel + Analytics System

A full-stack Portfolio with CMS, CRM, Visitor Analytics, Lead Management, and Email System.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + React Router 8 + Vite 8 + Tailwind CSS 4 |
| Backend | Node.js 24 + Express 5 (ES Modules) |
| Database | PostgreSQL (Aiven cloud or self-hosted) |
| Email | Nodemailer + Gmail SMTP |
| Auth | JWT (jsonwebtoken) |
| File Upload | Multer (local storage) |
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
    │   │   ├── public/      # Home, About, Projects, Contact, Resume, Blog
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
git clone <your-repo>
cd portfolio-system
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
npm run dev                       # Starts on port 5000 with auto-reload
```

### 3. Frontend Setup

```bash
cd frontend
cp .env.example .env
# Default VITE_API_URL=/api works with the Vite dev proxy
npm install
npm run dev                       # Starts on port 5173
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
- **Resume**: View and download PDF resume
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

### Backend
```bash
cd backend
vercel --prod
# Set all .env variables in Vercel dashboard
```

### Frontend
```bash
cd frontend
# Update .env: VITE_API_URL=https://your-backend.vercel.app
vercel --prod
```

---

## Database Schema

Tables: `admins`, `login_logs`, `projects`, `project_images`, `skills`, `experience`, `resumes`, `blogs`, `settings`, `social_links`, `visitors`, `visitor_sessions`, `page_views`, `visitor_events`, `resume_downloads`, `project_clicks`, `leads`, `lead_notes`, `contact_messages`, `message_replies`, `email_logs`

---

## API Routes

### Public
```
GET  /api/projects          - All published projects
GET  /api/projects/:id      - Single project
GET  /api/skills            - All skills
GET  /api/experience        - Work experience
GET  /api/resume/active     - Active resume
GET  /api/blogs             - Blog posts
GET  /api/blogs/:slug       - Single blog post
GET  /api/settings/public   - Public settings
GET  /api/settings/social-links - Social links
POST /api/contact           - Submit contact form
POST /api/leads             - Submit lead form
POST /api/analytics/track   - Track visitor
POST /api/analytics/pageview - Track page view
POST /api/analytics/event   - Track event
```

### Admin (requires JWT)
```
POST /api/auth/login        - Admin login
GET  /api/auth/me           - Current admin
PUT  /api/auth/profile      - Update profile
PUT  /api/auth/password     - Change password

GET  /api/dashboard/stats          - Analytics overview
GET  /api/dashboard/visitors-chart - 30-day chart
GET  /api/dashboard/countries      - Top countries
GET  /api/dashboard/devices        - Device breakdown
GET  /api/dashboard/top-pages      - Most visited pages
GET  /api/dashboard/traffic-sources - Traffic sources

GET/POST/PUT/DELETE /api/projects/admin/all
GET/POST/PUT/DELETE /api/skills/admin/all
GET/POST/PUT/DELETE /api/experience/admin/all
GET/POST/PUT/DELETE /api/blogs/admin/all
GET/DELETE          /api/contact
POST                /api/contact/:id/reply
GET/PATCH/DELETE    /api/leads
GET                 /api/visitors
GET                 /api/settings
PUT                 /api/settings
```

---

## Security Notes

1. Change `JWT_SECRET` to a random 64+ character string
2. Change default admin password immediately
3. Use environment variables — never commit `.env`
4. Enable SSL for the PostgreSQL connection (`DB_SSL=true`) and paste the CA certificate text into `DB_SSL_CA`
5. The uploads folder is served statically — consider using S3 for production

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
