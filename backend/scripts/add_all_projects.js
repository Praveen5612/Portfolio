import pool from '../src/config/db.js';

async function addAllProjects() {
  console.log('=== ADDING ALL PROJECTS TO PORTFOLIO DATABASE ===\n');

  const projects = [
    {
      title: 'SmartRangers – Security Operations Platform',
      slug: 'smartrangers-security-operations-platform',
      brief: 'Enterprise security guard management platform for guard tracking, attendance, incident reporting, and admin operations.',
      description: 'Designed and developed modular backend services and admin interfaces for security guard operations, document verification, guard allocation, attendance tracking, and supervisor status management.',
      features: JSON.stringify([
        'Guard onboarding, profile management & document upload/verification',
        'Attendance tracking & guard shift allocation workflows',
        'Supervisor status tracking & incident reporting APIs',
        'Role-based access control & REST API integration for mobile apps'
      ]),
      tech_stack: JSON.stringify(['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'JWT', 'Mobile Integration']),
      role: 'Software Developer',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 1
    },
    {
      title: 'Snowlines – Hotel Management System (HMS)',
      slug: 'snowlines-hotel-management-system',
      brief: 'Comprehensive Hotel Management System with Admin Panel, Front Office Desk, and Django REST APIs.',
      description: 'Developed a full-fledged Hotel Management System featuring an Admin Panel (React+Vite) and Front Office Panel (React+Vite) connected to a modular Django REST Framework backend with MySQL database. Handles room management, walk-in bookings, online reservations, fast check-in/check-out, billing, and occupancy analytics.',
      features: JSON.stringify([
        'Admin & Front Office Panels built with React.js, Vite & Tailwind CSS',
        'Room management, categories, floor allocation & dynamic pricing',
        'Guest registration, walk-in & online reservation management',
        'Fast Check-In/Check-Out with ID verification & payment tracking',
        'Django REST Framework APIs with JWT authentication & MySQL'
      ]),
      tech_stack: JSON.stringify(['Python', 'Django', 'Django REST Framework', 'React.js', 'MySQL', 'Vite', 'Tailwind CSS', 'JWT']),
      role: 'Software Developer',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 2
    },
    {
      title: 'Shipzyy – Logistics & Delivery Platform',
      slug: 'shipzyy-logistics-delivery-platform',
      brief: 'Logistics and delivery management platform for order dispatching, rider tracking, and inventory workflows.',
      description: 'Developed backend microservices and admin dashboards for logistics operations, supporting order dispatching, rider allocation, status tracking, AWS SDK integration, and delivery analytics.',
      features: JSON.stringify([
        'Order dispatching & rider allocation workflow',
        'Real-time delivery status & order tracking',
        'AWS SDK integration for document & asset management',
        'REST APIs for mobile rider app & admin dashboard'
      ]),
      tech_stack: JSON.stringify(['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'AWS SDK', 'Nginx']),
      role: 'Software Developer',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 3
    },
    {
      title: 'BCPAY360 – Employee Management System',
      slug: 'bcpay360-employee-management-system',
      brief: 'Full HRMS and employee management platform with payroll calculation, attendance, and AWS S3 integration.',
      description: 'Developed an HRMS platform covering employee onboarding, profiles, attendance, leave, payroll, assets, recruitment, announcements, and role-based access. Developed backend APIs for payroll processing, calculating salaries based on attendance, deductions, incentives, and salary structures. Integrated AWS S3 for document storage.',
      features: JSON.stringify([
        'Employee onboarding & profile management',
        'Payroll APIs calculating salaries based on attendance, deductions & salary structures',
        'Secure OTP-based authentication & JWT authorization',
        'Integrated AWS S3 for document storage & modular backend services'
      ]),
      tech_stack: JSON.stringify(['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'JWT', 'AWS S3']),
      role: 'Software Developer',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 4
    },
    {
      title: 'LiveMentorHub – Learning Management Platform',
      slug: 'livementorhub-learning-management-platform',
      brief: 'Multi-role learning management platform with dedicated workflows for students, teachers, and administrators.',
      description: 'Developed a multi-role learning platform with dedicated workflows for students, teachers, and administrators. Built REST APIs for user management, courses, learning workflows, authentication, and role-based access control using React.js, Next.js, PostgreSQL, Docker, Nginx, PM2, and SSL.',
      features: JSON.stringify([
        'Multi-role workflows for students, teachers, and administrators with role-based access control',
        'REST APIs for user management, courses, and learning workflows using Node.js & Express.js',
        'React.js and Next.js frontend integrated with PostgreSQL backend',
        'VPS deployment with Docker, Nginx, PM2, Cashfree payments, and SSL'
      ]),
      tech_stack: JSON.stringify(['Node.js', 'Express.js', 'React.js', 'Next.js', 'PostgreSQL', 'REST APIs', 'Docker', 'Nginx', 'PM2']),
      role: 'Software Developer',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 5
    },
    {
      title: 'Python ML Recommendation System',
      slug: 'python-ml-recommendation-system',
      brief: 'Recommendation system built with Python using collaborative filtering, content-based filtering, and KNN algorithms.',
      description: 'Developed a Python-based recommendation engine using collaborative filtering and content-based filtering algorithms. Implemented K-Nearest Neighbors (KNN) to evaluate model performance using precision and accuracy metrics.',
      features: JSON.stringify([
        'Collaborative & content-based filtering recommendation engine',
        'K-Nearest Neighbors (KNN) model implementation',
        'Data preprocessing & model performance evaluation metrics'
      ]),
      tech_stack: JSON.stringify(['Python', 'Machine Learning', 'KNN', 'Collaborative Filtering', 'Content-Based Filtering']),
      role: 'Machine Learning Intern',
      status: 'completed',
      is_published: 1,
      featured: 0,
      sort_order: 6
    }
  ];

  await pool.query('DELETE FROM projects');
  for (const p of projects) {
    await pool.query(
      `INSERT INTO projects (title, slug, brief, description, features, tech_stack, role, status, is_published, featured, sort_order) VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
      [p.title, p.slug, p.brief, p.description, p.features, p.tech_stack, p.role, p.status, p.is_published, p.featured, p.sort_order]
    );
    console.log(`✅ Added project: ${p.title}`);
  }

  // Update stats in settings table
  const [statsRes] = await pool.query("SELECT * FROM settings WHERE key_name = 'stats'");
  const updatedStats = JSON.stringify([
    { label: 'Projects Completed', value: `${projects.length}+` },
    { label: 'Technologies Used', value: '15+' },
    { label: 'Systems Built', value: `${projects.length}` },
    { label: 'Admin Panels Built', value: '5+' },
    { label: 'APIs Developed', value: '30+' },
    { label: 'Deployments Done', value: '10+' }
  ]);

  if (statsRes.length > 0) {
    await pool.query("UPDATE settings SET value = ? WHERE key_name = 'stats'", [updatedStats]);
  } else {
    await pool.query("INSERT INTO settings (key_name, value, group_name) VALUES ('stats', ?, 'public')", [updatedStats]);
  }
  console.log('✅ Updated stats counter in settings.\n');

  console.log('=== ALL PROJECTS ADDED SUCCESSFULLY ===');
  process.exit(0);
}

addAllProjects().catch(err => {
  console.error('❌ Error adding projects:', err);
  process.exit(1);
});
