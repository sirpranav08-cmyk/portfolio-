
export type WorldId =
  | "veronica"
  | "pranora"
  | "cybertrace"
  | "tamira"
  | "cosmos";

export type ProjectStatus =
  | "Active Development"
  | "Prototype"
  | "Research"
  | "Completed";

export interface ProjectItem {
  id: WorldId;
  index: string;
  roman: string;
  name: string;
  subtitle: string;
  category: string;
  year: string;
  description: string;
  architectureNote: string;
  details: string[];
  tech: string[];
  link: string;
  githubUrl: string;
  liveUrl: string | null;
  caseStudyUrl: string | null;
  status: ProjectStatus;
  featured: boolean;
  heroImage: string;
  backgroundImage: string;
  animationPreset: string;
  worldLabel: string;
  accentHex: string;
  atmosphereHex: string;
  coordinates: string;
}

// ==========================================
// PERSONAL INFORMATION
// ==========================================

export const PORTFOLIO_LINKS = {
  github: "https://github.com/sirpranav08-cmyk",
  linkedin: "https://linkedin.com/in/rk-pranav",
  email: "sirpranav08@gmail.com",
};

export const PORTRAIT_CONFIG = {
  src: "/rk-pranav.jpeg",
  alt: "Portrait of RK Pranav",
  caption: "RK PRANAV — AI & ML ENGINEER",
  location: "Coimbatore · Thanjavur, India",
  institution: "Karpagam College of Engineering",
  designation: "Computer Science Engineering Student",
  specialization: "Artificial Intelligence & Machine Learning",
};

// ==========================================
// PROJECTS
// ==========================================

export const PROJECTS: ProjectItem[] = [
  {
    id: "veronica",
    index: "01",
    roman: "I",
    name: "VERONICA",
    subtitle:
      "Very Efficient Robotic Online Network Intelligent Computer Assistant",
    category: "Personal AI Ecosystem",
    year: "2026",
    description:
      "An evolving local-first personal AI ecosystem designed to unify voice interaction, contextual memory, multi-agent intelligence, desktop automation and autonomous task execution into one intelligent computing environment.",
    architectureNote:
      "A modular orchestration architecture combining speech recognition, LLM reasoning, contextual retrieval, memory management and tool execution. Designed to coordinate specialized agents while maintaining control over desktop operations.",
    details: [
      "Voice interaction powered by Faster-Whisper speech recognition",
      "Context-aware memory and retrieval architecture",
      "Multi-agent orchestration and intelligent task routing",
      "Windows desktop automation and system interaction",
      "Integrated email, reminders and productivity workflows",
      "Multiple operating modes for study, work and daily tasks",
      "Modular architecture designed for continuous expansion",
    ],
    tech: [
      "Python",
      "FastAPI",
      "Electron",
      "Faster-Whisper",
      "ChromaDB",
      "LLMs",
      "Multi-Agent Systems",
      "Ollama",
    ],
    link: "https://github.com/sirpranav08-cmyk/VERONICA-AI",
    githubUrl: "https://github.com/sirpranav08-cmyk/VERONICA-AI",
    liveUrl: null,
    caseStudyUrl: null,
    status: "Active Development",
    featured: true,
    heroImage: "/images/veronica-hero.webp",
    backgroundImage: "/images/veronica-world.webp",
    animationPreset: "neural-core",
    worldLabel: "Bronze & Champagne-Gold Neural Intelligence Core",
    accentHex: "#E8D5B5",
    atmosphereHex: "#3B2922",
    coordinates: "11.0168° N · 76.9558° E",
  },
  {
    id: "pranora",
    index: "02",
    roman: "II",
    name: "PRANORA",
    subtitle:
      "Personal Responsive Artificial Neural Orchestrator and Reasoning Architecture",
    category: "AI Systems Architecture",
    year: "2026",
    description:
      "An experimental intelligent orchestration architecture exploring modular reasoning, adaptive task decomposition, agent coordination and extensible AI workflows.",
    architectureNote:
      "Designed around interconnected reasoning components and modular execution pathways. The architecture explores how intelligent systems can coordinate tools, reasoning processes and specialized agents through structured orchestration.",
    details: [
      "Modular reasoning and orchestration architecture",
      "Exploration of multi-agent coordination",
      "Adaptive task decomposition and routing concepts",
      "Rust-based systems engineering",
      "Extensible architecture for future intelligent agents",
      "Research-oriented exploration of autonomous reasoning",
    ],
    tech: [
      "Rust",
      "Python",
      "Axum",
      "Candle",
      "Rig",
      "MCP",
      "Agentic AI",
      "LLM Orchestration",
    ],
    link: "https://github.com/sirpranav08-cmyk/Personal-Responsive-Artificial-Neural-Orchestrator-and-Reasoning-Architecture-PRANORA-",
    githubUrl:
      "https://github.com/sirpranav08-cmyk/Personal-Responsive-Artificial-Neural-Orchestrator-and-Reasoning-Architecture-PRANORA-",
    liveUrl: null,
    caseStudyUrl: null,
    status: "Research",
    featured: true,
    heroImage: "/images/pranora-hero.webp",
    backgroundImage: "/images/pranora-world.webp",
    animationPreset: "recursive-orchestration",
    worldLabel: "Golden Interconnected Computational Architecture",
    accentHex: "#C9A66B",
    atmosphereHex: "#2E2019",
    coordinates: "NODE · 02 / ORCHESTRATION",
  },
  {
    id: "cybertrace",
    index: "03",
    roman: "III",
    name: "CYBERTRACE AI",
    subtitle: "Multi-Agent Cyber Intelligence & Digital Investigation System",
    category: "Cybersecurity AI",
    year: "2026",
    description:
      "An AI-assisted cyber intelligence and investigation platform designed to analyze digital evidence, identify suspicious relationships, correlate signals and transform fragmented investigation data into structured intelligence.",
    architectureNote:
      "A supervisor-led multi-agent architecture coordinating ten specialized agents. A central supervisor delegates investigation tasks, evaluates agent outputs and consolidates findings into a unified analytical workflow.",
    details: [
      "Central supervisor agent for task orchestration",
      "Ten specialized agents for investigation workflows",
      "Entity and relationship graph analysis",
      "Anomaly detection and suspicious pattern identification",
      "Structured evidence correlation and intelligence reporting",
      "Modular backend designed for future model integration",
      "Human-in-the-loop investigation and review",
    ],
    tech: [
      "Python",
      "FastAPI",
      "React",
      "Multi-Agent Systems",
      "NetworkX",
      "Graph Analysis",
      "NLP",
      "LLM Orchestration",
    ],
    link: "https://github.com/sirpranav08",
    githubUrl: "https://github.com/sirpranav08",
    liveUrl: null,
    caseStudyUrl: null,
    status: "Prototype",
    featured: true,
    heroImage: "/images/cybertrace-hero.webp",
    backgroundImage: "/images/cybertrace-world.webp",
    animationPreset: "intelligence-network",
    worldLabel: "Dark Intelligence Environment with Amber Networks",
    accentHex: "#BF6035",
    atmosphereHex: "#261812",
    coordinates: "TRACE · 03 / SIGNAL",
  },
  {
    id: "tamira",
    index: "04",
    roman: "IV",
    name: "TAMIRA AI",
    subtitle: "Tamil Heritage & Epigraphic Knowledge Intelligence Engine",
    category: "Cultural AI",
    year: "2026",
    description:
      "An AI-powered Tamil heritage exploration initiative connecting historical knowledge, Chola dynasty records, temple architecture, inscriptions and cultural lineages through an accessible knowledge-driven interface.",
    architectureNote:
      "A structured cultural knowledge architecture connecting historical entities, rulers, inscriptions, temples and historical relationships into an interconnected information network.",
    details: [
      "Tamil historical knowledge exploration",
      "Chola dynasty and Rajaraja Chola I research",
      "Historical inscription and epigraphic record organization",
      "Temple architecture and cultural lineage mapping",
      "Knowledge graph-based historical relationships",
      "Exploration of Tamil-language information retrieval",
      "Digital preservation and accessibility of Tamil heritage",
    ],
    tech: [
      "Python",
      "React",
      "SQLite",
      "Knowledge Graphs",
      "NLP",
      "AI",
      "Historical Data Modeling",
    ],
    link: "https://github.com/sirpranav08",
    githubUrl: "https://github.com/sirpranav08",
    liveUrl: null,
    caseStudyUrl: null,
    status: "Active Development",
    featured: true,
    heroImage: "/images/tamira-hero.webp",
    backgroundImage: "/images/tamira-world.webp",
    animationPreset: "heritage-revelation",
    worldLabel: "Ancient Bronze Textures & Golden Tamil Inscriptions",
    accentHex: "#C9A66B",
    atmosphereHex: "#34231B",
    coordinates: "10.7870° N · 79.1378° E",
  },
  {
    id: "cosmos",
    index: "05",
    roman: "V",
    name: "COSMOS",
    subtitle: "Celestial Analysis & Astronomical Intelligence",
    category: "Space Technology & AI",
    year: "2026",
    description:
      "An AI-assisted astronomical exploration project focused on celestial visualization, infrared sky survey data and the investigation of potential astronomical candidates.",
    architectureNote:
      "An image-analysis workflow exploring astronomical FITS data, image preprocessing and candidate classification, combined with interactive celestial visualization and scientific data exploration.",
    details: [
      "Astronomical FITS image processing",
      "512 × 512 astronomical image analysis workflow",
      "AI-assisted candidate classification experiments",
      "Probability-based candidate assessment",
      "Interactive celestial and deep-space visualization",
      "Exploration inspired by NASA astronomical datasets",
      "NASA Space Apps Challenge Global Nominee initiative",
    ],
    tech: [
      "Python",
      "Three.js",
      "Computer Vision",
      "FITS",
      "NumPy",
      "Astronomical Data",
      "AI",
      "Data Visualization",
    ],
    link: "https://github.com/sirpranav08-cmyk/cosmos",
    githubUrl: "https://github.com/sirpranav08-cmyk/cosmos",
    liveUrl: null,
    caseStudyUrl: null,
    status: "Research",
    featured: true,
    heroImage: "/images/cosmos-hero.webp",
    backgroundImage: "/images/cosmos-world.webp",
    animationPreset: "celestial-expansion",
    worldLabel: "Deep-Space Environment with Golden Celestial Light",
    accentHex: "#E8D5B5",
    atmosphereHex: "#1B130F",
    coordinates: "ORBIT · 05 / DEEP SKY",
  },
];

// ==========================================
// PROFESSIONAL EXPERIENCE & INTERNSHIPS
// ==========================================

export const EXPERIENCE = [
  {
    role: "AI Agent Developer Intern",
    org: "Queens Of Change Foundation",
    period: "October 2026 – Present",
    index: "01",
    detail:
      "Developing and contributing to AI agent workflows, automation systems and intelligent productivity solutions.",
    highlights: [
      "Contributed to the development of three AI agents",
      "Worked on onboarding and role-related technical tasks",
      "Contributed to workflow improvements",
    ],
  },
  {
    role: "AI Research Intern",
    org: "InAmigos Foundation",
    period: "December 2026 – Present",
    index: "02",
    detail:
      "Selected for an AI Research Internship at InAmigos Foundation through Internshala.",
    highlights: [
      "Selected for an AI research internship",
      "Research-focused AI internship opportunity",
      "Joining and completion status to be updated",
    ],
  },
  {
    role: "AI Engineer Intern",
    org: "The AI Signal",
    period: "September – October 2026",
    index: "03",
    detail:
      "Conducted AI tool research and contributed to building a structured directory of AI products.",
    highlights: [
      "Researched and evaluated AI tools",
      "Curated, normalized and de-duplicated 992 AI tool records",
      "Organized website links, logos and descriptions",
    ],
  },
  {
    role: "Prompt Engineering Intern",
    org: "Accent Techno Soft",
    period: "18 May – 1 June 2026",
    index: "04",
    detail:
      "Completed internship training focused on prompt engineering.",
    highlights: [
      "Completed prompt engineering internship training",
      "Certificate issued on 2 June 2026",
      "Certificate ID: QMS/BB3C/L225",
    ],
  },
  {
    role: "Data Visualization Associate",
    org: "Excelerate",
    period: "2026",
    index: "05",
    detail:
      "Data visualization associate experience.",
    highlights: [
      "Data visualization-related recognition",
      "Engagement and completion details to be verified",
    ],
  },
  {
    role: "AI Intern",
    org: "Pledge India Foundation",
    period: "2026",
    index: "06",
    detail:
      "Selected for an AI internship opportunity with Pledge India Foundation.",
    highlights: [
      "AI internship selection",
      "Joining and completion status to be verified",
    ],
  },
  {
    role: "Data Science Intern – Shortlisted",
    org: "Axlero Solutions",
    period: "October 2026 – January 2027",
    index: "07",
    detail:
      "Shortlisted for a remote Data Science Internship opportunity.",
    highlights: [
      "Shortlisted for a Data Science Internship",
      "Remote internship opportunity",
      "Shortlisting is not represented as completed experience",
    ],
  },
];

// ==========================================
// HONORS & ACHIEVEMENTS
// ==========================================

export const HONORS = [
  {
    title: "Google Student Ambassador",
    year: "2026",
    index: "01",
    detail:
      "Selected for the Google Student Ambassador Program, representing Google Gemini and supporting student engagement and AI-related initiatives at Karpagam College of Engineering.",
  },
  {
    title: "NASA Space Apps Challenge – Global Nominee",
    year: "2026",
    index: "02",
    detail:
      "Recognized as a Global Nominee in the NASA Space Apps Challenge 2026 as part of Team CodeForIndia.",
  },
  {
    title: "IEEE SmartAIthon 2026 Ambassador",
    year: "2026",
    index: "03",
    detail:
      "Recognized as an ambassador for IEEE SmartAIthon 2026, organized by the IEEE KCE Student Branch CIS Chapter and Department of AI and Data Science. Certificate ID: SAIT2026-A117.",
  },
  {
    title: "NexBuildOn Community – Official Member",
    year: "2026",
    index: "04",
    detail:
      "Recognized as an official community member of NexBuildOn. Certificate issued on 20 November 2026. Certificate ID: NBO-MEM-2026-T693T.",
  },
  {
    title: "DevFest Coimbatore 2026",
    year: "2026",
    index: "05",
    detail:
      "Participated in DevFest Coimbatore 2026, organized by Google Developer Groups Coimbatore at Kumaraguru College of Technology.",
  },
];

// ==========================================
// CERTIFICATIONS & COURSES
// ==========================================

export const CERTIFICATIONS = [
  {
    title: "Prompt Engineering Internship",
    issuer: "Accent Techno Soft",
    year: "2026",
    index: "01",
    detail:
      "Completed internship training in Prompt Engineering from 18 May to 1 June 2026. Certificate issued on 2 June 2026. Certificate ID: QMS/BB3C/L225.",
  },
  {
    title: "Internet of Things",
    issuer: "NPTEL",
    year: "2026",
    index: "02",
    detail:
      "Successfully completed a 12-week course in Internet of Things.",
  },
  {
    title: "Python Data Structures and Algorithms",
    issuer: "LinkedIn Learning",
    year: "2026",
    index: "03",
    detail:
      "Completed on 28 September 2026. Duration: 2 hours 19 minutes.",
  },
  {
    title: "Relational Databases Essential Training",
    issuer: "LinkedIn Learning",
    year: "2026",
    index: "04",
    detail:
      "Completed on 28 September 2026. Duration: 2 hours 31 minutes.",
  },
  {
    title: "Database Design Fundamentals",
    issuer: "LinkedIn Learning",
    year: "2026",
    index: "05",
    detail:
      "Completed on 28 September 2026. Duration: 1 hour 20 minutes.",
  },
  {
    title: "Hands-On Introduction: Java",
    issuer: "LinkedIn Learning",
    year: "2026",
    index: "06",
    detail:
      "Completed on 28 September 2026. Duration: 1 hour 20 minutes.",
  },
  {
    title: "Hands-On Introduction: SQL",
    issuer: "LinkedIn Learning",
    year: "2026",
    index: "07",
    detail:
      "Completed on 28 September 2026. Duration: 1 hour 19 minutes.",
  },
  {
    title: "Java: Data Structures",
    issuer: "LinkedIn Learning",
    year: "2026",
    index: "08",
    detail:
      "Completed on 28 September 2026. Duration: 49 minutes.",
  },
];

// ==========================================
// HACKATHONS & COMPETITIONS
// ==========================================

export const HACKATHONS = [
  {
    title: "Bharatiya Antariksh Hackathon 2026",
    organizer: "ISRO / Hack2skill",
    year: "2026",
    index: "01",
    detail:
      "Participated in the national-level space technology hackathon. Idea Submission ID: 2026H2S06BAH-P08441.",
  },
  {
    title: "FLARE – National-Level AI Hackathon",
    organizer: "Hoollow",
    year: "2026",
    index: "02",
    detail:
      "Participated in the national-level AI hackathon conducted from 7 to 29 November 2026.",
  },
  {
    title: "H7CTF 2026",
    organizer: "SRMIST Kattankulathur / H7CTF Team",
    year: "2026",
    index: "03",
    detail:
      "Participated in the cybersecurity Capture The Flag competition on 26–27 September 2026 as part of Team CodeForIndia. Team ID: H7CTF26-BHM5-UHJB-YFB3.",
  },
  {
    title: "Build With Bharat 2.0",
    organizer: "Codeverse – NIT Delhi",
    year: "2026",
    index: "04",
    detail:
      "Participated in the PPT Submission Round on 13–14 September 2026 as part of Team CodeForIndia.",
  },
  {
    title: "DevJams'26 – graVITas'26",
    organizer: "VIT Vellore",
    year: "2026",
    index: "05",
    detail:
      "Participated in DevJams'26, a hackathon associated with the graVITas'26 technical fest.",
  },
  {
    title: "Agentic AI Hackathon",
    organizer: "Product Space",
    year: "2026",
    index: "06",
    detail:
      "Participated in an Agentic AI hackathon as part of Team sirpranav08.",
  },
  {
    title: "BioBridge – Bio Innovation Hackathon 2026",
    organizer: "K.S. Rangasamy College of Technology",
    year: "2026",
    index: "07",
    detail:
      "Participated in the BioBridge Bio Innovation Hackathon 2026 as part of Team CodeForIndia.",
  },
  {
    title: "Hackyard Build 2026",
    organizer: "Hackyard",
    year: "2026",
    index: "08",
    detail:
      "Participated in Hackyard Build 2026 as part of Team CodeForIndia.",
  },
  {
    title: "Hack Devengers 2.0",
    organizer: "Devengers / Unstop / MLH",
    year: "2026",
    index: "09",
    detail:
      "Participated in Hack Devengers 2.0, a collaborative hackathon experience.",
  },
  {
    title: "QuizOff 2026",
    organizer: "CampusCrew / Unstop",
    year: "2026",
    index: "10",
    detail:
      "Participated in QuizOff 2026 on 19 July 2026.",
  },
  {
    title: "Innovation Unbound – Prelims",
    organizer: "VIT Chennai",
    year: "2026",
    index: "11",
    detail:
      "Participated in the preliminary round of Innovation Unbound.",
  },
  {
    title: "REWIRED – Rethink What You Know",
    organizer: "Shiv Nadar University, Chennai",
    year: "2026",
    index: "12",
    detail:
      "Participated in REWIRED as part of Team CodeForIndia.",
  },
  {
    title: "DevHack 2026",
    organizer: "GDG On Campus IIMT, Meerut",
    year: "2026",
    index: "13",
    detail:
      "Participated in DevHack 2026 as part of Team CodeForIndia.",
  },
  {
    title: "StatNova – Minecraft AI Vibe Coding Challenge",
    organizer: "VIT Bhopal",
    year: "2026",
    index: "14",
    detail:
      "Participated in the Tech Debugging Challenge submission round of StatNova.",
  },
  {
    title: "Secura of YUVA",
    organizer: "SRMIST Trichy",
    year: "2026",
    index: "15",
    detail:
      "Participated in the Secura of YUVA cybersecurity event.",
  },
];

// ==========================================
// EDUCATION
// ==========================================

export const EDUCATION = {
  degree: "Bachelor of Engineering",
  specialization: "Computer Science and Engineering",
  institution: "Karpagam College of Engineering",
  location: "Coimbatore, Tamil Nadu, India",
  status: "Currently Pursuing",
  year: "2025 – 2029",
  focus: [
    "Artificial Intelligence",
    "Machine Learning",
    "Data Structures and Algorithms",
    "Systems Engineering",
    "Software Development",
  ],
};

// ==========================================
// TECHNICAL SKILLS
// ==========================================

export const SKILLS = {
  languages: [
    "Python",
    "C++",
    "Rust",
    "JavaScript",
    "TypeScript",
  ],
  aiMl: [
    "Machine Learning",
    "PyTorch",
    "LLMs",
    "RAG",
    "NLP",
    "Computer Vision",
    "Multi-Agent Systems",
  ],
  backend: [
    "FastAPI",
    "Node.js",
    "Express",
    "REST APIs",
    "MongoDB",
    "SQLite",
  ],
  tools: [
    "Git",
    "GitHub",
    "Docker",
    "VS Code",
    "Linux",
    "Windows",
  ],
  interests: [
    "AI Research",
    "Autonomous Agents",
    "Neural Architectures",
    "Space Technology",
    "Cyber Intelligence",
  ],
};

// ==========================================
// SOCIAL LINKS
// ==========================================

export const SOCIALS = [
  {
    name: "GitHub",
    url: PORTFOLIO_LINKS.github,
  },
  {
    name: "LinkedIn",
    url: PORTFOLIO_LINKS.linkedin,
  },
];
