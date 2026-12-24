export const profile = {
  name: 'Chhem Bunheng',
  role: 'Backend Developer & Team Lead',
  location: 'Phnom Penh, Cambodia',
  company: 'WINTECH Software Development (Cambodia) Co., Ltd.',
  email: 'chhembunheng77@gmail.com',
  github: 'https://github.com/chhembunheng',
  linkedin: 'https://www.linkedin.com/in/chhem-bunheng-25725b295/',
  telegram: 'https://t.me/chhem_bunheng',
  summary: 'Backend developer and team lead with three years of experience building enterprise web applications, REST APIs, and microservices with PHP, Node.js, and Java. At WINTECH, I lead development on university management platforms and work on tuition payment integrations, digital academic credentials, and the infrastructure that keeps those systems running.'
}

export const metrics = [
  { value: '15,000+', label: 'Active students supported' },
  { value: '5+', label: 'Developers led' },
  { value: '35%', label: 'Shorter release turnaround' }
]

export const roles = [
  {
    title: 'Full Stack Developer & Team Lead',
    period: '2025–Present',
    summary: 'Lead backend development and delivery for university management platforms at BELTEI International University and Duon Hoa University.',
    highlights: [
      'Lead a team of 5+ developers working with Laravel, Node.js, React, and Vue.',
      'Designed enrollment, billing, scheduling, and grading systems supporting 15,000+ active students across both universities with 99.9% uptime.',
      'Integrated Bakong KHQR and ABA PayWay to automate tuition settlement and invoice generation.',
      'Implemented the Verify.gov.kh QR standard for digital academic certificates.',
      'Standardized Git workflows and code reviews and built Docker and GitHub Actions pipelines that cut release turnaround by 35%.'
    ]
  },
  {
    title: 'Junior Software Developer',
    period: '2024–2025',
    summary: 'Developed Laravel APIs and full-stack modules for education, CRM, and HR applications.',
    highlights: [
      'Improved average API response times by 30% through database schema, index, and query optimization.',
      'Maintained Ubuntu staging and production servers, Nginx reverse proxies, TLS certificates, and automated database backups.'
    ]
  }
]

export const accountService = {
  title: 'Account Service',
  category: 'Banking REST API',
  description: 'A Spring Boot API for opening accounts, deposits, and withdrawals. Balance changes and transaction records are saved together, with tests for rollback, optimistic locking, and insufficient funds.',
  stack: ['Java 25', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'Flyway', 'Gradle'],
  url: 'https://github.com/chhembunheng/account-service'
}

export const projects = [
  {
    title: 'University Management System',
    company: 'WINTECH',
    category: 'Education platforms',
    description: 'Led backend development across enrollment, tuition billing, scheduling, and grading for BELTEI International University and Duon Hoa University.',
    stack: ['Laravel', 'MySQL', 'Vue.js', 'REST APIs']
  },
  accountService,
  {
    title: 'PHP Server Tools',
    category: 'Open-source developer tool',
    description: 'Bash and PowerShell scripts for installing Nginx, PHP-FPM, and MariaDB and configuring PHP virtual hosts on Ubuntu or Windows through WSL.',
    stack: ['Bash', 'PowerShell', 'Nginx', 'PHP-FPM'],
    url: 'https://github.com/chhembunheng/php-server-tools'
  },
  {
    title: 'BELTEI International School Portal',
    company: 'WINTECH',
    category: 'School management',
    description: 'Contributed reporting modules and school management features to the BELTEI International School portal.',
    stack: ['CodeIgniter', 'MySQL', 'jQuery', 'PHP']
  },
  {
    title: 'World International School',
    company: 'WINTECH',
    category: 'Academic systems',
    description: 'Fixed academic scoring logic and developed REST APIs that synchronized grades with the mobile application.',
    stack: ['Laravel', 'REST APIs', 'MySQL']
  },
  {
    title: 'Greenfield International School',
    company: 'WINTECH',
    category: 'Academic systems',
    description: 'Worked on academic score management, report generation, and the WebView API used by the school’s mobile application.',
    stack: ['Laravel', 'MySQL', 'WebView API']
  },
  {
    title: 'Hotel Management System',
    category: 'Academic project',
    description: 'Built room booking, guest management, billing, and availability workflows for a hotel management project.',
    stack: ['Laravel', 'MySQL', 'Blade', 'Bootstrap'],
    url: 'https://github.com/chhembunheng/hms'
  },
  {
    title: 'Personal Portfolio',
    category: 'Personal website',
    description: 'A Vue portfolio with selected projects, a work history, and a résumé that can be read in the browser.',
    stack: ['Vue.js', 'Vue Router', 'Vite', 'CSS'],
    url: 'https://github.com/chhembunheng/portfolio'
  }
]

export const skillGroups = [
  { id: 'backend', category: 'development', title: 'Backend & languages', items: ['PHP', 'Laravel', 'Java', 'Spring Boot', 'Node.js', 'Express', 'JavaScript'] },
  { id: 'frontend', category: 'development', title: 'Frontend', items: ['Vue.js', 'React', 'HTML5', 'CSS3'] },
  { id: 'data', category: 'systems', title: 'Databases & storage', items: ['PostgreSQL', 'MySQL', 'Oracle Database', 'SQL Server', 'Redis'] },
  { id: 'infrastructure', category: 'systems', title: 'Infrastructure', items: ['Ubuntu', 'Docker', 'Nginx', 'Git', 'GitHub Actions', 'GitLab CI'] },
  { id: 'integrations', category: 'integrations', title: 'Architecture & integrations', items: ['REST APIs', 'Microservices', 'Bakong KHQR', 'ABA PayWay', 'Verify.gov.kh'] },
  { id: 'practices', category: 'engineering', title: 'Engineering practices', items: ['Technical leadership', 'Code review', 'Agile / Scrum', 'Root-cause debugging', 'API documentation'] },
  { id: 'ai', category: 'engineering', title: 'AI-assisted development', items: ['OpenAI Codex', 'Claude', 'Google Antigravity'] }
]

export const education = [
  { title: 'Bachelor of Science in Software Engineering', period: '2023–2026' },
  { title: 'Intensive English Academic Program', period: '2023–2024' }
]

export const university = 'BELTEI International University'

export const languages = [
  { name: 'Khmer', level: 'Native' },
  { name: 'English', level: 'Excellent' }
]
