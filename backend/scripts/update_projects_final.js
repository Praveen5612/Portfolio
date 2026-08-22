import pool from '../src/config/db.js';

async function updateProjectsFinal() {
  console.log('=== UPDATING PROJECTS WITH EXACT DOMAINS, LOGOS, & DETAILED ROLES ===\n');

  const finalProjects = [
    {
      title: 'SmartRangers – Security Operations Platform',
      slug: 'smartrangers-security-operations-platform',
      brief: 'Enterprise security guard management platform with Admin Panel and Mobile App Backend.',
      description: 'SmartRangers is an enterprise security operations & guard management platform built for full-field operations. Engineered with Node.js, Express, React, and MySQL, the platform features a web-based Admin Panel (https://smartrangers.auby.in) and REST API backends servicing mobile guard applications. Handles guard shift scheduling, document verification, supervisor escalation, and real-time incident reporting.',
      thumbnail: '/uploads/projects/smartrangers-logo.png',
      cover_image: '/uploads/projects/smartrangers-logo.png',
      url: 'https://smartrangers.auby.in',
      github_url: null,
      features: JSON.stringify([
        'Live Web Admin Panel (smartrangers.auby.in) for security operational management',
        'Mobile App REST API backend for guard shift check-ins & GPS location logs',
        'Guard onboarding, identity verification & document management pipeline',
        'Supervisor escalation workflows & real-time incident tracking',
        'JWT-based role authentication & fine-grained permission control'
      ]),
      tech_stack: JSON.stringify(['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'JWT', 'Mobile Integration']),
      role: 'Full Stack & Mobile Backend Developer',
      duration: '4 Months',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 1
    },
    {
      title: 'Shipzyy – Logistics & Delivery Platform',
      slug: 'shipzyy-logistics-delivery-platform',
      brief: 'Logistics and delivery management platform for order dispatching, rider tracking, and inventory workflows.',
      description: 'Shipzyy (https://shipzyy.com) is an end-to-end logistics & last-mile delivery management platform. Built to support store managers, riders, and admins, the platform powers automated order dispatching, rider allocation, real-time shipment status tracking, and inventory management. Integrated with AWS SDK for proof-of-delivery documents and deployed via Nginx on high-concurrency cloud infrastructure.',
      thumbnail: '/uploads/projects/shipzyy-logo.png',
      cover_image: '/uploads/projects/shipzyy-logo.png',
      url: 'https://shipzyy.com',
      github_url: null,
      features: JSON.stringify([
        'Production website & portal active at shipzyy.com',
        'Automated order dispatching engine & dynamic rider allocation',
        'Real-time shipment status tracking & delivery route monitoring',
        'AWS SDK integration for document management & digital proof-of-delivery',
        'High-performance REST APIs supporting mobile rider applications'
      ]),
      tech_stack: JSON.stringify(['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'AWS SDK', 'Nginx']),
      role: 'Full Stack Developer',
      duration: '3 Months',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 2
    },
    {
      title: 'BCPAY360 – Employee Management System',
      slug: 'bcpay360-employee-management-system',
      brief: 'Full HRMS and employee management platform with automated payroll calculation and AWS S3 storage.',
      description: 'BCPAY360 (https://bcpay360.com) is an enterprise HRMS & Employee Management System covering the complete employee lifecycle. Features employee onboarding, attendance tracking, leave approval workflows, announcements, and asset management. Built-in payroll APIs calculate net salaries automatically based on attendance logs, tax deductions, and salary structures. Integrated with AWS S3 for cloud document storage.',
      thumbnail: '/uploads/projects/bcpay360-logo.png',
      cover_image: '/uploads/projects/bcpay360-logo.png',
      url: 'https://bcpay360.com',
      github_url: null,
      features: JSON.stringify([
        'Production enterprise portal active at bcpay360.com',
        'Complete HR lifecycle: Onboarding, employee directory & asset tracking',
        'Automated payroll engine calculating salaries, deductions & payslip PDFs',
        'OTP-based two-factor authentication & JWT role-based access control',
        'AWS S3 document storage for employee contracts & HR documents'
      ]),
      tech_stack: JSON.stringify(['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'JWT', 'AWS S3']),
      role: 'Full Stack Developer',
      duration: '4 Months',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 3
    },
    {
      title: 'LiveMentorHub – Learning Management Platform',
      slug: 'livementorhub-learning-management-platform',
      brief: 'Multi-role learning management platform with dedicated workflows for students, teachers, and administrators.',
      description: 'LiveMentorHub (https://livementorhub.com) is a multi-role Learning Management Platform designed for educational institutions and online mentorship. Features custom dashboards for Students, Teachers, and Admins, support for online course delivery, role-based permissions, PostgreSQL data management, and VPS deployment configured with Docker, Nginx, PM2, and SSL.',
      thumbnail: '/uploads/projects/livementorhub-logo.png',
      cover_image: '/uploads/projects/livementorhub-logo.png',
      url: 'https://livementorhub.com',
      github_url: null,
      features: JSON.stringify([
        'Production learning platform active at livementorhub.com',
        'Multi-role access control for Students, Instructors & System Admins',
        'Course catalog management, video lectures & assignment submission',
        'PostgreSQL database architecture for high concurrency data access',
        'VPS production deployment with Docker, Nginx reverse proxy & SSL'
      ]),
      tech_stack: JSON.stringify(['Node.js', 'Express.js', 'React.js', 'Next.js', 'PostgreSQL', 'REST APIs', 'Docker', 'Nginx', 'PM2']),
      role: 'Full Stack Developer',
      duration: '5 Months',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 4
    },
    {
      title: 'Snowlines – Hotel Management System (HMS)',
      slug: 'snowlines-hotel-management-system',
      brief: 'Comprehensive Hotel Management System featuring an Admin Panel, Front Office Desk, and Django REST APIs.',
      description: 'Snowlines HMS is an all-in-one hotel management enterprise system (currently under active development). Featuring dual interfaces (Admin Panel and Front Office Desk) built with React.js & Vite, backed by a modular Django REST Framework architecture and MySQL database. Handles walk-in bookings, online reservations, room inventory, fast guest check-in/out, and financial reporting.',
      thumbnail: '/uploads/projects/snowlines-hotel.jpg',
      cover_image: '/uploads/projects/snowlines-hotel.jpg',
      url: null,
      github_url: null,
      features: JSON.stringify([
        'Under Active Development (Custom enterprise hotel platform)',
        'Dual portal architecture: Dedicated Admin Panel & Front Office Desk',
        'Dynamic room inventory management, pricing tiers & floor allocation',
        'Fast Check-In/Check-Out with government ID verification & billing',
        'Django REST Framework backend with secure JWT authentication & MySQL'
      ]),
      tech_stack: JSON.stringify(['Python', 'Django', 'Django REST Framework', 'React.js', 'MySQL', 'Vite', 'Tailwind CSS', 'JWT']),
      role: 'Full Stack & Django Backend Developer',
      duration: '5 Months',
      status: 'in_progress',
      is_published: 1,
      featured: 1,
      sort_order: 5
    }
  ];

  await pool.query('DELETE FROM projects');
  for (const p of finalProjects) {
    await pool.query(
      `INSERT INTO projects (title, slug, brief, description, thumbnail, cover_image, url, github_url, features, tech_stack, role, duration, status, is_published, featured, sort_order) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [p.title, p.slug, p.brief, p.description, p.thumbnail, p.cover_image, p.url, p.github_url, p.features, p.tech_stack, p.role, p.duration, p.status, p.is_published, p.featured, p.sort_order]
    );
    console.log(`✅ Project updated: ${p.title} -> URL: ${p.url || 'None (In Development)'}`);
  }

  // Update stats in settings table
  const updatedStats = JSON.stringify([
    { label: 'Projects Completed', value: '5+' },
    { label: 'Technologies Used', value: '15+' },
    { label: 'Systems Built', value: '5' },
    { label: 'Admin Panels Built', value: '5+' },
    { label: 'APIs Developed', value: '30+' },
    { label: 'Deployments Done', value: '10+' }
  ]);
  await pool.query("UPDATE settings SET value = ? WHERE key_name = 'stats'", [updatedStats]);
  console.log('✅ Updated stats counter in settings.\n');

  console.log('=== ALL PROJECTS FINALIZE COMPLETE ===');
  process.exit(0);
}

updateProjectsFinal().catch(err => {
  console.error('❌ Error updating projects:', err);
  process.exit(1);
});
