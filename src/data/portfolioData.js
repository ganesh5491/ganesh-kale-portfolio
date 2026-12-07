import trekkingImg from '../assets/project-trekking.png';
import mrugayaImg from '../assets/project-mrugaya.png';
import villaImg from '../assets/project-villa.png';
import villaVideo from '../assets/villa-video.mp4';
import aevoraImg from '../assets/project-aevora.png';
import linimarsImg from '../assets/project-linimars.png';
import crmImg from '../assets/project-crm.png';
import royalRoyceImg from '../assets/project-royal-royce.png';
import zelixImg from '../assets/project-zelix.png';
import cybaemCrmImg from '../assets/cybaem-crm.jpg';
import cybaemHelpdeskImg from '../assets/cybaem-helpdesk.jpg';
import cybaemAiRxImg from '../assets/cybaem-ai-prescription.svg';
import cybaemLicenseImg from '../assets/cybaem-license.svg';
import cdacParamShavakImg from '../assets/cdac-param-shavak.svg';
import nakshikarsImg from '../assets/cybaem-nakshikars.jpg';
import dreamlandImg from '../assets/project-dreamland.jpg';

export const personalInfo = {
  name: "Ganesh Kale",
  role: "Full Stack Developer",
  email: "ganeshkale030303@gmail.com",
  phone: "9028441589",
  phoneFormatted: "+91 90284 41589",
  location: "Pune, Maharashtra, India",
  availability: "Available for work",
  yearsExperience: "2+",
  websitesDelivered: "10+",
  happyClients: "5+",
  clientSatisfaction: "100%",
  heroHeadline: "I build modern websites that create real impact.",
  heroSubtitle: "Full Stack Developer focused on building high-performing, scalable and visually stunning websites and web applications using React, Next.js, Node.js, PHP and more.",
  aboutHeadline: "Full Stack Developer who turns ideas into digital experiences.",
  aboutBio: "I'm Ganesh Kale, a Full Stack Developer with a strong focus on website development, web applications and business solutions. I enjoy creating clean, modern and user-friendly websites that help businesses grow online.",
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    email: "mailto:ganeshkale030303@gmail.com"
  }
};

export const experienceSummary = {
  title: "2+ Years in Software Development",
  badge: "Full Stack Development",
  period: "2+ Years Experience",
  summary: "2+ years of hands-on experience engineering high-performance web applications, business portals, CRM, and LMS platforms. Specialized in building scalable, production-ready solutions using React, Next.js, Node.js, and MySQL with clean architecture.",
  highlights: [
    "Full-stack development of web apps, CRM, LMS, and client portals",
    "Modern frontend UI with React, Next.js, and Tailwind CSS",
    "Scalable backend APIs and database modeling with Node.js & MySQL",
    "Focus on performance optimization, clean code, and client delivery"
  ],
  skills: [
    "React",
    "Next.js",
    "Node.js",
    "MySQL",
    "Tailwind CSS",
    "REST APIs"
  ]
};

export const workExperience = [
  {
    id: "combined-experience",
    role: "2+ Years in Software Development",
    period: "2+ Years Experience",
    icon: "code",
    color: "blue",
    summary: experienceSummary.summary,
    skills: experienceSummary.skills
  }
];

export const projectCategories = [
  "All",
  "Business Websites",
  "E-Commerce",
  "Web Applications",
  "Enterprise",
  "Personal"
];

export const projectsList = [
  {
    id: "villa-horizon",
    title: "Villa Horizon",
    subtitle: "Architectural Residence",
    badge: "Featured • Architecture",
    badgeColor: "bg-blue-600 text-white shadow-xs",
    category: "Business Websites",
    description: "Framing nature through floor-to-ceiling glass. An architectural estate tour with interactive scroll storytelling, floor plans, and modern luxury aesthetics.",
    image: villaImg,
    video: villaVideo,
    tags: ["React", "Next.js", "Interactive UI", "Video Tour", "Vercel"],
    liveUrl: "https://scroll-villa.vercel.app/",
    featured: true
  },
  {
    id: "nakshikars-studio",
    title: "Nakshikar's Studio",
    subtitle: "Creative Atelier • Paintings, Murals & Bespoke Art",
    badge: "Cybaem Tech • Business Website",
    badgeColor: "bg-amber-50 text-amber-800 border border-amber-200",
    category: "Business Websites",
    company: "Cybaem Tech Pvt. Ltd.",
    description: "A creative atelier website crafting paintings, murals, sculptures, signages, branding, and digital design for homes, hotels, corporates, and cultural spaces.",
    image: nakshikarsImg,
    tags: ["React", "Tailwind CSS", "Responsive UI", "Business Website"],
    liveUrl: "https://nakshikars-studio.netlify.app/",
    featured: true
  },
  {
    id: "dreamland-properties",
    title: "Dreamland Properties",
    subtitle: "Premium Living in Satara • Real Estate",
    badge: "Real Estate",
    badgeColor: "bg-amber-50 text-amber-800 border border-amber-200",
    category: "Business Websites",
    description: "Thoughtfully planned residential spaces in Satara, where modern living meets a peaceful tomorrow. Features project showcases, insights, and interactive inquiry workflows.",
    image: dreamlandImg,
    tags: ["React", "Tailwind CSS", "Real Estate", "Netlify"],
    liveUrl: "https://dreamlandproperty.netlify.app/",
    featured: true
  },
  {
    id: "aevora-blue",
    title: "Aevora",
    subtitle: "Fine Properties & Architectural Residences | Pune",
    badge: "Featured • Real Estate",
    badgeColor: "bg-blue-600 text-white shadow-xs",
    category: "Business Websites",
    description: "Discover curated luxury penthouses, private villas, and bespoke riverfront residences across Pune with modern architectural layout.",
    image: aevoraImg,
    tags: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    liveUrl: "https://aevora-blue.vercel.app/",
    featured: true
  },
  {
    id: "royal-royce",
    title: "Royal Royce",
    subtitle: "Detailing Atelier • The Art of Preservation",
    badge: "Luxury Auto & Atelier",
    badgeColor: "bg-amber-950/80 text-amber-300 border border-amber-600/40",
    category: "Business Websites",
    description: "A private detailing atelier for the world's most coveted automobiles. High-end automotive studio showcase with consultation booking, cinema gallery, and bespoke service packages.",
    image: royalRoyceImg,
    tags: ["React", "Node.js", "Tailwind CSS", "Netlify"],
    liveUrl: "https://royalroycee.netlify.app/"
  },
  {
    id: "zelix-store",
    title: "ZELIX",
    subtitle: "The Social Hour • Luxury Fashion",
    badge: "Shopify Store",
    badgeColor: "bg-rose-950/80 text-rose-300 border border-rose-500/40",
    category: "E-Commerce",
    description: "Bespoke luxury fashion and evening couture boutique built on Shopify. Features seasonal lookbooks, collections showcase, currency conversion, and optimized checkout.",
    image: zelixImg,
    tags: ["Shopify", "Liquid", "E-Commerce", "Custom Theme"],
    liveUrl: "https://ibtfjc-04.myshopify.com/"
  },
  {
    id: "mrugaya-jewellery",
    title: "Mrugaya Jewellery",
    subtitle: "Exclusive Handcrafted Jewellery",
    badge: "E-Commerce",
    badgeColor: "bg-amber-50 text-amber-700 border border-amber-200",
    category: "E-Commerce",
    description: "Discover luxury jewellery at Mrugaya Jewellery. Curated collection of handcrafted gold, silver and bespoke bridal designs.",
    image: mrugayaImg,
    tags: ["React", "E-Commerce", "Tailwind CSS", "Netlify"],
    liveUrl: "https://mrugayajewellery.netlify.app/"
  },
  {
    id: "trekking-maharashtra",
    title: "Maharashtra Trekking Company",
    subtitle: "Book Sahyadri Treks via WhatsApp",
    badge: "Booking & Travel",
    badgeColor: "bg-emerald-50 text-emerald-600 border border-emerald-200",
    category: "Business Websites",
    description: "Book Sahyadri fort treks, valley trails and peak climbs in Maharashtra. Instant WhatsApp booking integration with modern UI — no forms.",
    image: trekkingImg,
    tags: ["React", "Tailwind CSS", "WhatsApp API", "Netlify"],
    liveUrl: "https://trekkinggk-company.netlify.app/"
  },
  {
    id: "cybaem-crm-sales",
    title: "CRM & Sales Management System",
    subtitle: "Java / Spring Boot / React / SQL",
    badge: "Cybaem Tech • Enterprise",
    badgeColor: "bg-blue-50 text-blue-700 border border-blue-200",
    category: "Enterprise",
    company: "Cybaem Tech Pvt. Ltd.",
    description: "Developed CRM functionality for managing leads, sales pipelines, customer information, and business dashboards.",
    image: cybaemCrmImg,
    tags: ["Java", "Spring Boot", "React", "SQL"],
    featured: true
  },
  {
    id: "cybaem-helpdesk",
    title: "Helpdesk Management System",
    subtitle: "Full Stack Development",
    badge: "Cybaem Tech • Enterprise",
    badgeColor: "bg-indigo-50 text-indigo-700 border border-indigo-200",
    category: "Enterprise",
    company: "Cybaem Tech Pvt. Ltd.",
    description: "Worked on a support management application for handling service requests, ticket workflows, and issue tracking.",
    image: cybaemHelpdeskImg,
    tags: ["Full Stack", "REST APIs", "Ticket Workflows", "RBAC"],
    featured: true
  },
  {
    id: "cybaem-ai-prescription",
    title: "AI Prescription Scanner",
    subtitle: "React Native / FastAPI / Gemini AI",
    badge: "Cybaem Tech • AI & Mobile",
    badgeColor: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    category: "Enterprise",
    company: "Cybaem Tech Pvt. Ltd.",
    description: "Built an AI-powered application to extract prescription information from medical document images.",
    image: cybaemAiRxImg,
    tags: ["React Native", "FastAPI", "Gemini AI", "OCR"],
    liveUrl: "https://prescription-scanner-beige.vercel.app/",
    featured: true
  },
  {
    id: "cybaem-license",
    title: "License Management System",
    subtitle: "Full Stack Development",
    badge: "Cybaem Tech • Enterprise",
    badgeColor: "bg-purple-50 text-purple-700 border border-purple-200",
    category: "Enterprise",
    company: "Cybaem Tech Pvt. Ltd.",
    description: "A centralized system to manage software licenses, track license allocation, and monitor validity and expiration dates. Simplifies license administration, improves visibility, and ensures efficient license management.",
    image: cybaemLicenseImg,
    tags: ["Full Stack", "License Tracking", "Allocation", "Expiration Alerts"],
    featured: true
  },
  {
    id: "cdac-param-shavak",
    title: "Param Shavak Sales Portal",
    subtitle: "MongoDB / Express.js / React.js / Node.js",
    badge: "C-DAC • MERN Stack",
    badgeColor: "bg-blue-50 text-blue-700 border border-blue-200",
    category: "Web Applications",
    company: "Centre for Development of Advanced Computing (C-DAC)",
    description: "Developed the Param Shavak Sales Portal using the MERN stack to support online product sales, multi-variant management, JWT authentication, and automated order notifications.",
    image: cdacParamShavakImg,
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
    featured: true
  }
];

export const servicesList = [
  {
    id: "business-websites",
    title: "Business Websites",
    description: "Modern, responsive and SEO-friendly websites for businesses and brands.",
    icon: "globe",
    color: "blue"
  },
  {
    id: "web-applications",
    title: "Web Applications",
    description: "Custom web applications with powerful features and clean UI/UX.",
    icon: "layers",
    color: "indigo"
  },
  {
    id: "crm-erp-solutions",
    title: "CRM & ERP Solutions",
    description: "Custom enterprise CRM & ERP platforms with workflow automation, dashboards, and role management.",
    icon: "database",
    color: "emerald"
  }
];

export const techStackCategories = [
  "All",
  "Languages",
  "Frameworks & Tech",
  "Databases",
  "API & Security",
  "DevOps & Cloud",
  "Testing & Tools",
  "Core Concepts"
];

export const techStackGrouped = [
  {
    category: "Languages",
    title: "Programming Languages",
    description: "Core languages for system development, data scripts, and high-performance web platforms.",
    skills: ["Java", "Python", "JavaScript"]
  },
  {
    category: "Frameworks & Tech",
    title: "Frameworks & Technologies",
    description: "Modern full-stack frameworks and runtimes for building resilient applications.",
    skills: ["Spring Boot", "React.js", "Node.js", "Express.js"]
  },
  {
    category: "Databases",
    title: "Databases & Storage",
    description: "Relational SQL and distributed NoSQL databases with caching layers.",
    skills: ["MySQL", "PostgreSQL", "Microsoft SQL Server", "MongoDB", "Redis"]
  },
  {
    category: "API & Security",
    title: "API & Security",
    description: "Standards and authentication protocols for secure, enterprise-grade data transactions.",
    skills: ["RESTful API Design", "API Integration", "JWT", "OAuth 2.0", "RBAC", "Exception Handling"]
  },
  {
    category: "DevOps & Cloud",
    title: "DevOps, Cloud & Deployment",
    description: "Containerization, cloud infrastructure, and automated deployment workflows.",
    skills: ["Docker", "Git", "GitHub", "AWS (EC2, IAM, RDS, S3)", "cPanel", "CI/CD"]
  },
  {
    category: "Testing & Tools",
    title: "Testing & Development Tools",
    description: "Developer tooling, API documentation, testing, and modern AI accelerators.",
    skills: ["Postman", "Swagger", "VS Code", "Android Studio", "Antigravity", "OpenAI Codex"]
  },
  {
    category: "Core Concepts",
    title: "Core Concepts",
    description: "Foundational software engineering principles, architecture, and methodologies.",
    skills: ["OOP", "Data Structures & Algorithms", "DBMS", "System Design", "Agile Development"]
  }
];

export const allTechnologies = [
  // Languages
  { name: "Java", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "JavaScript", category: "Languages" },

  // Frameworks & Technologies
  { name: "Spring Boot", category: "Frameworks & Tech" },
  { name: "React.js", category: "Frameworks & Tech" },
  { name: "Node.js", category: "Frameworks & Tech" },
  { name: "Express.js", category: "Frameworks & Tech" },

  // Databases
  { name: "MySQL", category: "Databases" },
  { name: "PostgreSQL", category: "Databases" },
  { name: "Microsoft SQL Server", category: "Databases" },
  { name: "MongoDB", category: "Databases" },
  { name: "Redis", category: "Databases" },

  // API & Security
  { name: "RESTful API Design", category: "API & Security" },
  { name: "API Integration", category: "API & Security" },
  { name: "JWT", category: "API & Security" },
  { name: "OAuth 2.0", category: "API & Security" },
  { name: "RBAC", category: "API & Security" },
  { name: "Exception Handling", category: "API & Security" },

  // DevOps, Cloud & Deployment
  { name: "Docker", category: "DevOps & Cloud" },
  { name: "Git", category: "DevOps & Cloud" },
  { name: "GitHub", category: "DevOps & Cloud" },
  { name: "AWS (EC2, IAM, RDS, S3)", category: "DevOps & Cloud" },
  { name: "cPanel", category: "DevOps & Cloud" },
  { name: "CI/CD", category: "DevOps & Cloud" },

  // Testing & Development Tools
  { name: "Postman", category: "Testing & Tools" },
  { name: "Swagger", category: "Testing & Tools" },
  { name: "VS Code", category: "Testing & Tools" },
  { name: "Android Studio", category: "Testing & Tools" },
  { name: "Antigravity", category: "Testing & Tools" },
  { name: "OpenAI Codex", category: "Testing & Tools" },

  // Core Concepts
  { name: "OOP", category: "Core Concepts" },
  { name: "Data Structures & Algorithms", category: "Core Concepts" },
  { name: "DBMS", category: "Core Concepts" },
  { name: "System Design", category: "Core Concepts" },
  { name: "Agile Development", category: "Core Concepts" }
];

export const processSteps = [
  {
    step: "01",
    title: "Understand Requirements",
    description: "Discuss goals, target audience and key features.",
    icon: "clipboard-list"
  },
  {
    step: "02",
    title: "Design & Plan",
    description: "Create UI/UX design and technical architecture.",
    icon: "layout"
  },
  {
    step: "03",
    title: "Development",
    description: "Build using modern technologies with clean and scalable code.",
    icon: "code"
  },
  {
    step: "04",
    title: "Testing & Deployment",
    description: "Test for performance, SEO and deploy to live server.",
    icon: "rocket"
  }
];

export const testimonials = [
  {
    id: 1,
    quote: "Ganesh built an intuitive trekking booking platform with instant WhatsApp integration. Our booking conversions increased significantly and user feedback has been tremendous.",
    author: "Founder & Director",
    company: "Maharashtra Trekking Company",
    rating: 5
  },
  {
    id: 2,
    quote: "Working with Ganesh was a seamless experience. He delivered a stunning, high-converting luxury jewellery platform ahead of schedule.",
    author: "Founder & Director",
    company: "Mrugaya Jewellery",
    rating: 5
  },
  {
    id: 3,
    quote: "Exceptional technical skills and great attention to modern architectural aesthetics. The interactive estate walkthrough runs smoothly with outstanding performance.",
    author: "Creative Director",
    company: "Villa Horizon",
    rating: 5
  }
];

export const resumeDetails = {
  summary: "Results-driven Full Stack Developer focused on building high-performing, scalable and visually stunning websites and web applications using React, Next.js, Node.js, PHP, and modern tools.",
  education: [
    {
      degree: "Bachelor of Engineering in Computer Science",
      institution: "Pune University",
      period: "2020 - 2024",
      grade: "First Class with Distinction"
    }
  ],
  certifications: [
    "Meta Front-End Developer Professional Certificate",
    "Full Stack Web Development - Modern JavaScript & React",
    "AWS Certified Cloud Practitioner - Foundational"
  ]
};

export const experiences = [
  {
    id: "cybaem-tech",
    company: "Cybaem Tech Pvt. Ltd.",
    role: "Full Stack Developer",
    period: "August 2025 – Present",
    location: "Pune, India",
    type: "Full-Time",
    highlights: [
      "Developed and maintained production-grade applications using Java, Spring Boot, React.js, Node.js, Express.js, and relational and NoSQL databases.",
      "Designed and integrated secure RESTful APIs with JWT authentication, Role-Based Access Control (RBAC), input validation, and exception handling.",
      "Implemented backend business logic and database integrations using Spring Boot, Node.js, MySQL, PostgreSQL, and MongoDB.",
      "Improved application performance by approximately 45% through SQL query optimization, server-side pagination, and persistence-layer improvements.",
      "Containerized applications using Docker and implemented CI/CD pipelines to streamline build, testing, and deployment workflows.",
      "Worked with AWS EC2, S3, and RDS for application deployment, file storage, and database management.",
      "Collaborated in Agile development processes, code reviews, debugging, and technical discussions to deliver reliable software solutions."
    ],
    skills: [
      "Java",
      "Spring Boot",
      "React.js",
      "Node.js",
      "Express.js",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Docker",
      "AWS",
      "Git",
      "REST APIs"
    ]
  },
  {
    id: "cdac-pune",
    company: "Centre for Development of Advanced Computing (C-DAC)",
    role: "Full Stack Developer Intern",
    period: "March 2024 – June 2024",
    location: "Pune, India",
    type: "Internship",
    highlights: [
      "Developed the Param Shavak Sales Portal using the MERN stack to support online product sales and management of multiple product variants.",
      "Built backend services using Node.js and Express.js, implementing REST APIs, business logic, and database operations.",
      "Developed responsive user interfaces using React.js and integrated frontend components with backend APIs.",
      "Implemented JWT-based authentication and protected application resources to improve security and access control.",
      "Automated email notifications and order-processing workflows, reducing manual operational effort by approximately 50%."
    ],
    skills: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
      "REST APIs",
      "JWT"
    ]
  }
];

export const skillCategories = [
  {
    title: "Frontend",
    skills: [{ name: "React" }, { name: "Next.js" }, { name: "Tailwind CSS" }, { name: "JavaScript" }, { name: "HTML/CSS" }]
  },
  {
    title: "Backend & DB",
    skills: [{ name: "Node.js" }, { name: "PHP" }, { name: "MySQL" }, { name: "MongoDB" }, { name: "Spring Boot" }]
  },
  {
    title: "Tools & Cloud",
    skills: [{ name: "Git" }, { name: "Docker" }, { name: "Figma" }, { name: "AWS" }, { name: "Postman" }]
  }
];
