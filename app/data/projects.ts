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
    slug: "full-stack-web-platform",

    title: "Full-Stack Web Platform",

    description:
      "A production-oriented web platform combining a React frontend, Node.js backend, database integration, authentication, and API-driven architecture.",

    category: "Full-Stack",

    status: "In Development",

    technologies: [
      "React",
      "Node.js",
      "MongoDB",
      "Express",
      "Tailwind CSS",
    ],

    year: "2026",

    featured: true,

    overview:
      "A complete full-stack application designed around a modular frontend, API-driven backend, database persistence, authentication, and scalable application architecture.",

    problem:
      "Building a useful application involves more than creating interfaces. The system needs reliable data flow, authentication, validation, error handling, security boundaries, and an architecture that can evolve as requirements change.",

    approach: [
      "Design the API around clear domain boundaries.",
      "Separate frontend presentation from backend business logic.",
      "Create reusable React components.",
      "Use database schemas that reflect the application's domain.",
      "Treat authentication and validation as first-class concerns.",
    ],

    architecture: [
      "React frontend",
      "Express API",
      "Node.js backend",
      "MongoDB persistence",
      "Reusable component system",
    ],

    security: [
      "Authentication",
      "Authorization",
      "Input validation",
      "API rate limiting",
      "Secure error handling",
      "Protected application routes",
    ],

    outcomes: [
      "Modular application architecture",
      "Reusable frontend components",
      "Clear API boundaries",
      "Security-conscious backend design",
    ],
  },

  {
    slug: "python-automation-system",

    title: "Python Automation System",

    description:
      "An automation system for connecting APIs, processing data, triggering workflows, and eliminating repetitive manual operations.",

    category: "Automation",

    status: "Case Study",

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