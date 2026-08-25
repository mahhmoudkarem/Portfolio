export const profile = {
  name: 'Mahmoud Karem Mahmoud',
  title: 'Full-Stack Developer',
  subtitle: 'Angular & ASP.NET Core',
  location: 'Cairo, Egypt',
  email: 'mahmoudmahmoudkarem8@gmail.com',
  phone: '01554889771',
  linkedin: 'mahmoud-karem',
  github: 'mahhmoudkarem',
  summary: 'Full-Stack Developer with practical experience in ASP.NET Core, Angular, and ABP Framework. Skilled in designing and developing RESTful APIs, MVC, Single Page Applications (SPAs), Clean Architecture, Entity Framework Core, SQL Server, Redis, JWT Authentication, and Git. Passionate about building scalable, maintainable, and high-performance web applications.'
};

export const skillGroups = [
  { title: 'Programming Languages', icon: '⌘', skills: ['C#', 'C++', 'JavaScript (ES6+)', 'TypeScript'] },
  { title: 'Backend Development', icon: '▣', skills: ['ASP.NET Core', '.NET', 'Web API', 'ABP Framework', 'Entity Framework Core', 'LINQ', 'SQL Server', 'RESTful APIs'] },
  { title: 'Frontend Development', icon: '◈', skills: ['Angular', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'SCSS', 'RxJS'] },
  { title: 'Architecture & Patterns', icon: '◇', skills: ['Clean Architecture', 'Repository Pattern', 'Specification Pattern', 'SOLID Principles', 'MVC'] },
  { title: 'Security & Authentication', icon: '⌁', skills: ['JWT Authentication', 'ASP.NET Core Identity', 'RBAC', 'OAuth'] },
  { title: 'Caching & Performance', icon: '◌', skills: ['Redis', 'Pagination', 'Filtering', 'Caching Strategies'] },
  { title: 'Tools & Version Control', icon: '⚙', skills: ['Visual Studio', 'VS Code', 'Git', 'GitHub', 'Postman', 'Swagger', 'Figma', 'Adobe XD'] }
];

export const experience = {
  role: 'Fullstack Trainee', company: 'Route Academy', date: '09/2024', location: 'Cairo, Egypt',
  bullets: ['Developed full-stack web applications using Angular and ASP.NET Core.', 'Built and consumed RESTful APIs.', 'Applied Clean Architecture and SOLID principles.']
};

export const education = { degree: 'Bachelor of Computer Science', institution: 'Misr University for Science and Technology', date: '09/2023 – 07/2027', location: 'Giza, Egypt' };

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Intermediate (B1)' }
];

export interface Project {
  id: string; title: string; category: string; description: string; technologies: string[]; features: string[]; featured?: boolean; githubUrl?: string; liveUrl?: string; liveLabel?: string;
}

export const projects: Project[] = [
  {
    id: 'ecommerce-api', title: 'E-Commerce Web API', category: 'Backend • ASP.NET Core / .NET', featured: true, githubUrl: 'https://github.com/mahhmoudkarem/E-CommerceWebAPI.git',
    description: 'A scalable RESTful E-Commerce Web API built around maintainable backend architecture, secure access, efficient data retrieval and performance-focused services.',
    technologies: ['ASP.NET Core', '.NET', 'Clean Architecture', 'EF Core', 'SQL Server', 'Redis', 'JWT', 'ASP.NET Core Identity'],
    features: ['Repository & Specification patterns', 'JWT authentication and Identity', 'Redis caching', 'Pagination, filtering and sorting', 'Entity Framework Core with SQL Server']
  },
  {
    id: 'gym-management', title: 'Gym Management System', category: 'Backend • ASP.NET MVC', githubUrl: 'https://github.com/mahhmoudkarem/Gym-Management-System.git',
    description: 'A web-based management system for handling members, trainers and subscriptions with role-based access and a maintainable MVC structure.',
    technologies: ['ASP.NET MVC', 'Entity Framework', 'SQL Server', 'MVC', 'SOLID'],
    features: ['CRUD operations', 'Member, trainer and subscription management', 'Admin/User authorization', 'Entity Framework data operations', 'MVC architecture']
  },
  {
    id: 'ecommerce-angular', title: 'E-Commerce App', category: 'Frontend • Angular SPA', featured: true, githubUrl: 'https://github.com/mahhmoudkarem/E-Commerce.git', liveUrl: 'https://e-commerce-pi-hazel.vercel.app/#/login', liveLabel: 'Live Demo',
    description: 'A fully responsive Angular Single Page Application integrated with ASP.NET Core REST APIs, featuring authentication, role-based access, responsive UI and SSR.',
    technologies: ['Angular', 'TypeScript', 'ASP.NET Core', 'Tailwind CSS', 'SCSS', 'Angular Universal', 'RxJS'],
    features: ['RESTful API integration', 'Authentication & authorization', 'Role-based access control', 'Angular Routing', 'Responsive UI', 'Server-Side Rendering for SEO and performance']
  },
  {
    id: 'contact-management', title: 'Contact Management System', category: 'Frontend • Angular + JSON Server', githubUrl: 'https://github.com/mahhmoudkarem/Contact-Management-System.git', liveUrl: 'https://drive.google.com/file/d/1DCB9uoPDTPdlsvcobcEU61NJK7NmPeDm/view?usp=sharing', liveLabel: 'View Demo',
    description: 'A responsive contact management application with full CRUD workflows, reactive forms, validation, routing and authentication.',
    technologies: ['Angular', 'JSON Server', 'Reactive Forms', 'SCSS'],
    features: ['Full CRUD functionality', 'Reactive forms and validation', 'Role-based access control', 'Authentication', 'Angular Routing and data binding']
  },
  {
    id: 'social-media-app', title: 'Social Media App', category: 'Frontend / Full-Stack', featured: true,
    description: 'A social media application showcasing a modern authenticated web experience and interactive application flow.',
    technologies: ['Angular'],
    features: ['Authentication flow', 'Responsive application UI', 'Interactive social features'],
    githubUrl: 'https://github.com/mahhmoudkarem/Social-Media-App.git',
    liveUrl: 'https://socila-media-app-topaz.vercel.app/login',
    liveLabel: 'Live Demo'
  },
  {
    id: 'store-app', title: 'Store App', category: 'Frontend • E-Commerce',
    description: 'A modern store interface focused on presenting products and a smooth shopping experience.',
    technologies: ['Angular'],
    features: ['Responsive store interface', 'Product-focused UI', 'Authentication flow'],
    githubUrl: 'https://github.com/mahhmoudkarem/Store.git',
    liveUrl: 'https://fashion-app-psi.vercel.app/#/login',
    liveLabel: 'Live Demo'
  }
];
