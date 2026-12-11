export const profile = {
  name: 'Mahmoud Karem Mahmoud',
  title: 'Full-Stack Developer',
  subtitle: 'Angular & ASP.NET Core',
  location: 'Cairo, Egypt (open to remote)',
  email: 'mahmoudmahmoudkarem8@gmail.com',
  phone: '+201554889771',
  phoneLabel: '+20 155 488 9771',
  linkedin: 'mahmoud-karem-598747337',
  github: 'mahhmoudkarem',
  agencyUrl: 'https://fekradigitalagency.vercel.app',
  summary: 'Full-Stack Developer with 1.5+ years of hands-on experience building production web applications with Angular and ASP.NET Core. Full-Stack Developer at Benzeed X Marketing and founder of Fekra Digital Agency, where I have shipped 8+ live client projects. Comfortable across the stack: Angular SSR front ends, .NET 9 Web APIs with Clean Architecture, SQL Server, Redis and Supabase, deployment and SEO. Building K Commerce, a multi-tenant e-commerce SaaS.'
};

export const skillGroups = [
  { title: 'Frontend', icon: '◈', skills: ['Angular (v17–22)', 'Standalone & Signals', 'SSR', 'Zoneless', 'TypeScript', 'RxJS', 'HTML5', 'CSS3', 'SCSS', 'Tailwind CSS 4', 'Bootstrap'] },
  { title: 'Backend', icon: '▣', skills: ['C#', 'ASP.NET Core Web API (.NET 8/9)', 'ASP.NET MVC', 'Entity Framework Core', 'LINQ', 'ADO.NET', 'ABP Framework'] },
  { title: 'Data & Cloud', icon: '◌', skills: ['SQL Server', 'PostgreSQL (Supabase)', 'Redis', 'IndexedDB', 'Vercel', 'MonsterASP'] },
  { title: 'Architecture & Patterns', icon: '◇', skills: ['Clean / Onion Architecture', 'Repository', 'Unit of Work', 'Specification', 'SOLID', 'OOP', 'Design Patterns'] },
  { title: 'Security & Authentication', icon: '⌁', skills: ['JWT', 'ASP.NET Core Identity', 'Role-Based Access Control', 'OAuth'] },
  { title: 'Integrations & More', icon: '✦', skills: ['Stripe', 'Google Gemini API', 'PWA / Service Workers', 'Technical SEO', 'Chart.js', 'jsPDF'] },
  { title: 'Tools', icon: '⚙', skills: ['Git', 'GitHub', 'Visual Studio', 'VS Code', 'Postman', 'Swagger', 'Figma'] }
];

export interface Experience {
  role: string; company: string; date: string; location: string; link?: string; linkLabel?: string; bullets: string[]; tags: string[];
}

export const experience: Experience[] = [
  {
    role: 'Full-Stack Developer (Angular & .NET)', company: 'Benzeed X Marketing', date: '01 / 2026 – Present', location: 'Egypt',
    bullets: [
      'Built Axxodia end to end: an ASP.NET Core Web API (Clean Architecture, SQL Server) and an Angular admin dashboard for a unit-rental and hospitality company, both live in production.',
      'Built ElZainhom, a full poultry, feed and veterinary-medicine platform: Angular 22 SSR public website, admin dashboard and ASP.NET Core backend, delivered in phases with the client.',
      'Built BENZED OS, the agency\'s internal management system (Angular, Supabase, Gemini AI), and the agency website benzed.me (Angular SSR).',
      'Implement JWT authentication, role-based and per-section permissions, image uploads, Excel exports and Chart.js dashboards, with RTL Arabic and English interfaces in Tailwind CSS.'
    ],
    tags: ['Angular 22', 'ASP.NET Core', 'SQL Server', 'Supabase', 'Tailwind CSS']
  },
  {
    role: 'Founder & Freelance Full-Stack Developer', company: 'Fekra Digital Agency', date: '2025 – Present', location: 'Remote',
    link: 'https://fekradigitalagency.vercel.app', linkLabel: 'fekradigitalagency.vercel.app',
    bullets: [
      'Delivered 8+ client projects for companies in Egypt: marble and stone exporters, a contracting firm, a boxing academy, restaurants and personal brands, from proposal to deployment and handover.',
      'Ship Angular 20–22 SSR sites on Vercel with custom domains, technical SEO (meta tags, sitemaps, robots.txt, Google Search Console) and Arabic/English content.',
      'Building K Platforms, my own multi-tenant SaaS product line, starting with K Commerce.'
    ],
    tags: ['Angular SSR', 'Vercel', 'Technical SEO', 'Supabase', 'SaaS']
  }
];

export const education = { degree: 'B.Sc. in Computer Science', institution: 'Misr University for Science and Technology (MUST)', date: '09/2023 – 07/2027 (expected)', location: 'Giza, Egypt' };

export const certifications = [
  { title: 'Full-Stack Web Development Diploma (Angular & ASP.NET Core)', issuer: 'Route IT Training Center', date: '12/2025' },
  { title: 'Front-End Development Diploma (Angular)', issuer: 'Route IT Training Center', date: '03/2025' },
  { title: 'CIB Summer Internship Program – “The Green Leap”', issuer: 'Commercial International Bank (CIB)', date: '07/2025' }
];

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Intermediate (B1)' }
];

export interface Project {
  id: string; title: string; category: string; description: string; technologies: string[]; features: string[]; featured?: boolean; githubUrl?: string; liveUrl?: string; liveLabel?: string; extraLinks?: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    id: 'axxodia', title: 'Axxodia', category: 'Full-Stack • Rental & Hospitality Platform', featured: true,
    liveUrl: 'https://www.axxodia.com', liveLabel: 'Visit axxodia.com',
    description: 'Rental and hospitality management platform: an ASP.NET Core Web API serving a mobile app and an Angular admin dashboard, both live in production.',
    technologies: ['ASP.NET Core Web API', 'EF Core', 'ASP.NET Core Identity', 'SQL Server', 'Angular 22', 'Tailwind CSS 4', 'ExcelJS'],
    features: [
      'Backend for four roles (admin, customer service, housekeeping, customer): reservations, units, stays, offers, chat, housekeeping and maintenance tasks',
      'Owner dashboard with 15+ feature areas: units, reservations, offers and personal discounts, staff and housekeeper accounts, reports and notifications',
      'Auth guards and interceptors against the live API, with errors surfaced as user-friendly alerts',
      'Server-side photo storage with scheduled cleanup and Excel export of users',
      'API and database on MonsterASP, dashboard on Vercel'
    ]
  },
  {
    id: 'elzainhom', title: 'ElZainhom', category: 'Full-Stack • Poultry, Feed & Veterinary Platform', featured: true,
    description: 'A full platform for a poultry, feed and veterinary-products company: Angular SSR public website, admin dashboard and ASP.NET Core backend, in Arabic RTL.',
    technologies: ['Angular 22 SSR', 'Tailwind CSS 4', 'ASP.NET Core Web API', 'SQL Server', 'Chart.js'],
    features: [
      'Chicks, poultry, feed companies, categories and products, raw materials, medicines, offers and news, all managed from the dashboard',
      'Stock-market style price ticker and a production-cycle calculator',
      'Audio voice guide on every page',
      'Chart.js admin analytics and Excel user export',
      'Delivered in phases with the client'
    ]
  },
  {
    id: 'benzed-os', title: 'BENZED OS', category: 'Full-Stack • Agency Management System', featured: true,
    description: 'Internal operating system for a marketing agency: clients, packages, projects, campaigns, content and social calendars, tasks, team, accounting and reports in one app.',
    technologies: ['Angular 22', 'Supabase', 'Dexie (IndexedDB)', 'Chart.js', 'Google Gemini API', 'jsPDF'],
    features: [
      'Gemini-powered assistant that fills records from voice notes, text or pasted WhatsApp chats',
      'AI financial suggestions from the agency\'s own data',
      'Data synced across phone and laptop through Supabase, with an offline cache',
      'Dashboards and reports with Chart.js and PDF export'
    ]
  },
  {
    id: 'k-commerce', title: 'K Commerce', category: 'SaaS • Multi-Tenant E-Commerce', featured: true,
    description: 'My own multi-tenant e-commerce SaaS: one shared database serving many stores, with a storefront, a store admin dashboard and an owner console.',
    technologies: ['Angular SSR', 'Supabase (PostgreSQL)', 'Tailwind CSS 4', 'Vercel'],
    features: [
      'Three apps: storefront (stores at /s/<slug>), store admin dashboard and an owner console to create, suspend and track all client stores',
      'Storefront with 10 switchable themes, Arabic/English, cart and customer accounts',
      'Checkout with cash on delivery or InstaPay receipt upload',
      'Admins manage products, stock per color and size, coupons, offers and regional shipping prices'
    ]
  },
  {
    id: 'msc', title: 'MSC Documents System', category: 'Frontend • Offline Business PWA',
    description: 'Offline-first app for a marble contracting company to create quotations, invoices and measurement statements, with all data stored locally.',
    technologies: ['Angular 22', 'Service Worker', 'IndexedDB', 'jsPDF', 'Tailwind CSS 4'],
    features: [
      'Quotations, invoices and measurement statements stored in IndexedDB',
      'Arabic interface with generated English PDF documents (jsPDF + autoTable)',
      'Installable as a PWA and works fully offline',
      'Deployed on Vercel'
    ]
  },
  {
    id: 'ecommerce-api', title: 'E-Commerce Web API', category: 'Backend • ASP.NET Core (.NET 9)',
    githubUrl: 'https://github.com/mahhmoudkarem/E-CommerceWebAPI',
    description: 'A RESTful e-commerce backend built on Onion / Clean Architecture with secure access, caching and online payments.',
    technologies: ['ASP.NET Core (.NET 9)', 'EF Core', 'SQL Server', 'Redis', 'Stripe', 'AutoMapper', 'Swagger'],
    features: [
      'Domain, Services, Service Abstraction, Persistence, Presentation and Shared layers',
      'Repository, Unit of Work and Specification patterns',
      'ASP.NET Core Identity with JWT authentication',
      'Redis-backed customer baskets and Stripe payment intents for orders',
      'AutoMapper DTOs, pagination, filtering and sorting, Swagger docs'
    ]
  },
  {
    id: 'stone-websites', title: 'Black Rock & Emad Hassan Stone Craft', category: 'Frontend • Corporate Websites',
    liveUrl: 'https://emadhassan-eg.com', liveLabel: 'Visit emadhassan-eg.com',
    extraLinks: [{ label: 'Visit blackrock.host', url: 'https://blackrock.host' }],
    description: 'Server-side rendered websites for two marble and granite companies, live on custom domains (blackrock.host, emadhassan-eg.com).',
    technologies: ['Angular 22 SSR', 'Tailwind CSS 4', 'Vercel', 'Technical SEO'],
    features: [
      'SEO service for per-page meta tags, sitemap.xml and robots.txt',
      'Arabic/English language switching',
      'Image lightbox galleries for products and projects',
      'Google Search Console setup on custom domains'
    ]
  },
  {
    id: 'student-management', title: 'Student Management System', category: 'Backend • .NET Client/Server Desktop App',
    githubUrl: 'https://github.com/mahhmoudkarem/CS.312_4_200045706_Multithreading_Asynchronous-Network',
    description: 'Three programs in one layered solution: an admin desktop app, an async TCP administration server and a student client.',
    technologies: ['C#', '.NET 8', 'WinForms', 'ADO.NET', 'SQL Server', 'TCP sockets'],
    features: [
      'Shared Core, Services, Infrastructure and Network projects',
      'Async TCP server with multithreaded background tasks',
      'ADO.NET data access with no ORM and BCrypt password hashing',
      'PDF and Excel reports (QuestPDF, ClosedXML) and Serilog logging'
    ]
  }
];
