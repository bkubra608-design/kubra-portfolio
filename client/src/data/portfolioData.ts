import { Project, SkillCategory, JourneyMilestone, CapabilityItem, SocialLink } from '../types';

export const personalInfo = {
  name: "Kubra Muhammad",
  title: "Agentic AI Developer & Workflow Automation Specialist",
  tagline: "Turning Ideas Into Intelligent Digital Solutions.",
  subtitles: [
    "Agentic AI & Multi-Agent Systems",
    "Autonomous Business Automation (n8n & Make)",
    "Modern Full-Stack Web Development",
    "Co-Founder @ Ledger (Incubated at NIC Hyderabad)"
  ],
  bio: "I am an aspiring AI developer, automation builder, and web developer dedicated to building practical, reliable technology solutions. Based in Quetta, Balochistan, I specialize in Agentic AI architectures, intelligent workflows, and modern web applications — bridging intelligent agent capabilities with clean user interfaces to solve real-world business problems.",
  aboutDetailed: {
    paragraph1: "My journey in technology is driven by a deep fascination with autonomous systems and creative engineering. I don't just write code — I design workflows where intelligent agents collaborate, automate repetitive friction, and empower businesses to scale effortlessly.",
    paragraph2: "As co-founder of Ledger (incubated at National Incubation Center - NIC Hyderabad), I focus on solving real financial record-keeping hurdles for entrepreneurs and small businesses across Pakistan and beyond. From designing custom AI workflows in n8n and Flowise to crafting responsive React interfaces, my mission is to turn complex technological capabilities into accessible, high-impact products.",
    currentlyLearning: "Advancing in Full-Stack TypeScript, Node.js Backend Architectures, and LangGraph Multi-Agent Orchestration."
  },
  location: "Quetta, Balochistan, Pakistan",
  phone: "03158530596",
  status: "Available for High-Impact Projects & Tech Collaborations",
  email: "bkubra608@gmail.com",
  cvUrl: "/resume-kubra-muhammad.pdf",
  avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
};

export const socialLinks: SocialLink[] = [
  {
    platform: "GitHub",
    url: "https://github.com/bkubra608-design",
    icon: "Github",
    username: "@bkubra608-design"
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/kubra-muhammad-a139313a4/",
    icon: "Linkedin",
    username: "in/kubra-muhammad"
  },
  {
    platform: "Email",
    url: "mailto:bkubra608@gmail.com",
    icon: "Mail",
    username: "bkubra608@gmail.com"
  }
];

export const ledgerStartup = {
  name: "Ledger",
  badge: "Co-Founder • Incubated at NIC Hyderabad",
  tagline: "Unified Financial Intelligence & Record-Keeping for Small Businesses",
  incubation: "Incubated at National Incubation Center (NIC) Hyderabad",
  problem: "Entrepreneurs and small business owners lose countless hours wrestling with fragmented spreadsheets, scattered invoices, and manual bookkeeping errors — leaving them blind to their true daily cash flow.",
  solution: "Ledger centralizes financial tracking into an intuitive, automated workspace that captures revenue, categorizes operational expenses, and generates clear financial summaries without the complexity of traditional accounting software.",
  targetAudience: "Small Business Owners, Independent Contractors, Agency Founders & Early-stage Startups",
  keyFeatures: [
    {
      title: "Real-Time Cash Flow Monitor",
      description: "Instant visualization of incoming revenue vs outgoing burn with intelligent variance alerts.",
      icon: "TrendingUp"
    },
    {
      title: "Automated Expense Categorization",
      description: "Rules-based classification of receipts, invoices, and operational expenses in one click.",
      icon: "Layers"
    },
    {
      title: "Tax & Financial Export Engine",
      description: "One-click export of structured P&L statements and reconciliations formatted for accountants.",
      icon: "FileSpreadsheet"
    },
    {
      title: "Multi-Entity / Multi-Account Sync",
      description: "Keep personal and business accounts cleanly partitioned with zero cross-contamination.",
      icon: "ShieldCheck"
    }
  ],
  myRole: "Co-founding the platform vision, structuring the product information architecture, conducting user research with small business owners, and pitching at NIC Hyderabad.",
  websiteUrl: "https://myledger.pk/",
  metrics: [
    { label: "Incubation", value: "NIC Hyderabad" },
    { label: "Web App URL", value: "myledger.pk" },
    { label: "Target Segment", value: "SMEs & Solo Founders" }
  ]
};

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-agents",
    title: "AI & Agentic Systems",
    subtitle: "Architecting autonomous agents and LLM-driven workflows",
    skills: [
      {
        name: "Agentic AI Architectures",
        category: "AI & Agentic Systems",
        status: "Mastering",
        description: "Designing autonomous multi-step reasoning loops, task decomposition, and memory persistence.",
        iconName: "Bot"
      },
      {
        name: "AI Agents & Tool Calling",
        category: "AI & Agentic Systems",
        status: "Actively Building",
        description: "Equipping LLMs with external API tools, web scraping, and database query capabilities.",
        iconName: "Cpu"
      },
      {
        name: "Python for AI & Logic",
        category: "AI & Agentic Systems",
        status: "Completed Coursework",
        description: "Recognized with Python Performance Award; scripting data flows and automation scripts.",
        iconName: "Terminal"
      },
      {
        name: "LLM Workflows & Prompt Engineering",
        category: "AI & Agentic Systems",
        status: "Actively Building",
        description: "Zero-shot, few-shot, Chain-of-Thought prompting, and schema-enforced JSON outputs.",
        iconName: "Sparkles"
      }
    ]
  },
  {
    id: "automation",
    title: "Workflow Automation",
    subtitle: "Eliminating manual processes through visual pipelines and event hooks",
    skills: [
      {
        name: "n8n Automation",
        category: "Workflow Automation",
        status: "Actively Building",
        description: "Building self-hosted and cloud automated pipelines connecting CRM, email, and databases.",
        iconName: "Workflow"
      },
      {
        name: "Make.com (Integromat)",
        category: "Workflow Automation",
        status: "Actively Building",
        description: "Multi-branch scenario orchestration with conditional filters, error handling, and webhooks.",
        iconName: "Network"
      },
      {
        name: "Flowise AI",
        category: "Workflow Automation",
        status: "Completed Coursework",
        description: "Drag-and-drop LLM flow builder for document Q&A, agents, and custom conversational bots.",
        iconName: "GitMerge"
      },
      {
        name: "Webhook & API Pipelines",
        category: "Workflow Automation",
        status: "Actively Building",
        description: "Connecting third-party webhooks to trigger data synchronization and automated alerts.",
        iconName: "Share2"
      }
    ]
  },
  {
    id: "web-dev",
    title: "Modern Web Development",
    subtitle: "Crafting performant, accessible, and responsive user interfaces",
    skills: [
      {
        name: "React.js",
        category: "Modern Web Development",
        status: "Actively Building",
        description: "Component architecture, hooks, state management, and modern component lifecycles.",
        iconName: "Code2"
      },
      {
        name: "JavaScript (ES6+) & TypeScript",
        category: "Modern Web Development",
        status: "Actively Building",
        description: "Modern asynchronous JavaScript, closures, promises, and typed interface structures.",
        iconName: "Terminal"
      },
      {
        name: "Tailwind CSS & Styling",
        category: "Modern Web Development",
        status: "Mastering",
        description: "Utility-first design systems, responsive layouts, glassmorphism, and dark/light theming.",
        iconName: "Palette"
      },
      {
        name: "HTML5 & Semantic CSS",
        category: "Modern Web Development",
        status: "Mastering",
        description: "Semantic DOM architecture, accessible markup (a11y), and CSS grid / flexbox layouts.",
        iconName: "Layout"
      }
    ]
  },
  {
    id: "backend-data",
    title: "Backend & Database",
    subtitle: "Data persistence, REST endpoints, and cloud integrations",
    skills: [
      {
        name: "Node.js & Express.js",
        category: "Backend & Database",
        status: "Actively Building",
        description: "RESTful API creation, middleware, request validation, rate limiting, and CORS handling.",
        iconName: "Server"
      },
      {
        name: "Supabase & Postgres",
        category: "Backend & Database",
        status: "Completed Coursework",
        description: "Relational table schemas, row-level security (RLS), and real-time database subscriptions.",
        iconName: "Database"
      },
      {
        name: "Google Sheets & Apps Script",
        category: "Backend & Database",
        status: "Actively Building",
        description: "Lightweight serverless database integrations for automated form capturing and CRM sync.",
        iconName: "FileSpreadsheet"
      },
      {
        name: "Git & GitHub",
        category: "Backend & Database",
        status: "Actively Building",
        description: "Version control workflows, feature branching, pull requests, and CI/CD basics.",
        iconName: "GitBranch"
      }
    ]
  }
];

export const projects: Project[] = [
  {
    id: "ledger-startup",
    title: "Ledger — Financial Management Platform",
    shortDescription: "A specialized financial record-keeping web platform for entrepreneurs and micro-businesses, incubated at NIC Hyderabad.",
    fullDescription: "Ledger is a modern software platform created to simplify financial clarity for small business owners. Incubated at National Incubation Center (NIC) Hyderabad, it replaces messy spreadsheets with clean, automated record keeping.",
    problem: "Small business owners struggle with manual bookkeeping, unrecorded cash transactions, and disorganized expense logs.",
    solution: "A unified platform offering real-time transaction logging, automated expense tags, cash-flow metrics, and accountant-ready export statements.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Financial APIs", "NIC Hyderabad"],
    category: "Startup",
    featured: true,
    image: "/projects/myledger.png",
    demoUrl: "https://myledger.pk/",
    githubUrl: "https://github.com/bkubra608-design",
    keyHighlights: [
      "Incubated at National Incubation Center (NIC) Hyderabad",
      "Co-founded platform vision & small business customer validation",
      "Interactive dashboard with visual expense breakdown at myledger.pk"
    ]
  },
  {
    id: "quetta-state",
    title: "Quetta State — AI Real Estate Platform",
    shortDescription: "An AI-powered real estate property management platform connecting buyers and renters in Quetta with verified listings and automated scheduling.",
    fullDescription: "Quetta State is an intelligent real estate web application built to streamline property discovery in Quetta, Balochistan. It empowers buyers, sellers, and tenants with verified property listings, intelligent query filters, and automated visit scheduling.",
    problem: "Property hunters in Quetta often encounter duplicate, unverified listings, slow agent responses, and uncoordinated property tours.",
    solution: "A centralized, responsive property portal featuring verified real estate listings, advanced search filters, direct inquiry routing, and automated scheduling workflows.",
    technologies: ["React", "Next.js", "Tailwind CSS", "AI Real Estate Workflows", "Vercel"],
    category: "AI & Agents",
    featured: true,
    image: "/projects/quetta-state.png",
    demoUrl: "https://quetta-state.vercel.app/",
    githubUrl: "https://github.com/bkubra608-design",
    keyHighlights: [
      "Verified property listings in Quetta with area specifications and filters",
      "Automated lead qualification and direct visit scheduling",
      "Fast, responsive layout optimized for mobile and desktop property searchers"
    ]
  },
  {
    id: "local-job-connector",
    title: "Local Job Connector — Find Opportunities Near You",
    shortDescription: "A specialized local employment portal designed to connect community job seekers directly with nearby hiring businesses.",
    fullDescription: "Built for an intensive hackathon challenge, Local Job Connector bridges local employers with nearby talent. It eliminates bureaucratic friction by providing streamlined job postings, instant applications, and location-based job discovery.",
    problem: "Small businesses struggle to recruit local staff through massive international job boards, while local job seekers miss nearby opportunities.",
    solution: "A localized job board featuring categorized employment listings, immediate applicant contact flows, and a fast, intuitive application interface.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Responsive UI", "Vercel"],
    category: "Web Apps",
    featured: true,
    image: "/projects/hackathon-steel-seven-12.png",
    demoUrl: "https://hackathon-steel-seven-12.vercel.app/",
    githubUrl: "https://github.com/bkubra608-design",
    keyHighlights: [
      "Categorized local job directory with instant filter controls",
      "Streamlined application and resume submission pipeline",
      "Designed and deployed under rapid hackathon sprint conditions"
    ]
  },
  {
    id: "fade-masters-studio",
    title: "Fade Masters Studio — Premium Grooming",
    shortDescription: "A modern digital appointment booking and service showcase web application for a premier barbershop brand.",
    fullDescription: "Fade Masters Studio delivers a high-end digital brand experience for barbershops and grooming salons. Built with polished typography and sleek aesthetics, it showcases service tiers, barber specialties, and seamless customer booking flows.",
    problem: "Traditional barbershops face scheduling bottlenecks, double-bookings, and inconsistent customer communication over phone calls.",
    solution: "A sleek, responsive digital studio portal showcasing service packages, styling portfolios, and transparent pricing with clear booking calls-to-action.",
    technologies: ["React", "Tailwind CSS", "Modern Web Design", "Vercel"],
    category: "Web Apps",
    featured: true,
    image: "/projects/hackathon-project2-taupe.png",
    demoUrl: "https://hackathon-project2-taupe.vercel.app/",
    githubUrl: "https://github.com/bkubra608-design",
    keyHighlights: [
      "Editorial grooming aesthetic with bold typography",
      "Interactive service menu detailing pricing and appointment durations",
      "Mobile-first responsive architecture for clients on the move"
    ]
  },
  {
    id: "salt-n-pepper",
    title: "Salt'n Pepper — Restaurant & Dining Experience",
    shortDescription: "A full culinary brand web experience featuring interactive food menus, branch locators, and online dining options.",
    fullDescription: "An elegant restaurant web experience designed for the renowned Salt'n Pepper food chain. It presents appetizing culinary photography, categorized dining menus, and branch information to drive dine-in and takeout orders.",
    problem: "Restaurants frequently lose hungry customers due to clunky PDF menus, unoptimized mobile sites, and missing location details.",
    solution: "An interactive, mobile-optimized culinary web app featuring easy-to-browse menus, special food highlights, and quick ordering access.",
    technologies: ["React", "CSS3 / Tailwind", "Modern UI", "Vercel"],
    category: "Web Apps",
    featured: false,
    image: "/projects/saltnpapper.png",
    demoUrl: "https://saltnpapper.vercel.app/",
    githubUrl: "https://github.com/bkubra608-design",
    keyHighlights: [
      "Visual menu catalog with categorized appetizers, entrees, and beverages",
      "Optimized fast image delivery for appetizing culinary presentations",
      "Seamless responsive navigation across smartphones and tablets"
    ]
  },
  {
    id: "digital-showcase-platform",
    title: "Interactive Product Showcase Platform",
    shortDescription: "A contemporary web presentation application featuring fluid responsive grids, smooth animations, and product showcases.",
    fullDescription: "A modern web development showcase crafted to explore dynamic layout patterns, interactive presentation cards, and modular component design.",
    problem: "Presenting multiple digital offerings in a cohesive, non-overwhelming structure requires disciplined layout hierarchy.",
    solution: "A modern interactive application using card-based layouts, clean visual hierarchy, and performant web animations.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Vercel"],
    category: "Web Apps",
    featured: false,
    image: "/projects/new-add-three.png",
    demoUrl: "https://new-add-three.vercel.app/",
    githubUrl: "https://github.com/bkubra608-design",
    keyHighlights: [
      "Dynamic component architecture with reusable card grids",
      "Fluid responsive breakpoints accommodating all display sizes",
      "Clean UI styling adhering to modern design guidelines"
    ]
  }
];

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "ledger-nic",
    period: "2024 - Present",
    role: "Co-Founder & Product Developer",
    organization: "Ledger (Incubated at NIC Hyderabad)",
    description: "Co-founded Ledger (myledger.pk), incubated at National Incubation Center (NIC) Hyderabad. Leading product development, small business user research, and financial workflow design.",
    skillsGained: ["Product Strategy", "Fintech UX", "NIC Hyderabad Incubation", "SME Financials", "myledger.pk"],
    status: "in-progress",
    type: "startup"
  },
  {
    id: "saylani-ta",
    period: "2024 - Present",
    role: "Teacher Assistant (Agentic AI)",
    organization: "Saylani Mass IT Training (SMIT)",
    description: "Selected as Teacher Assistant for the Agentic AI class after completing the course. Assisting students with course materials, hands-on lab exercises, intelligent agent architectures, and class activities.",
    skillsGained: ["Agentic AI", "AI Agents", "Teaching & Mentoring", "Python", "Autonomous Workflows"],
    status: "in-progress",
    type: "education"
  },
  {
    id: "saylani-ai-cert",
    period: "2024",
    role: "Agentic AI Graduate & Certification",
    organization: "Saylani Mass IT Training (SMIT)",
    description: "Completed intensive specialized training in Agentic AI architectures, LLM orchestration, intelligent agent behaviors, and autonomous workflow design.",
    skillsGained: ["Agentic AI", "Flowise", "Prompt Engineering", "Autonomous Workflows"],
    status: "completed",
    type: "education"
  },
  {
    id: "web-dev-training",
    period: "2024 - Ongoing",
    role: "Modern Web Development Training",
    organization: "Saylani Mass IT Training (SMIT)",
    description: "Deepening practical capabilities in modern frontend ecosystems, React, TypeScript, Node.js backend services, and scalable web architectures.",
    skillsGained: ["React.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "RESTful APIs"],
    status: "in-progress",
    type: "education"
  },
  {
    id: "ics-education",
    period: "2024 - In Progress",
    role: "Intermediate Computer Science (ICS), 1st Year",
    organization: "K.B College, Hazara Town, Quetta",
    description: "Studying computer science foundations, mathematics, and programming logic in Hazara Town, Quetta, Balochistan.",
    skillsGained: ["Computer Science Fundamentals", "Mathematics", "Analytical Problem Solving"],
    status: "in-progress",
    type: "education"
  }
];

export const capabilities: CapabilityItem[] = [
  {
    id: "cap-1",
    title: "Autonomous AI Agents",
    description: "Developing intelligent agents capable of multi-step reasoning, external tool usage, and context-aware execution.",
    features: [
      "Custom task decomposition and planning loops",
      "API tool calling and external data extraction",
      "LLM memory persistence and structured schema outputs"
    ],
    icon: "Bot",
    gradient: "from-purple-500/20 to-indigo-500/20"
  },
  {
    id: "cap-2",
    title: "Business Process Automation",
    description: "Connecting disparate business tools into unified, error-resilient pipelines using n8n and Make.com.",
    features: [
      "Automated lead processing and CRM synchronizations",
      "Webhook trigger routing and automated email alerts",
      "Google Sheets & database automated synchronization"
    ],
    icon: "Workflow",
    gradient: "from-blue-500/20 to-cyan-500/20"
  },
  {
    id: "cap-3",
    title: "Modern Web Applications",
    description: "Building responsive, modern, and accessible user interfaces powered by React and modern JavaScript.",
    features: [
      "Dynamic component architectures and state flow",
      "Clean dark/light theme systems with Tailwind CSS",
      "Interactive motion design and smooth micro-animations"
    ],
    icon: "Code2",
    gradient: "from-violet-500/20 to-fuchsia-500/20"
  },
  {
    id: "cap-4",
    title: "Backend & Cloud Integrations",
    description: "Implementing lightweight RESTful endpoints, data validation layers, and serverless database integrations.",
    features: [
      "Node.js & Express API servers with CORS and rate limiting",
      "Google Apps Script Web App database integrations",
      "Anti-spam protection, input validation, and error boundaries"
    ],
    icon: "Server",
    gradient: "from-cyan-500/20 to-teal-500/20"
  }
];

export const terminalCommands: Record<string, string> = {
  help: "Available commands:\n• about      - Learn about Kubra Muhammad\n• skills     - View core technology stack\n• ledger     - Discover Ledger startup (NIC Hyderabad)\n• projects   - List featured projects with real URLs\n• contact    - Get direct contact channels\n• clear      - Clear the terminal screen\n• date       - Display current system time",
  about: "Kubra Muhammad: Agentic AI Developer, Automation Builder & Web Developer.\n• Location: Quetta, Balochistan, Pakistan\n• Co-Founder @ Ledger (Incubated at NIC Hyderabad)\n• Live App: https://myledger.pk/\n• Focusing on practical, intelligent code solutions.",
  skills: "Core Competencies:\n[AI] Agentic AI Concepts, Autonomous Agents, Python Programming, Flowise\n[Automation] n8n, Make.com, Webhook Pipelines, CRM Sync\n[Web] React.js, TypeScript, JavaScript, Tailwind CSS, HTML5\n[Backend] Node.js, Express, REST APIs, Supabase, Google Sheets",
  ledger: "Ledger Startup (https://myledger.pk/):\nA modern financial record-keeping platform designed for small businesses and entrepreneurs.\nIncubation: Incubated at National Incubation Center (NIC) Hyderabad.\nRole: Co-Founder & Product Developer.",
  projects: "Real Live Projects:\n1. Ledger Startup: https://myledger.pk/\n2. Quetta State: https://quetta-state.vercel.app/\n3. Local Job Connector: https://hackathon-steel-seven-12.vercel.app/\n4. Fade Masters Studio: https://hackathon-project2-taupe.vercel.app/\n5. Salt'n Pepper: https://saltnpapper.vercel.app/\n6. Presentation Showcase: https://new-add-three.vercel.app/",
  contact: "Connect with Kubra Muhammad:\n• Email: bkubra608@gmail.com\n• Phone: 03158530596\n• Location: Quetta, Balochistan\n• LinkedIn: https://www.linkedin.com/in/kubra-muhammad-a139313a4/\n• GitHub: https://github.com/bkubra608-design",
};
