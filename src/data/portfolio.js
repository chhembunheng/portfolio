export const profile = {
  name: 'Chhem Bunheng',
  givenName: 'Bunheng',
  familyName: 'Chhem',
  role: 'Backend Developer & Team Lead',
  location: 'Phnom Penh, Cambodia',
  image: '/chhem-bunheng.webp',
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
  caseStudy: {
    slug: 'account-service',
    seoTitle: 'Spring Boot Account Service API',
    seoDescription: 'Chhem Bunheng’s Spring Boot banking API case study covering domain-driven design, PostgreSQL transactions, JWT authentication, and automated tests.',
    sections: [
      {
        heading: 'Banking use cases',
        paragraphs: [
          'Account Service opens bank accounts, records deposits and withdrawals, and provides paginated transaction history. The domain validates account status, available funds, and positive monetary values with a maximum of two decimal places.',
          'A successful operation returns the recorded transaction and balance before and after the change. The API handles invalid requests, unknown accounts, duplicate account numbers, insufficient funds, and conflicting concurrent updates.'
        ]
      },
      {
        heading: 'Architecture and data integrity',
        paragraphs: [
          'I organized the Java application around domain-driven design and Clean Architecture. HTTP controllers call application use cases, the Account domain model enforces banking rules, and repository interfaces keep the domain independent of JPA persistence.',
          'PostgreSQL stores account balances and transaction records. Flyway manages database migrations, and the service uses a database transaction to commit both changes together or roll them back together. Optimistic locking protects concurrent balance updates.'
        ]
      },
      {
        heading: 'Authentication and verification',
        paragraphs: [
          'The API validates JWT access tokens issued by the configured OAuth 2.0 provider for the account-service audience. A public health endpoint supports local and container-based operation.',
          'The project includes domain and service tests, repository tests against an isolated H2 database, and scenarios covering rejected withdrawals, duplicate accounts, optimistic locking, and transaction rollback. Docker and a React dashboard support development and API exploration.'
        ]
      }
    ]
  },
  url: 'https://github.com/chhembunheng/account-service'
}

export const projects = [
  {
    title: 'University Management System',
    company: 'WINTECH',
    category: 'Education platforms',
    description: 'Led backend development across enrollment, tuition billing, scheduling, and grading for BELTEI International University and Duon Hoa University.',
    stack: ['Laravel', 'MySQL', 'Vue.js', 'REST APIs'],
    caseStudy: {
      slug: 'university-management-system',
      seoTitle: 'University Management System Case Study',
      seoDescription: 'Chhem Bunheng’s work leading university systems in Cambodia, including Laravel enrollment, tuition payments, academic records, and digital credentials.',
      sections: [
        {
          heading: 'Campus management workflows',
          paragraphs: [
            'At WINTECH, I lead backend development for the university management platforms used at BELTEI International University and Duon Hoa University. The platforms bring student enrollment, tuition billing, scheduling, and academic grading into connected workflows.',
            'My work spans backend services, REST APIs, database development, and coordination with frontend developers. The university platforms support more than 15,000 active students across both institutions.'
          ]
        },
        {
          heading: 'Payments and digital credentials',
          paragraphs: [
            'Tuition billing required reliable payment settlement and invoice creation. I integrated Bakong KHQR and ABA PayWay to automate settlement and generate invoices as students pay their fees.',
            'I also implemented the Verify.gov.kh QR standard for digital academic certificates, helping institutions provide verifiable academic credentials.'
          ]
        },
        {
          heading: 'Engineering leadership and delivery',
          paragraphs: [
            'I lead a team of more than five developers working with Laravel, Node.js, React, and Vue. The university platforms achieved 99.9% uptime while supporting active student workflows.',
            'Standardized Git workflows, code reviews, container-based development, and GitHub Actions pipelines reduced release turnaround by 35%. My role combines software development with the coordination needed to deliver dependable academic systems.'
          ]
        }
      ]
    }
  },
  accountService,
  {
    title: 'PHP Server Tools',
    category: 'Open-source developer tool',
    description: 'Bash and PowerShell scripts for installing Nginx, PHP-FPM, and MariaDB and configuring PHP virtual hosts on Ubuntu or Windows through WSL.',
    stack: ['Bash', 'PowerShell', 'Nginx', 'PHP-FPM'],
    caseStudy: {
      slug: 'php-server-tools',
      seoTitle: 'PHP Server Tools for Ubuntu and WSL',
      seoDescription: 'Explore Chhem Bunheng’s PHP Server Tools for configuring Nginx, PHP-FPM, and MariaDB on Ubuntu and Windows through WSL 2.',
      sections: [
        {
          heading: 'A repeatable PHP development environment',
          paragraphs: [
            'PHP Server Tools is an open-source collection of Bash scripts and PowerShell wrappers that helps developers install Nginx, PHP-FPM, and MariaDB without manually repeating the same setup for every machine.',
            'The Bash scripts run on Ubuntu with systemd. On Windows, the PowerShell wrappers execute the equivalent operations inside Ubuntu on WSL 2, using Linux paths for web document roots.'
          ]
        },
        {
          heading: 'Configuring PHP virtual hosts',
          paragraphs: [
            'Developers can create an HTTP site by supplying a domain, public document root, and optional hostname aliases. The scripts choose the default PHP-FPM socket when available and also support a specific versioned socket.',
            'A preview option shows the Nginx configuration before applying it. When creating a site, the scripts enable the configuration and validate Nginx before reload. If validation or reload fails, they remove the configuration files they added.'
          ]
        },
        {
          heading: 'Open-source documentation',
          paragraphs: [
            'The repository documents Ubuntu and Windows installation, WSL setup, hosts-file configuration, and examples for creating local PHP sites. It also explains how to handle existing site configurations with different settings.',
            'The goal is a clear, reusable development workflow for PHP projects across Linux and Windows, with explicit configuration rather than hidden setup steps.'
          ]
        }
      ]
    },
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

export const caseStudyProjects = projects.filter(project => project.caseStudy)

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
