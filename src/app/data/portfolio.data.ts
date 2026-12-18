// Portfolio content aligned with Sanjeev Kumar's resume.
const withProtocol = (url: string) =>  /^(https?:|mailto:|tel:|\/|#)/i.test(url) ? url : `https://${url}`;
export const PROFILE = {
  name: 'Sanjeev Kumar',
  role: 'Full Stack .NET Team Lead | Senior .NET Developer',
  intro:
    'Full Stack .NET Developer and Team Lead with 7+ years of experience designing, developing and deploying enterprise applications using C#, ASP.NET Core, ASP.NET MVC, Angular and Microsoft SQL Server. Experienced in REST and SOAP APIs, microservices, RabbitMQ, Azure and AWS, with a track record of leading a 9-person engineering team and delivering compliance and e-learning platforms for international clients.',
  heroChips: ['C#', 'ASP.NET Core', 'Angular', 'SQL Server', 'RabbitMQ'],
  focusLine: 'Full Stack .NET Development | Team Leadership | Enterprise Applications',
  linkedin: withProtocol('https://www.linkedin.com/in/sanjeev-kumar-bb52773a0'),
  github: withProtocol('https://github.com/sanjeevnoida'),
  email: 'mailto:sanjeevkumar11may@gmail.com',
  resume: 'assets/Sanjeev_Kumar_Resume.pdf',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT = {
  heading: 'Building Reliable Enterprise Applications Through Full Stack .NET Engineering.',
  paragraphs: [
    'I am a Full Stack .NET Developer and Team Lead with 7+ years of professional experience building and maintaining enterprise applications for clients across India, the US and Europe.',
    'My experience spans backend development, database design, stored procedures, REST and SOAP API development, third-party integrations and frontend development using Angular and JavaScript.',
    'I have worked across compliance platforms, learning management systems, event management, retail payment solutions and movie-ticket booking systems.',
    'In my recent role, I led a cross-functional team of 9 engineers, planned design and code-review workflows, translated client requirements into technical solutions and contributed directly to complex backend modules.',
  ],
  stats: [
    { value: '7+ Years', label: 'Professional Experience' },
    { value: '9 Engineers', label: 'Team Leadership' },
    { value: '.NET', label: 'Full Stack Development' },
    { value: 'US & Europe', label: 'Client Delivery' },
  ],
};

export const SKILLS = [
  {
    title: 'Programming Languages',
    items: ['C#', 'TypeScript', 'JavaScript', 'SQL', 'Oracle PL/SQL'],
  },
  {
    title: 'Backend Development',
    items: ['ASP.NET Core', 'ASP.NET MVC', 'ASP.NET Web Forms', '.NET Core Web API', 'ADO.NET', 'Entity Framework', 'WCF', 'Microservices', 'Windows Services'],
  },
  {
    title: 'Frontend Development',
    items: ['Angular 13', 'Angular 14', 'Angular 18', 'Angular 19', 'HTML5', 'CSS3', 'jQuery', 'Razor'],
  },
  {
    title: 'Database Development',
    items: ['Microsoft SQL Server', 'SQL Server 2008 R2–2020', 'Oracle PL/SQL', 'Stored Procedures', 'Functions', 'Packages', 'Views', 'Database Design', 'SQL Query Optimization'],
  },
  {
    title: 'API & Integration',
    items: ['REST APIs', 'SOAP APIs', 'RabbitMQ', 'Third-Party API Integration', 'DocuSign API Integration'],
  },
  {
    title: 'Cloud, DevOps & Version Control',
    items: ['Microsoft Azure', 'AWS', 'Git', 'TFS', 'Bitbucket', 'SourceTree', 'GitLab', 'CI/CD', 'Jenkins', 'Azure DevOps'],
  },
  {
    title: 'Architecture & Delivery',
    items: ['N-Tier Architecture', 'Agile/Scrum', 'SDLC', 'Code Reviews', 'Team Leadership', 'Mentoring', 'Client Requirement Analysis', 'Performance Optimization'],
  },
  {
    title: 'Development Tools',
    items: ['Visual Studio', 'VS Code', 'Jira', 'Postman', 'SQL Server Management Studio', 'SAP Crystal Reports'],
  },
];

export interface Role {
  title: string;
  period?: string;
  description?: string;
}

export interface Job {
  company: string;
  meta: string;
  roles: Role[];
  tags?: string[];
}

export const EXPERIENCE: Job[] = [
  {
    company: 'Spirehubs Software Solutions',
    meta: 'January 2026 – 24 July 2026',
    roles: [
      {
        title: 'Full Stack .NET Team Lead',
        period: 'January 2026 – 24 July 2026',
        description: 'Led a team of 9 engineers developing KYCMatic and KYCMatic Plus for European clients. Architected and developed ASP.NET Core Web API backend services, worked with RabbitMQ messaging and Azure deployment, designed SQL Server 2020 schemas and stored procedures, and personally developed complex backend modules.',
      },
    ],
    tags: ['Angular 19', 'C#', '.NET Core', 'ASP.NET Core Web API', 'RabbitMQ', 'SQL Server 2020', 'Azure'],
  },
  {
    company: 'Bizgurukul Pvt. Ltd.',
    meta: 'June 2023 – December 2025',
    roles: [
      {
        title: 'Senior Software Developer',
        period: 'June 2023 – December 2025',
        description: 'Developed an LMS portal using ASP.NET Web Forms, C#, ADO.NET and .NET Core; built Web APIs for Android and iOS applications; developed UI modules; optimized SQL Server stored procedures and tables; resolved production issues and mentored team members through the SDLC.',
      },
    ],
    tags: ['ASP.NET Web Forms', 'C#', 'ADO.NET', '.NET Core', 'Web API', 'Entity Framework', 'SQL Server', 'jQuery', 'JavaScript', 'AWS'],
  },
  {
    company: 'Chetu Software Solutions',
    meta: 'March 2022 – June 2023',
    roles: [
      {
        title: 'Software Developer',
        period: 'March 2022 – June 2023',
        description: 'Delivered an event management and customer engagement portal for Nsightlive and a retail chain and card payment system for Paradigm. Developed ASP.NET Core and MVC applications, Web APIs, frontend interfaces and SQL Server database objects.',
      },
    ],
    tags: ['ASP.NET Core', 'ASP.NET MVC', 'C#', 'Web API', 'SQL Server', 'Angular 14', 'jQuery', 'JavaScript'],
  },
  {
    company: 'Big Tree Entertainment Pvt. Ltd. (BookMyShow)',
    meta: 'December 2019 – March 2021',
    roles: [
      {
        title: 'Software Developer',
        period: 'December 2019 – March 2021',
        description: 'Built and supported Vista, a movie-ticket booking system, developing REST APIs with .NET Core and an Angular frontend. Designed SQL Server 2014 stored procedures and tables for seat allocation and booking workflows and contributed to microservices-based API development.',
      },
    ],
    tags: ['.NET Core', 'C#', 'REST API', 'Angular', 'SQL Server 2014', 'Microservices'],
  },
  {
    company: 'Hotspot Sales and Solutions Pvt. Ltd.',
    meta: 'February 2017 – September 2018',
    roles: [
      {
        title: 'Software Developer (Executive)',
        period: 'February 2017 – September 2018',
        description: 'Developed the Hotspot and ETP mobile sales and booking platform using ASP.NET MVC, C#, Razor and SQL Server. Built REST APIs supporting mobile phone sales, booking and dispatch operations and maintained stored procedures and database tables.',
      },
    ],
    tags: ['ASP.NET MVC', 'C#', 'Razor', 'REST API', 'SQL Server'],
  },
];

export interface Project {
  no: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  listTitle: string;
  items: string[];
  tags: string[];
}

export const PROJECTS: Project[] = [
  {
    no: '01',
    title: 'KYCMatic / KYCMatic Plus',
    subtitle: 'Professional Project · Compliance Platform · Diligex',
    badge: 'Team Lead',
    description: 'A multi-portal compliance-services platform for European businesses. Led a 9-person engineering team through design, development and Azure deployment while contributing to complex backend modules and SQL Server database design.',
    listTitle: 'Key Responsibilities',
    items: [
      'Led a team of 9 engineers and coordinated design and code-review workflows',
      'Developed backend services using C# and ASP.NET Core Web API',
      'Worked on RabbitMQ messaging and REST API-based services',
      'Designed SQL Server 2020 schemas and stored procedures for compliance workflows',
      'Translated client requirements into technical specifications',
      'Contributed to Azure deployment and delivery for the Diligex client engagement',
    ],
    tags: ['Angular 19', 'C#', '.NET Core', 'REST API', 'RabbitMQ', 'SQL Server 2020', 'Azure'],
  },
  {
    no: '02',
    title: 'Learning Management System (LMS)',
    subtitle: 'Professional Project · Education & Technology · Bizgurukul',
    badge: 'Professional Project',
    description: 'A learning management platform delivering multiple course types to subscribers, with a .NET Core Web API layer supporting companion Android and iOS mobile applications.',
    listTitle: 'Key Contributions',
    items: [
      'Developed LMS modules using ASP.NET Web Forms, C# and ADO.NET',
      'Built .NET Core Web APIs for Android and iOS applications',
      'Developed interfaces using HTML5, CSS3, jQuery and JavaScript',
      'Worked with Entity Framework and MVC design patterns',
      'Created and optimized SQL Server stored procedures and tables',
      'Resolved production issues and supported the full SDLC',
    ],
    tags: ['ASP.NET Web Forms', '.NET Core', 'C#', 'ADO.NET', 'REST API', 'SQL Server', 'jQuery'],
  },
  {
    no: '03',
    title: 'Nsightlive – Event Management Portal',
    subtitle: 'Professional Project · US Client · Chetu',
    badge: 'Professional Project',
    description: 'An event management and customer engagement portal developed for the US-based client Nsightlive using ASP.NET Core and MVC.',
    listTitle: 'Key Contributions',
    items: [
      'Developed APIs for event generation and customer management',
      'Worked on ASP.NET Core and MVC application modules',
      'Designed and maintained SQL Server procedures, functions, views and tables',
      'Developed frontend functionality using jQuery and JavaScript',
    ],
    tags: ['ASP.NET Core', 'ASP.NET MVC', 'C#', 'Web API', 'SQL Server', 'jQuery', 'JavaScript'],
  },
  {
    no: '04',
    title: 'Paradigm – Retail Chain & Card Payment System',
    subtitle: 'Professional Project · US Client · Chetu',
    badge: 'Professional Project',
    description: 'A retail chain and card payment system for the US-based client Paradigm, including gift card issuance and consumption reporting.',
    listTitle: 'Key Contributions',
    items: [
      'Developed application functionality using ASP.NET Core, Web API and C#',
      'Worked on gift card issuance and consumption reporting',
      'Designed and maintained SQL Server procedures, functions, views and tables',
      'Developed frontend interfaces using Angular 14, jQuery and JavaScript',
    ],
    tags: ['ASP.NET Core', 'C#', 'Web API', 'SQL Server', 'Angular 14', 'jQuery'],
  },
  {
    no: '05',
    title: 'Vista – Movie Ticket Booking System',
    subtitle: 'Professional Project · BookMyShow',
    badge: 'Professional Project',
    description: 'A movie-ticket booking system supported by .NET Core REST APIs and an Angular frontend, with database workflows for seat allocation and bookings.',
    listTitle: 'Key Contributions',
    items: [
      'Built and supported REST APIs using .NET Core',
      'Developed frontend functionality using Angular',
      'Designed SQL Server 2014 stored procedures and tables',
      'Contributed to seat allocation and booking workflows',
      'Worked on microservices-based API development',
    ],
    tags: ['.NET Core', 'C#', 'REST API', 'Angular', 'SQL Server 2014', 'Microservices'],
  },
  {
    no: '06',
    title: 'Hotspot & ETP – Mobile Sales and Booking Platform',
    subtitle: 'Professional Project · Hotspot Sales and Solutions',
    badge: 'Professional Project',
    description: 'A mobile sales and booking platform supporting mobile phone sales, booking and dispatch operations.',
    listTitle: 'Key Contributions',
    items: [
      'Developed application modules using ASP.NET MVC, C# and Razor',
      'Built REST APIs for sales, booking and dispatch operations',
      'Created and maintained SQL Server stored procedures and database tables',
    ],
    tags: ['ASP.NET MVC', 'C#', 'Razor', 'REST API', 'SQL Server'],
  },
];

export interface Achievement {
  from: string;
  to: string;
  title: string;
  description: string;
  tags: string[];
}

export const ACHIEVEMENT_FEATURED: Achievement = {
  from: '9',
  to: 'Engineers',
  title: 'Engineering Team Leadership',
  description: 'Led a cross-functional team of 9 engineers delivering KYCMatic and KYCMatic Plus for European clients. Coordinated design workflow and code reviews, translated client requirements into technical specifications and personally developed complex backend modules.',
  tags: ['Team Leadership', 'Code Reviews', 'Backend Development', 'Client Delivery'],
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    from: 'Full',
    to: 'Stack',
    title: 'End-to-End Application Development',
    description: 'Contributed across backend services, database development and user-interface implementation on enterprise applications in compliance, e-learning, event management, retail and ticketing domains.',
    tags: ['C#', 'ASP.NET', 'Angular', 'SQL Server'],
  },
  {
    from: 'API',
    to: 'Integration',
    title: 'Enterprise API & Messaging Integration',
    description: 'Developed and consumed REST APIs and worked with SOAP services, RabbitMQ messaging and third-party API integrations as part of enterprise application delivery.',
    tags: ['REST API', 'SOAP API', 'RabbitMQ', 'Third-Party Integration'],
  },
];

export const EDUCATION = [
  {
    school: 'HIET Engineering College',
    degree: 'BTech, Computer Science',
    place: 'Ghaziabad, India · 2012',
  },
  {
    school: 'ASIC',
    degree: 'Class XII',
    place: 'Mawana, Meerut, India · 2006',
  },
  {
    school: 'BMJIC',
    degree: 'Class X',
    place: 'Sanota, Mawana, India · 2004',
  },
];

export const CERTIFICATIONS = [
  'MCP – Microsoft Certified Professional in C#',
  'MCP – Microsoft Certified Professional in SQL Server',
  'AWS – Associate Level',
];

export const FOOTER_LINKS = {
  col1: [
    { label: 'Home', href: '#home' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Certifications', href: '#certifications' },
  ],
  col2: [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
};
