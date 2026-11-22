export type ProjectCategory =
  | "Security"
  | "Automation"
  | "Full-Stack";

export type ProjectStatus =
  | "Live"
  | "In Development"
  | "Case Study";

export interface Project {
  slug: string;
  title: string;
  shortTitle?: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;

  technologies: string[];

  year: string;

  featured?: boolean;

  overview: string;

  problem: string;

  approach: string[];

  architecture: string[];

  security: string[];

  outcomes: string[];

  github?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
    {
    slug: "global-commerce-platform",
  
    title: "Global Commerce Platform",
    
    liveUrl: "https://infiovate.onrender.com",
   
    description:
      "A production-oriented ecommerce platform built from the ground up with a React frontend, Node.js backend, MongoDB, dynamic content management, product infrastructure, and a security-conscious API architecture.",
  
    category: "Full-Stack",
  
    status: "In Development",
  
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "REST APIs",
    ],
  
    year: "2026",
  
    featured: true,
  
    overview:
      "A full-stack ecommerce platform engineered for a real-world business, combining product management, dynamic content architecture, category and hub systems, media management, authentication, API-driven workflows, SEO infrastructure, and a responsive React storefront.",
  
    problem:
      "Building an ecommerce platform for a real business requires much more than displaying products and processing orders. The system needs a flexible product architecture, reliable APIs, dynamic content management, secure authentication, media handling, search and filtering, SEO capabilities, and an administrative workflow that can evolve as the business grows.",
  
    approach: [
      "Design the platform around clear product, category, content, and user domains.",
      "Separate the React storefront from backend business logic through a REST API.",
      "Build reusable frontend components and a consistent design system.",
      "Create a dynamic page builder instead of hardcoding every marketing page.",
      "Design product and category schemas around the platform's business requirements.",
      "Build reusable media management infrastructure for product and content assets.",
      "Treat authentication, authorization, validation, and API security as first-class concerns.",
      "Design the platform so new products, categories, hubs, and content can be added without restructuring the application.",
    ],
  
    architecture: [
      "React storefront",
      "Express REST API",
      "Node.js backend",
      "MongoDB persistence",
      "Dynamic page builder",
      "Product and category management",
      "Media management system",
      "Reusable component architecture",
    ],
  
    security: [
      "Authentication",
      "Authorization",
      "Input validation",
      "API rate limiting",
      "Protected application routes",
      "Secure error handling",
      "Controlled media uploads",
      "Security-conscious API design",
    ],
  
    outcomes: [
      "Built and deployed the platform from the ground up.",
      "Centralized product and content management through the admin system.",
      "Reduced dependence on hardcoded marketing pages through the dynamic page builder.",
      "Implemented reusable product, category, and media management workflows.",
      "Created a security-conscious REST API architecture.",
    ],
  },
  
  {
    slug: "security-automation-platform",

    title: "Security Automation Platform",

    description:
      "A security-focused automation platform for automating reconnaissance, vulnerability checks, reporting, and repetitive security workflows.",

    category: "Security",

    status: "Case Study",

    technologies: [
      "Node.js",
      "Python",
      "REST APIs",
      "Automation",
    ],

    year: "2026",

    featured: true,

    overview:
      "A security engineering project focused on reducing repetitive manual work during application security assessment. The system connects automated workflows with security-focused checks and structured reporting.",

    problem:
      "Security testing can involve repetitive tasks such as collecting information, running checks, normalizing results, and preparing reports. Repeating these processes manually introduces inconsistency and consumes time that could instead be spent on deeper analysis.",

    approach: [
      "Break the assessment workflow into repeatable stages.",
      "Automate predictable reconnaissance and validation tasks.",
      "Normalize results into a consistent internal format.",
      "Keep manual analysis in the loop where human judgment is required.",
      "Generate structured output that can be reviewed and reported.",
    ],

    architecture: [
      "Node.js API layer",
      "Python automation workers",
      "REST-based service communication",
      "Task-oriented workflow execution",
      "Structured result storage",
    ],

    security: [
      "Input validation",
      "Authentication and authorization boundaries",
      "Rate limiting",
      "Secure handling of generated results",
      "Logging and auditability",
    ],

    outcomes: [
      "Reduced repetitive security-testing work",
      "More consistent assessment workflows",
      "Reusable automation components",
      "Structured security results",
    ],
  },

  {
    slug: "python-automation-system",

    title: "Python Automation System",

    description:
      "An automation system for connecting APIs, processing data, triggering workflows, and eliminating repetitive manual operations.",

    category: "Automation",

    status: "Case Study",
    
    github: "https://github.com/S1d33k",
    
    technologies: [
      "Python",
      "REST APIs",
      "Automation",
      "Webhooks",
    ],

    year: "2026",

    featured: true,

    overview:
      "A Python-based automation system designed to connect external services, process information, trigger actions, and provide reliable repeatable workflows.",

    problem:
      "Manual workflows become expensive as volume increases. Repeating the same data collection, processing, notification, and synchronization tasks creates unnecessary operational overhead.",

    approach: [
      "Identify repetitive processes suitable for automation.",
      "Connect external services through APIs.",
      "Validate and transform incoming data.",
      "Trigger actions based on defined conditions.",
      "Add logging and failure handling to make the automation observable.",
    ],

    architecture: [
      "Python automation engine",
      "REST API integrations",
      "Webhook triggers",
      "Task processing",
      "Logging and error handling",
    ],

    security: [
      "Credential isolation",
      "Environment-based secrets",
      "Input validation",
      "API authentication",
      "Failure handling",
    ],

    outcomes: [
      "Reduced repetitive manual operations",
      "Reusable automation workflows",
      "Better process consistency",
      "Improved visibility into failures",
    ],
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured
);