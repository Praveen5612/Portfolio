import pool from '../src/config/db.js';

async function updateProjectContent() {
  console.log('=== ENHANCING PROJECT CONTENT AND IMAGES IN DATABASE ===\n');

  const richProjects = [
    {
      title: 'SmartRangers – Security Operations Platform',
      slug: 'smartrangers-security-operations-platform',
      brief: 'Enterprise security guard management platform for guard tracking, attendance, incident reporting, and admin operations.',
      description: 'SmartRangers is a complete security operations & guard management platform engineered to streamline field security workflows. Built with Node.js, Express, React, and MySQL, the system automates guard shift scheduling, document verification, real-time supervisor status tracking, and incident logging across multiple client sites.',
      thumbnail: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80',
      cover_image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80',
      features: JSON.stringify([
        'Guard onboarding, profile management & document verification system',
        'Real-time shift scheduling, location tracking & attendance logging',
        'Supervisor escalation workflows & instant incident reporting',
        'Role-Based Access Control (RBAC) with mobile REST API integration'
      ]),
      tech_stack: JSON.stringify(['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'JWT', 'Mobile Integration']),
      role: 'Full Stack Developer',
      duration: '4 Months',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 1
    },
    {
      title: 'Snowlines – Hotel Management System (HMS)',
      slug: 'snowlines-hotel-management-system',
      brief: 'Comprehensive Hotel Management System featuring an Admin Panel, Front Office Desk, and Django REST APIs.',
      description: 'Snowlines HMS is an all-in-one hotel management enterprise application. Featuring dual interfaces (Admin Panel and Front Office Desk) built with React.js & Vite, backed by a robust Django REST Framework architecture and MySQL database. Handles walk-in bookings, online reservations, room inventory, fast guest check-in/out, and financial reporting.',
      thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      cover_image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
      features: JSON.stringify([
        'Dual portal architecture: Dedicated Admin Panel & Front Office Desk',
        'Dynamic room inventory management, pricing tiers & floor allocation',
        'Fast Check-In/Check-Out with government ID verification & billing',
        'Comprehensive occupancy analytics, revenue reports & daily metrics',
        'Django REST Framework backend with secure JWT authentication'
      ]),
      tech_stack: JSON.stringify(['Python', 'Django', 'Django REST Framework', 'React.js', 'MySQL', 'Vite', 'Tailwind CSS', 'JWT']),
      role: 'Full Stack Developer',
      duration: '5 Months',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 2
    },
    {
      title: 'Shipzyy – Logistics & Delivery Platform',
      slug: 'shipzyy-logistics-delivery-platform',
      brief: 'Logistics and delivery management platform for order dispatching, rider tracking, and inventory workflows.',
      description: 'Shipzyy is an end-to-end logistics and last-mile delivery management platform. It enables store managers to dispatch orders, assign riders dynamically, track delivery statuses in real-time, and manage inventory seamlessly. Integrated with AWS SDK for document storage and production-deployed via Nginx.',
      thumbnail: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      cover_image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      features: JSON.stringify([
        'Automated order dispatching & dynamic rider allocation engine',
        'Live shipment status tracking & delivery route monitoring',
        'AWS SDK integration for document storage & digital proof-of-delivery',
        'High-performance REST APIs supporting mobile rider applications'
      ]),
      tech_stack: JSON.stringify(['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'AWS SDK', 'Nginx']),
      role: 'Full Stack Developer',
      duration: '3 Months',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 3
    },
    {
      title: 'BCPAY360 – Employee Management System',
      slug: 'bcpay360-employee-management-system',
      brief: 'Full HRMS and employee management platform with payroll calculation, attendance, and AWS S3 integration.',
      description: 'BCPAY360 is an enterprise HRMS & Employee Management System covering employee onboarding, digital profiles, attendance tracking, leave approval workflows, announcements, and asset management. Built-in payroll APIs calculate net salaries automatically based on attendance logs, tax deductions, and salary structures.',
      thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      cover_image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
      features: JSON.stringify([
        'Complete HR lifecycle: Onboarding, employee directory & asset tracking',
        'Automated payroll engine calculating salaries, deductions & payslips',
        'OTP-based two-factor authentication & JWT role-based access control',
        'AWS S3 document storage for employee contracts & HR documents'
      ]),
      tech_stack: JSON.stringify(['Node.js', 'Express.js', 'React.js', 'MySQL', 'REST APIs', 'JWT', 'AWS S3']),
      role: 'Full Stack Developer',
      duration: '4 Months',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 4
    },
    {
      title: 'LiveMentorHub – Learning Management Platform',
      slug: 'livementorhub-learning-management-platform',
      brief: 'Multi-role learning management platform with dedicated workflows for students, teachers, and administrators.',
      description: 'LiveMentorHub is a multi-role Learning Management Platform designed for educational institutions and online mentorship. Features custom dashboards for Students, Teachers, and Admins, support for online course delivery, role-based permissions, PostgreSQL data management, and VPS deployment configured with Docker, Nginx, PM2, and SSL.',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
      cover_image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
      features: JSON.stringify([
        'Multi-role access control for Students, Instructors & System Admins',
        'Course catalog management, video lectures & assignment submission',
        'PostgreSQL database architecture for high concurrency data access',
        'Production VPS setup with Docker containers, Nginx reverse proxy & SSL'
      ]),
      tech_stack: JSON.stringify(['Node.js', 'Express.js', 'React.js', 'Next.js', 'PostgreSQL', 'REST APIs', 'Docker', 'Nginx', 'PM2']),
      role: 'Full Stack Developer',
      duration: '5 Months',
      status: 'completed',
      is_published: 1,
      featured: 1,
      sort_order: 5
    },
    {
      title: 'Python ML Recommendation System',
      slug: 'python-ml-recommendation-system',
      brief: 'Recommendation system built with Python using collaborative filtering, content-based filtering, and KNN algorithms.',
      description: 'An AI-powered recommendation system developed during Machine Learning Internship at CodTech IT Solutions. Leverages collaborative filtering and content-based filtering algorithms to analyze user behavior and item attributes. Implemented K-Nearest Neighbors (KNN) model and evaluated precision, recall, and accuracy metrics.',
      thumbnail: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80',
      cover_image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80',
      features: JSON.stringify([
        'Collaborative & content-based filtering recommendation engine',
        'Custom K-Nearest Neighbors (KNN) model implementation',
        'Data preprocessing pipeline & matrix factorization techniques',
        'Model performance evaluation with precision, recall & accuracy metrics'
      ]),
      tech_stack: JSON.stringify(['Python', 'Machine Learning', 'KNN', 'Collaborative Filtering', 'Content-Based Filtering']),
      role: 'Machine Learning Intern',
      duration: '3 Months',
      status: 'completed',
      is_published: 1,
      featured: 0,
      sort_order: 6
    }
  ];

  await pool.query('DELETE FROM projects');
  for (const p of richProjects) {
    await pool.query(
      `INSERT INTO projects (title, slug, brief, description, thumbnail, cover_image, features, tech_stack, role, duration, status, is_published, featured, sort_order) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [p.title, p.slug, p.brief, p.description, p.thumbnail, p.cover_image, p.features, p.tech_stack, p.role, p.duration, p.status, p.is_published, p.featured, p.sort_order]
    );
    console.log(`✅ Updated project with thumbnail & rich content: ${p.title}`);
  }

  console.log('\n=== ALL PROJECTS UPDATED WITH HIGH-QUALITY IMAGES & CONTENT ===');
  process.exit(0);
}

updateProjectContent().catch(err => {
  console.error('❌ Error updating project content:', err);
  process.exit(1);
});
