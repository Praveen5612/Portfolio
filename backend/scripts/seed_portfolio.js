/**
 * Portfolio content: profile settings, social links, skills, experience, projects, services,
 * education, certifications and achievements. Source: resume (2026) plus earlier project write-ups.
 *
 *   npm run db:seed
 *
 * Content tables are replaced; settings are upserted, so admin-only settings are kept.
 * Runs in one transaction: either everything is updated or nothing changes.
 * Images are left empty; upload them from the admin panel.
 */
import pool from '../src/config/db.js';

const settings = {
  site_name: 'G Praveen Kumar Reddy',
  meta_title: 'G Praveen Kumar Reddy | Software Developer | Node.js, React.js, Express.js',
  meta_description:
    'Software Developer with hands-on experience in full-stack and backend development using JavaScript, Node.js, Express.js, React.js, MySQL and PostgreSQL. REST APIs, authentication, database optimization and production deployments.',
  meta_keywords:
    'Software Developer, Full Stack Developer, Node.js Developer, React.js Developer, Express.js, REST APIs, MySQL, PostgreSQL, JWT, Docker, Nginx, Bengaluru',

  hero_title: 'Software <span class="gradient-text">Developer</span>',
  hero_subtitle: 'Full Stack & Backend Development | Node.js · Express.js · React.js',
  hero_description:
    'I design REST APIs, build React.js dashboards and ship production applications with secure authentication, optimized databases and reliable deployments.',

  about_text:
    'Software Developer with hands-on experience in full-stack and backend development using JavaScript, Node.js, Express.js, React.js, and MySQL. Experienced in designing REST APIs, implementing authentication and authorization, optimizing database queries, integrating third-party services, and deploying production applications. Strong focus on building maintainable architectures, reusable components, and reliable software solutions.',
  about_long:
    'I am a Software Developer at Blackcube Solutions LLC, where I build and maintain scalable REST APIs with Node.js and Express.js and integrate React.js dashboards for real-time monitoring and analytics.\n' +
    'I design modular backend services using MVC architecture, request validation, JWT authentication and optimized MySQL queries, and I work across application, database and deployment layers to deliver production-ready full-stack applications.\n' +
    'I hold a B.Tech. in Computer Science (AI/ML) from Alliance University, and I have deployed platforms on VPS environments with Docker, Nginx, PM2 and SSL.',

  contact_email: 'praveenreddyg5612@gmail.com',
  contact_phone: '6303141676',
  contact_location: 'Bengaluru, India',

  stats: JSON.stringify([
    { label: 'Projects Built', value: '5+' },
    { label: 'Live Production Apps', value: '4+' },
    { label: 'Technologies', value: '25+' },
    { label: 'Certifications', value: '3' },
    { label: 'Hackathon Wins', value: '1' },
    { label: 'Years Experience', value: '1+' },
  ]),
};

const socialLinks = [
  { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/praveen-reddy-gollapalli-6372a8299/', icon: 'linkedin' },
  { platform: 'GitHub', url: 'https://github.com/Praveen5612', icon: 'github' },
  { platform: 'Email', url: 'mailto:praveenreddyg5612@gmail.com', icon: 'mail' },
];

// [category, [name, proficiency]...] in display order
const skills = [
  ['Frontend', [['HTML5', 90], ['CSS3', 85], ['JavaScript (ES6+)', 90], ['React.js', 88], ['React Router', 85], ['Responsive UI', 85]]],
  ['Backend', [['Node.js', 90], ['Express.js', 90], ['REST APIs', 92], ['JWT', 88], ['Authentication', 88], ['Authorization', 85], ['MVC', 85], ['Joi', 82]]],
  ['Databases & Tools', [
    ['MySQL', 88], ['PostgreSQL', 82], ['Git', 88], ['GitHub', 88], ['VS Code', 90], ['Docker', 78], ['Nginx', 80], ['PM2', 82],
    ['AWS S3', 80], ['Render', 78], ['Vercel', 82], ['CI/CD', 75], ['Postman', 88],
  ]],
];

const experience = [
  {
    company: 'Blackcube Solutions LLC',
    position: 'Software Developer',
    location: 'Delhi',
    type: 'full-time',
    start_date: '2025-12-01',
    end_date: null,
    is_current: 1,
    description: 'Building scalable REST APIs and React.js dashboards for data processing, authentication and business workflows.',
    achievements: [
      'Developed and maintained scalable REST APIs using Node.js and Express.js for data processing, authentication, and business workflows.',
      'Built and integrated React.js dashboards with backend services, supporting real-time monitoring, area-wise data visualization, and analytics.',
      'Designed modular backend services using MVC architecture, request validation, JWT authentication, and optimized MySQL queries for reliable application performance.',
      'Developed reusable frontend and backend components and collaborated across application, database, and deployment layers to deliver production-ready full-stack applications.',
    ],
    tech_stack: ['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'JWT', 'MVC'],
  },
  {
    company: 'CodTech IT Solutions',
    position: 'Machine Learning Intern',
    location: 'Bengaluru',
    type: 'internship',
    start_date: '2025-06-01',
    end_date: '2025-08-31',
    is_current: 0,
    description: 'Built a Python recommendation system using collaborative and content-based filtering.',
    achievements: [
      'Developed a Python-based recommendation system using collaborative filtering, content-based filtering, and data preprocessing.',
      'Implemented K-Nearest Neighbors (KNN) and evaluated model performance using precision and accuracy metrics.',
    ],
    tech_stack: ['Python', 'Machine Learning', 'KNN', 'Collaborative Filtering', 'Content-Based Filtering'],
  },
];

const projects = [
  {
    title: 'LiveMentorHub – Learning Management Platform',
    slug: 'livementorhub-learning-management-platform',
    brief: 'Multi-role learning platform with dedicated workflows for students, teachers and administrators.',
    description:
      'LiveMentorHub is a multi-role learning management platform with dedicated workflows for students, teachers, and administrators, including role-based access control. REST APIs built with Node.js and Express.js power user management, courses, learning workflows, authentication and platform operations, with React.js and Next.js applications backed by PostgreSQL.',
    url: 'https://livementorhub.com',
    features: [
      'Multi-role platform for students, teachers and administrators with role-based access control',
      'REST APIs for user management, courses, learning workflows, authentication and platform operations (Node.js, Express.js)',
      'React.js and Next.js applications integrated with backend services and PostgreSQL',
      'Deployed on a VPS with Docker, Nginx, PM2 and SSL for production-ready delivery',
    ],
    tech_stack: ['Node.js', 'Express.js', 'React.js', 'Next.js', 'JavaScript', 'PostgreSQL', 'REST APIs', 'Docker', 'Nginx', 'PM2'],
    role: 'Full Stack Developer',
    duration: '5 Months',
    status: 'completed',
    featured: 1,
  },
  {
    title: 'BCPAY360 – Employee Management System',
    slug: 'bcpay360-employee-management-system',
    brief: 'HRMS covering onboarding, attendance, leave, payroll, assets and recruitment with role-based access.',
    description:
      'BCPAY360 is an HRMS and employee management platform covering onboarding, employee profiles, attendance, leave, payroll, assets, recruitment, announcements, and role-based access. Payroll APIs calculate salaries from attendance, deductions, incentives and salary structures, with OTP-based authentication, JWT authorization and AWS S3 document storage.',
    url: 'https://bcpay360.com',
    features: [
      'Employee lifecycle: onboarding, profiles, assets, recruitment and announcements with role-based access',
      'Payroll APIs calculating salaries from attendance, deductions, incentives and salary structures',
      'Attendance and leave workflows with approval processes',
      'Secure OTP-based authentication with JWT authorization',
      'AWS S3 document storage and modular backend services for scalable enterprise applications',
    ],
    tech_stack: ['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'JWT', 'AWS S3'],
    role: 'Full Stack Developer',
    duration: '4 Months',
    status: 'completed',
    featured: 1,
  },
  {
    title: 'SmartRangers – Security Operations Platform',
    slug: 'smartrangers-security-operations-platform',
    brief: 'Security guard management platform with a web Admin Panel and mobile app backend.',
    description:
      'SmartRangers is a security operations and guard management platform with a web Admin Panel and REST API backends for mobile guard applications, covering shift scheduling, document verification, supervisor escalation and incident reporting.',
    url: 'https://smartrangers.auby.in',
    features: [
      'Web Admin Panel for security operations management',
      'Mobile app REST API backend for guard shift check-ins and GPS location logs',
      'Guard onboarding, identity verification and document management',
      'Supervisor escalation workflows and incident tracking',
    ],
    tech_stack: ['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'JWT'],
    role: 'Full Stack & Mobile Backend Developer',
    duration: '4 Months',
    status: 'completed',
    featured: 0,
  },
  {
    title: 'Shipzyy – Logistics & Delivery Platform',
    slug: 'shipzyy-logistics-delivery-platform',
    brief: 'Delivery management platform for order dispatching, rider tracking and inventory workflows.',
    description:
      'Shipzyy is a logistics and last-mile delivery management platform for store managers, riders and admins, with order dispatching, rider allocation, shipment status tracking and inventory management.',
    url: 'https://shipzyy.com',
    features: [
      'Order dispatching and rider allocation',
      'Shipment status tracking and delivery monitoring',
      'Inventory workflows for store managers',
      'AWS SDK integration for documents and proof of delivery',
    ],
    tech_stack: ['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'AWS SDK', 'Nginx'],
    role: 'Full Stack Developer',
    duration: '3 Months',
    status: 'completed',
    featured: 0,
  },
  {
    title: 'Snowlines – Hotel Management System',
    slug: 'snowlines-hotel-management-system',
    brief: 'Hotel management system with an Admin Panel, Front Office Desk and Django REST APIs.',
    description:
      'Snowlines HMS is a hotel management system (in active development) with an Admin Panel and Front Office Desk built with React.js and Vite, backed by Django REST Framework and MySQL, covering bookings, room inventory, check-in/check-out and billing.',
    url: null,
    features: [
      'Admin Panel and Front Office Desk interfaces',
      'Room inventory, pricing tiers and floor allocation',
      'Walk-in and online bookings with fast check-in/check-out',
      'Billing and occupancy reporting',
    ],
    tech_stack: ['Python', 'Django', 'Django REST Framework', 'React.js', 'Vite', 'Tailwind CSS', 'MySQL', 'JWT'],
    role: 'Full Stack Developer',
    duration: '5 Months',
    status: 'in_progress',
    featured: 0,
  },
];

const services = [
  { title: 'REST API Development', description: 'Secure, validated and documented Node.js/Express.js APIs for web and mobile apps.', icon: 'code', tags: ['Node.js', 'Express.js', 'JWT'] },
  { title: 'Full Stack Web Applications', description: 'React.js frontends connected to reliable backends, from first screen to production.', icon: 'layout', tags: ['React.js', 'Node.js'] },
  { title: 'Admin Panels & Dashboards', description: 'Role-based admin panels with analytics, reporting and real-time monitoring.', icon: 'chart', tags: ['React.js', 'Charts'] },
  { title: 'Authentication & Authorization', description: 'JWT and OTP login, role-based access control and secure session handling.', icon: 'lock', tags: ['JWT', 'RBAC'] },
  { title: 'Database Design & Optimization', description: 'MySQL and PostgreSQL schemas, relations, indexes and query tuning.', icon: 'database', tags: ['MySQL', 'PostgreSQL'] },
  { title: 'Deployment & DevOps', description: 'VPS and cloud deployments with Docker, Nginx, PM2, SSL, Vercel and Render.', icon: 'server', tags: ['Docker', 'Nginx', 'PM2'] },
];

const education = [
  { institution: 'Alliance University', degree: 'B.Tech. in Computer Science (AI/ML)', field_of_study: 'Computer Science (AI/ML)', start_year: '2021', end_year: '2025', gpa: '7.3/10.0' },
  { institution: 'Sri Siddhartha Junior College', degree: 'Intermediate – Mathematics, Physics, Chemistry (MPC)', field_of_study: 'MPC', start_year: '2019', end_year: '2021', gpa: '9.05/10.0' },
  { institution: 'Sathya Sai High School', degree: 'Secondary School (SSC)', field_of_study: null, start_year: '2018', end_year: '2019', gpa: '9.3/10.0' },
];

const certifications = [
  { title: 'AI Python for Beginners', issuer: 'Coursera' },
  { title: 'Introduction to Machine Learning', issuer: 'Coursera' },
  { title: 'Getting Started with Enterprise Data Science', issuer: 'IBM' },
];

const achievements = [
  { title: 'Winner, TechTrunk Hackathon 2024', organization: 'Alliance University', description: 'Secured 1st place among 50 teams.', year: '2024' },
];

const conn = await pool.getConnection();
try {
  await conn.beginTransaction();
  const q = (sql, params) => conn.query(sql, params);

  for (const [key, value] of Object.entries(settings)) {
    await q(
      `INSERT INTO settings (key_name, value, group_name) VALUES (?, ?, 'public')
       ON CONFLICT (key_name) DO UPDATE SET value = EXCLUDED.value`,
      [key, value],
    );
  }

  await q('DELETE FROM social_links');
  for (const [i, l] of socialLinks.entries()) {
    await q('INSERT INTO social_links (platform, url, icon, sort_order, is_active) VALUES (?,?,?,?,1)', [l.platform, l.url, l.icon, i + 1]);
  }

  await q('DELETE FROM skills');
  let skillCount = 0;
  for (const [category, list] of skills) {
    for (const [i, [name, proficiency]] of list.entries()) {
      await q('INSERT INTO skills (name, category, proficiency, sort_order, is_active) VALUES (?,?,?,?,1)', [name, category, proficiency, i + 1]);
      skillCount++;
    }
  }

  await q('DELETE FROM work_experience');
  for (const [i, e] of experience.entries()) {
    await q(
      `INSERT INTO work_experience (company, position, location, type, start_date, end_date, is_current, description, achievements, tech_stack, sort_order, is_published)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,1)`,
      [e.company, e.position, e.location, e.type, e.start_date, e.end_date, e.is_current, e.description, JSON.stringify(e.achievements), JSON.stringify(e.tech_stack), i + 1],
    );
  }

  await q('DELETE FROM projects');
  for (const [i, p] of projects.entries()) {
    await q(
      `INSERT INTO projects (title, slug, brief, description, url, features, tech_stack, images, role, duration, status, featured, sort_order, is_published, meta_title, meta_description)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,1,?,?)`,
      [p.title, p.slug, p.brief, p.description, p.url, JSON.stringify(p.features), JSON.stringify(p.tech_stack), '[]', p.role, p.duration, p.status, p.featured, i + 1, p.title, p.brief],
    );
  }

  await q('DELETE FROM services');
  for (const [i, s] of services.entries()) {
    await q('INSERT INTO services (title, description, icon, tags, sort_order, is_active) VALUES (?,?,?,?,?,1)', [s.title, s.description, s.icon, JSON.stringify(s.tags), i + 1]);
  }

  await q('DELETE FROM education');
  for (const [i, e] of education.entries()) {
    await q('INSERT INTO education (institution, degree, field_of_study, start_year, end_year, gpa, sort_order) VALUES (?,?,?,?,?,?,?)', [e.institution, e.degree, e.field_of_study, e.start_year, e.end_year, e.gpa, i + 1]);
  }

  await q('DELETE FROM certifications');
  for (const [i, c] of certifications.entries()) {
    await q('INSERT INTO certifications (title, issuer, sort_order) VALUES (?,?,?)', [c.title, c.issuer, i + 1]);
  }

  await q('DELETE FROM achievements');
  for (const [i, a] of achievements.entries()) {
    await q('INSERT INTO achievements (title, organization, description, year, sort_order) VALUES (?,?,?,?,?)', [a.title, a.organization, a.description, a.year, i + 1]);
  }

  await conn.commit();
  console.log(
    `Seeded: ${Object.keys(settings).length} settings, ${socialLinks.length} social links, ${skillCount} skills, ` +
      `${experience.length} experience, ${projects.length} projects, ${services.length} services, ` +
      `${education.length} education, ${certifications.length} certifications, ${achievements.length} achievements.`,
  );
} catch (err) {
  await conn.rollback();
  console.error(`Seed failed, nothing was changed: ${err.code ?? ''} ${err.message}`);
  process.exitCode = 1;
} finally {
  conn.release();
  await pool.end();
}
