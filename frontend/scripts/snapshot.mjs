/**
 * Saves the public portfolio content into the build, so the first page render already shows real
 * content (name, hero, projects, skills, ...) instead of placeholders that change after loading.
 * The site still refreshes everything from the API after it loads; re-run this after big content
 * changes so first-time visitors see the latest version.
 *
 *   npm run snapshot                                  # from the live site
 *   npm run snapshot -- http://localhost:5000/api     # from a local backend
 *
 * Writes src/data/snapshot.json and the <title>/description/Open Graph tags in index.html.
 */
import fs from 'node:fs';
import path from 'node:path';

// Public address of the site (canonical link and og:url). Override with SITE_URL=https://... .
const SITE_URL = (process.env.SITE_URL || 'https://portfolio-seven-rouge-vu8wm48kad.vercel.app').replace(/\/$/, '');
const API = (process.argv[2] || `${SITE_URL}/api`).replace(/\/$/, '');
const ROOT = path.resolve(import.meta.dirname, '..');

const get = async (route, fallback) => {
  try {
    const res = await fetch(`${API}${route}`, { signal: AbortSignal.timeout(30_000) });
    const body = await res.json();
    if (!res.ok || !body.success) throw new Error(body.message || `HTTP ${res.status}`);
    return body.data ?? fallback;
  } catch (err) {
    console.warn(`  ! ${route}: ${err.message} (kept empty)`);
    return fallback;
  }
};

console.log(`Snapshot from ${API}`);
const snapshot = {
  settings: await get('/settings/public', {}),
  socialLinks: await get('/settings/social-links', []),
  projects: await get('/projects?limit=100', []),
  skills: await get('/skills', []),
  experience: await get('/experience', []),
  services: await get('/services', []),
  education: await get('/resume/education', []),
  certifications: await get('/resume/certifications', []),
  achievements: await get('/resume/achievements', []),
};

if (!snapshot.settings.site_name) {
  console.error('No settings returned; snapshot not written (is the API reachable and seeded?).');
  process.exit(1);
}

const dataDir = path.join(ROOT, 'src', 'data');
fs.mkdirSync(dataDir, { recursive: true });
fs.writeFileSync(path.join(dataDir, 'snapshot.json'), `${JSON.stringify(snapshot, null, 2)}\n`);

// index.html: what the tab, search engines and link previews show before any JavaScript runs.
const escape = (s = '') => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const { site_name: name, meta_title: title = name, meta_description: description = '' } = snapshot.settings;
const head = [
  `<title>${escape(title)}</title>`,
  `<meta name="description" content="${escape(description)}" />`,
  `<meta name="author" content="${escape(name)}" />`,
  `<link rel="canonical" href="${SITE_URL}/" />`,
  `<meta property="og:type" content="website" />`,
  `<meta property="og:url" content="${SITE_URL}/" />`,
  `<meta property="og:title" content="${escape(title)}" />`,
  `<meta property="og:description" content="${escape(description)}" />`,
  `<meta name="twitter:card" content="summary" />`,
].join('\n    ');

const htmlPath = path.join(ROOT, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const marked = /<!-- snapshot:start -->[\s\S]*?<!-- snapshot:end -->/;
const block = `<!-- snapshot:start -->\n    ${head}\n    <!-- snapshot:end -->`;
const next = marked.test(html) ? html.replace(marked, block) : html.replace(/<title>[\s\S]*?<\/title>/, block);
fs.writeFileSync(htmlPath, next);

const counts = Object.entries(snapshot)
  .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.length : Object.keys(v).length}`)
  .join(', ');
console.log(`Wrote src/data/snapshot.json (${counts}) and index.html head.`);
