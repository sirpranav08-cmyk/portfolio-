export type WorldId =
  | "veronica"
  | "pranora"
  | "cybertrace"
  | "tamira"
  | "tamizh-maruthuvam"
  | "cosmos";

export type ProjectStatus =
  | "Active Development"
  | "Prototype"
  | "Research"
  | "In Development"
  | "Concept & Architecture"
  | "Completed";

export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  layer: "input" | "core" | "agent" | "storage" | "output";
  accent?: "blue" | "ice" | "red";
}

export interface ArchitectureFlow {
  from: string;
  to: string;
  label: string;
}

export interface ProjectItem {
  id: WorldId;
  slug: string;
  index: string;
  roman: string;
  name: string;
  subtitle: string;
  category: string;
  year: string;
  status: ProjectStatus;
  shortIntro: string;
  motivation: string;
  problemStatement: string;
  objectives: string[];
  proposedSolution: string;
  architectureNote: string;
  architectureComponents: { title: string; detail: string }[];
  architectureNodes: ArchitectureNode[];
  architectureFlows: ArchitectureFlow[];
  tech: string[];
  implementationNotes: string[];
  keyFeatures: string[];
  plannedFeatures: string[];
  engineeringChallenges: string[];
  technicalDecisions: string[];
  evidenceSummary: string;
  demoNotes: string;
  githubUrl: string | null;
  liveUrl: string | null;
  futureImprovements: string[];
  disclaimer?: string;
  accentHex: string;
  worldLabel: string;
  coordinates: string;
  featured: boolean;
}

export interface AdditionalProjectItem {
  id: string;
  name: string;
  category: string;
  status: ProjectStatus | "Repository Pending Verification";
  summary: string;
  verifiedEvidence: string;
  tech: string[];
  githubUrl: string | null;
}

export type ExperienceStatus =
  | "Active"
  | "Completed"
  | "Selected"
  | "Shortlisted"
  | "Enrolled";

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  org: string;
  period: string;
  location: string;
  status: ExperienceStatus;
  summary: string;
  responsibilities: string[];
  tools: string[];
  evidence: string[];
  certificateNote?: string;
}

export type CredentialCategory =
  | "Courses"
  | "Internships"
  | "Community & Leadership"
  | "Academic";

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  issueDate: string;
  durationOrPeriod: string;
  credentialId: string | null;
  category: CredentialCategory;
  status: "Verified Credential" | "Selection Record" | "Participation";
  skills: string[];
  detail: string;
  assetPath: string | null;
}

export type HackathonCategory =
  | "National-Level"
  | "AI / ML"
  | "Space & Science"
  | "Cybersecurity"
  | "Software Development"
  | "Innovation"
  | "Quizzes & Challenges";

export interface HackathonItem {
  id: string;
  index: string;
  title: string;
  organizer: string;
  institution: string;
  date: string;
  categories: HackathonCategory[];
  status: string;
  teamName: string | null;
  eventId: string | null;
  detail: string;
  assetPath: string | null;
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  recognitionType: string;
  year: string;
  dateOrPeriod: string;
  organization: string;
  teamOrId: string | null;
  summary: string;
  details: string[];
}

export interface LeadershipItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  period: string;
  scope: string;
  contributions: string[];
  credentialId: string | null;
}

export interface ResearchEntry {
  id: string;
  index: string;
  area: string;
  title: string;
  maturity: "Experimental" | "Prototype Validated" | "Architectural Study";
  summary: string;
  technicalNotes: string[];
  pipelineSteps: string[];
  findings: string[];
  limitations: string[];
  futureDirections: string[];
}

// ==========================================
// PERSONAL IDENTITY & LINKS
// ==========================================

export const PORTFOLIO_LINKS = {
  github: "https://github.com/sirpranav08-cmyk",
  linkedin: "https://linkedin.com/in/rk-pranav",
  email: "sirpranav08@gmail.com",
  website: "https://pranavrk.vercel.app",
};

export const PORTRAIT_CONFIG = {
  src: "/rk-pranav.jpeg",
  alt: "Portrait of RK Pranav",
  caption: "RK PRANAV — AI/ML DEVELOPER & AI AGENT ENGINEER",
  location: "Coimbatore, Tamil Nadu, India",
  institution: "Karpagam College of Engineering",
  designation: "AI/ML Developer · AI Agent Engineer · CSE Student",
  specialization: "Artificial Intelligence, Multi-Agent Systems & Software Architecture",
};

export const HERO_IDENTITY = {
  name: "RK PRANAV",
  roles: [
    "AI/ML DEVELOPER",
    "AI AGENT ENGINEER",
    "GENERATIVE AI DEVELOPER",
    "COMPUTER SCIENCE STUDENT",
  ],
  headlineLine1: "ENGINEERING",
  headlineLine2: "THE UNKNOWN.",
  tagline: "Exploring intelligence. Building possibilities. Engineering the future.",
  supporting:
    "I explore the intersection of artificial intelligence, intelligent systems and software engineering — transforming ideas into systems that can think, adapt and solve real-world problems.",
};

export const EDUCATION = {
  degree: "Bachelor of Engineering",
  specialization: "Computer Science and Engineering",
  institution: "Karpagam College of Engineering",
  location: "Coimbatore, Tamil Nadu, India",
  status: "Second-Year CSE Student",
  year: "2025 – 2029",
  focus: [
    "Artificial Intelligence",
    "Machine Learning",
    "Generative AI & LLMs",
    "Multi-Agent Systems & RAG",
    "Backend & Software Architecture",
    "Scientific Computing",
  ],
};

export const ABOUT_DATA = {
  narrative: [
    "I am a second-year Bachelor of Engineering student in Computer Science and Engineering at Karpagam College of Engineering (2025–2029), focused on building practical AI systems end to end rather than treating intelligence as a single API call.",
    "My progression moved from core programming and data structures in Python, Java, and C++ toward designing local-first voice assistants, custom transformer experiments, multi-agent orchestration loops, backend APIs, and scientific data pipelines.",
    "My ambition is to grow into a strong AI/ML engineer capable of designing original, disciplined, and explainable intelligent systems that solve meaningful real-world problems.",
  ],
  approach: [
    {
      step: "01",
      title: "Understand the Underlying Problem",
      detail:
        "Break down failure modes, latency constraints, data boundaries, and human oversight requirements before choosing tools.",
    },
    {
      step: "02",
      title: "Research Possible Approaches",
      detail:
        "Compare local inference, vector memory retrieval, graph modeling, and classical algorithms against the real workload.",
    },
    {
      step: "03",
      title: "Design a Suitable Architecture",
      detail:
        "Separate responsibilities cleanly across transport, reasoning loops, tool registries, memory stores, and user interfaces.",
    },
    {
      step: "04",
      title: "Build & Test Working Implementations",
      detail:
        "Ship executable prototypes—FastAPI services, Python pipelines, desktop shells, and automated smoke tests.",
    },
    {
      step: "05",
      title: "Evaluate Limitations",
      detail:
        "Document where models hallucinate, where bridges remain incomplete, and where deterministic checks are required.",
    },
    {
      step: "06",
      title: "Improve Through Iteration",
      detail:
        "Refine prompts, orchestration boundaries, memory schemas, and performance profiles iteratively.",
    },
  ],
  skillCategories: [
    {
      id: "ai",
      title: "Artificial Intelligence",
      subtitle: "Core modeling, retrieval & agentic workflows",
      extensivelyUsed: [
        "Generative AI",
        "LLM Applications",
        "AI Agents",
        "RAG Systems",
        "Machine Learning",
      ],
      familiarExploring: [
        "Deep Learning",
        "PyTorch Transformers",
        "Computer Vision",
        "Multi-Hypothesis Reasoning",
      ],
    },
    {
      id: "swe",
      title: "Software Engineering",
      subtitle: "Languages & application runtime stacks",
      extensivelyUsed: ["Python", "JavaScript", "TypeScript", "Node.js"],
      familiarExploring: ["C++", "Java", "Rust"],
    },
    {
      id: "infra",
      title: "Infrastructure & Development",
      subtitle: "APIs, vector stores, databases & tooling",
      extensivelyUsed: ["FastAPI", "Git", "GitHub", "API Integration", "ChromaDB"],
      familiarExploring: ["Express.js", "MongoDB", "SQLite", "WebSockets", "Tauri / Electron"],
    },
  ],
};

// Resume compatibility flat list
export const SKILLS = {
  languages: ["Python", "TypeScript", "JavaScript", "Java", "C++", "Rust"],
  aiMl: [
    "Generative AI",
    "LLM Applications",
    "AI Agents",
    "RAG Systems",
    "Machine Learning",
    "Deep Learning",
    "PyTorch",
    "Computer Vision",
  ],
  backend: [
    "FastAPI",
    "Node.js",
    "Express.js",
    "ChromaDB",
    "MongoDB",
    "SQLite",
    "API Integration",
  ],
  tools: ["Git", "GitHub", "Tauri", "Electron", "Ollama", "Linux / Windows"],
  interests: [
    "Multi-Agent Systems",
    "AI Architecture",
    "Reasoning Systems",
    "Scientific Computing",
    "Intelligent Automation",
  ],
};

// ==========================================
// FLAGSHIP PROJECTS (01 – 06)
// ==========================================

export const PROJECTS: ProjectItem[] = [
  {
    id: "veronica",
    slug: "veronica",
    index: "01",
    roman: "I",
    name: "VERONICA",
    subtitle:
      "Very Efficient Robotic Online Network Intelligent Computer Assistant",
    category: "Personal AI Assistant Ecosystem",
    year: "2026",
    status: "Active Development",
    shortIntro:
      "A local-first personal AI assistant ecosystem unifying voice interaction, ChromaDB memory, desktop automation, and tool-using agent loops.",
    motivation:
      "Cloud-only chat interfaces are disconnected from the local filesystem, desktop state, and personal context. VERONICA was built to explore a responsive, privacy-aware desktop assistant running directly alongside the user's workflow.",
    problemStatement:
      "Standard LLM wrappers lack persistent long-term semantic memory, low-latency voice pipelines, and safe structured execution of local desktop, reminder, email, and screen tools.",
    objectives: [
      "Provide a responsive desktop shell connected over WebSocket/HTTP to a Python agent core.",
      "Combine short-term conversation context with ChromaDB-backed long-term semantic recall.",
      "Support local-first speech recognition (Faster-Whisper / SpeechRecognition) and offline neural TTS (Piper).",
      "Expose modular built-in tools with explicit safety boundaries such as shell blocklists.",
    ],
    proposedSolution:
      "A decoupled desktop-to-agent architecture pairing a Tauri/Electron desktop client and web UI with a FastAPI + WebSocket Python backend (`agent/main.py`), running a structured plan-tool-observe agent loop backed by Ollama or routed models.",
    architectureNote:
      "A desktop shell (`src-tauri/src/main.rs` / Electron & HTML UI) communicates via `ws://127.0.0.1:8765` with the Python FastAPI agent server. Inside `agent/`, `core/agent.py` orchestrates reasoning, `memory/manager.py` queries ChromaDB and JSON memory files, `model_router.py` routes model calls, and `tools/registry.py` exposes local capabilities.",
    architectureComponents: [
      {
        title: "Desktop Shell & Interface",
        detail:
          "Tauri (Rust) and Electron/web interface modules (`ui/src/index.html`, `agent/face.html`) providing tray access, hotkeys, and live assistant telemetry.",
      },
      {
        title: "Agent Core & Tool Registry",
        detail:
          "`agent/core/agent.py` executes the plan → tool → observe loop using registered tools (`read_file`, `write_file`, `list_directory`, `run_shell`, `web_search`, `system_info`, `recall_memory`).",
      },
      {
        title: "Voice & Vision Subsystems",
        detail:
          "Faster-Whisper / SpeechRecognition input, Piper ONNX local TTS (`en_US-amy-medium.onnx`), `always_on_mic.py`, and face authentication / screen observation utilities.",
      },
      {
        title: "Memory & Productivity Stores",
        detail:
          "ChromaDB vector retrieval combined with structured local state (`memory.json`, `facts.json`, `reminders.json`, `decisions_log.json`) plus clipboard and activity monitors.",
      },
    ],
    architectureNodes: [
      { id: "voice", label: "Voice / UI Input", role: "Faster-Whisper · Desktop UI", layer: "input", accent: "ice" },
      { id: "ws", label: "FastAPI + WS", role: "ws://127.0.0.1:8765", layer: "core", accent: "blue" },
      { id: "agent", label: "Agent Loop", role: "Plan → Tool → Observe", layer: "core", accent: "blue" },
      { id: "router", label: "Model Router", role: "Ollama · Multi-Model", layer: "agent", accent: "red" },
      { id: "tools", label: "Tool Registry", role: "OS · Files · Web · Mail", layer: "agent", accent: "ice" },
      { id: "memory", label: "Memory Manager", role: "ChromaDB + JSON State", layer: "storage", accent: "blue" },
    ],
    architectureFlows: [
      { from: "voice", to: "ws", label: "Audio / Text Prompt" },
      { from: "ws", to: "agent", label: "Session Dispatch" },
      { from: "agent", to: "router", label: "Inference Routing" },
      { from: "agent", to: "tools", label: "Tool Invocation" },
      { from: "agent", to: "memory", label: "Recall & Persist" },
    ],
    tech: [
      "Python",
      "FastAPI",
      "WebSockets",
      "ChromaDB",
      "Faster-Whisper",
      "Ollama",
      "Electron",
      "Tauri / Rust",
      "Piper TTS",
    ],
    implementationNotes: [
      "Implemented `agent/main.py` FastAPI + WebSocket backend (`ws://127.0.0.1:8765`) with modular `core/`, `memory/`, and `tools/` packages.",
      "Integrated ChromaDB semantic memory alongside JSON stores for facts, reminders, emotion/rational state, and decision logs.",
      "Added desktop automation helpers including `clipboard_monitor.py`, `activity_monitor.py`, `hotkey_listener.py`, and `face_auth.py`.",
      "Configured model routing (`model_router.py`, `multi_model.py`) supporting local Ollama models (LLaMA 3, Phi-3, Gemma 2, CodeLlama).",
    ],
    keyFeatures: [
      "Voice input & local neural speech synthesis",
      "Long-term semantic recall via ChromaDB",
      "Built-in file, shell (with blocklist), web search, and system info tools",
      "Reminders, email integration modules, and desktop utility monitors",
      "Multi-model routing and configurable agent parameters",
    ],
    plannedFeatures: [
      "Full Playwright browser automation pipeline (on roadmap)",
      "Dockerized code execution sandbox (on roadmap)",
      "Automated multi-agent task splitting & third-party plugin SDK (on roadmap)",
    ],
    engineeringChallenges: [
      "Balancing low-latency voice transcription with local LLM inference memory budgets.",
      "Preventing unsafe shell execution while preserving useful developer automation.",
      "Keeping short-term context windows concise while surfacing relevant ChromaDB memories.",
    ],
    technicalDecisions: [
      "Used WebSocket transport between the desktop shell and Python backend for streaming responsiveness.",
      "Separated memory into ephemeral turn history, structured JSON state, and ChromaDB vector recall.",
      "Enforced a shell command blocklist inside `tools/registry.py` rather than unrestricted OS execution.",
    ],
    evidenceSummary:
      "Public repository `VERONICA-AI` contains the full Python agent backend, Tauri/Electron UI assets, Piper ONNX voice model, memory manager, and tool modules.",
    demoNotes: "Desktop and local WebSocket execution documented in repository README.",
    githubUrl: "https://github.com/sirpranav08-cmyk/VERONICA-AI",
    liveUrl: null,
    futureImprovements: [
      "Complete Docker sandboxing for untrusted code execution.",
      "Finish Playwright browser agent integration and scheduled background triggers.",
      "Unify inference bridge with custom PRANAV-LLM checkpoints from PRANORA.",
    ],
    accentHex: "#2563EB",
    worldLabel: "Obsidian & Electric-Blue Neural Core",
    coordinates: "NODE 01 · LOCAL AGENT CORE",
    featured: true,
  },
  {
    id: "pranora",
    slug: "pranora",
    index: "02",
    roman: "II",
    name: "PRANORA",
    subtitle:
      "Personal Responsive Artificial Neural Orchestrator and Reasoning Architecture",
    category: "Experimental AI Architecture",
    year: "2026",
    status: "Research",
    shortIntro:
      "An experimental orchestration and custom language-model workspace uniting a from-scratch PyTorch transformer (`PRANAV-LLM`) with the `VERONICA` assistant runtime.",
    motivation:
      "Relying exclusively on third-party pretrained models obscures how tokenization, attention layers, and SFT alignment affect downstream agent orchestration. PRANORA investigates owning both the model training pipeline and the orchestration layer.",
    problemStatement:
      "Connecting custom-trained small language models and bilingual (English + Tamil) tokenizers into an existing tool-using assistant requires a clean inference adapter without breaking local assistant reliability.",
    objectives: [
      "Train and validate a custom PyTorch transformer (`PRANAV-LLM`) with a custom tokenizer (`pranav_tokenizer.json`).",
      "Explore bilingual English and Tamil supervised fine-tuning (`data/sft/en`, `data/sft/ta`).",
      "Co-locate model checkpoints and assistant runtime in one reproducible monorepo.",
      "Design a modular inference adapter separating reasoning orchestration from runtime tools.",
    ],
    proposedSolution:
      "A two-pillar architecture combining `PRANAV-LLM/` (model layers, custom tokenizer, SFT scripts, smoke tests) and `VERONICA/` (Rust Tauri shell + Python assistant runtime), staged for adapter-based inference integration.",
    architectureNote:
      "Currently organized as a shared workspace with `PRANAV-LLM/` handling tokenization, transformer training, and learning-rate/generation experiments, while `VERONICA/` maintains its Ollama-backed assistant loop. The inference bridge linking both is under active design.",
    architectureComponents: [
      {
        title: "PRANAV-LLM Core",
        detail:
          "Custom PyTorch model (`model/pranav_llm.py`, `model/layers.py`, `config/model_config.py`) with `smoke_test.py` validation.",
      },
      {
        title: "Custom Tokenizer & Bilingual SFT",
        detail:
          "Dedicated tokenizer (`tokenizer/train_tokenizer.py`, `pranav_tokenizer.json`) and EN/TA SFT datasets (`training/sft/train.py`, `lr_experiment.py`).",
      },
      {
        title: "VERONICA Assistant Workspace",
        detail:
          "Preserved assistant backend, Rust desktop shell (`src-tauri`), voice modules, and tool execution pipelines.",
      },
      {
        title: "Orchestration & Reasoning Bridge (In Progress)",
        detail:
          "Planned inference adapter to expose `PRANAV-LLM` checkpoints to the orchestration loop alongside Ollama models.",
      },
    ],
    architectureNodes: [
      { id: "corpus", label: "EN / TA Corpora", role: "SFT & Pretraining Data", layer: "input", accent: "ice" },
      { id: "tok", label: "Tokenizer", role: "pranav_tokenizer.json", layer: "core", accent: "blue" },
      { id: "llm", label: "PRANAV-LLM", role: "PyTorch Transformer", layer: "core", accent: "blue" },
      { id: "bridge", label: "Inference Bridge", role: "Planned Adapter Layer", layer: "agent", accent: "red" },
      { id: "orch", label: "VERONICA Runtime", role: "Rust Shell + Tools", layer: "output", accent: "ice" },
    ],
    architectureFlows: [
      { from: "corpus", to: "tok", label: "Token Training" },
      { from: "tok", to: "llm", label: "Token IDs" },
      { from: "llm", to: "bridge", label: "Checkpoint Inference (WIP)" },
      { from: "bridge", to: "orch", label: "Reasoning & Tool Dispatch" },
    ],
    tech: [
      "Rust",
      "Python",
      "PyTorch",
      "Custom Tokenizer",
      "SFT Training",
      "AI Orchestration",
      "Tauri",
      "Ollama",
    ],
    implementationNotes: [
      "Implemented `PRANAV-LLM` transformer layers, model config, custom tokenizer training/testing, and SFT training pipelines for English and Tamil.",
      "Preserved existing `VERONICA` runtime and checkpoints cleanly inside the unified `PRANORA` workspace (`INTEGRATION_STATUS.md`).",
      "Added `generation_experiment.py` and `lr_experiment.py` to evaluate decoding and learning-rate behavior.",
    ],
    keyFeatures: [
      "From-scratch PyTorch transformer and custom tokenizer pipeline",
      "English & Tamil supervised fine-tuning experiment suite",
      "Co-located Rust/Python assistant workspace for orchestration testing",
      "Explicit separation of validated model experiments vs integration milestones",
    ],
    plannedFeatures: [
      "Tested `PRANAV-LLM` to `VERONICA` runtime inference bridge (not yet completed)",
      "Unified desktop assistant UI and persistent cross-session reasoning memory",
      "Multimodal vision integration and expanded benchmark evaluation",
    ],
    engineeringChallenges: [
      "Small custom transformers require strict SFT curation to generate reliable tool-call structures.",
      "Maintaining non-breaking operation of VERONICA while developing an experimental model adapter.",
    ],
    technicalDecisions: [
      "Kept `PRANAV-LLM` and `VERONICA` decoupled inside one workspace until the inference adapter passes standalone validation.",
      "Documented integration status transparently (`INTEGRATION_STATUS.md`) rather than prematurely swapping Ollama out.",
    ],
    evidenceSummary:
      "Public repository documents `PRANAV-LLM` source modules, EN/TA datasets, tokenizer files, and `VERONICA` workspace with explicit integration status.",
    demoNotes: "Independent model smoke tests and SFT experiments runnable locally via Python.",
    githubUrl:
      "https://github.com/sirpranav08-cmyk/Personal-Responsive-Artificial-Neural-Orchestrator-and-Reasoning-Architecture-PRANORA-",
    liveUrl: null,
    futureImprovements: [
      "Complete and benchmark the PRANAV-to-VERONICA inference adapter.",
      "Expand bilingual EN/TA reasoning evaluation datasets.",
    ],
    disclaimer:
      "PRANORA is an ongoing experimental AI architecture; full runtime bridge integration between PRANAV-LLM and VERONICA is still in progress.",
    accentHex: "#60A5FA",
    worldLabel: "Multi-Node Neural Orchestration Lattice",
    coordinates: "NODE 02 · REASONING ENGINE",
    featured: true,
  },
  {
    id: "cybertrace",
    slug: "cybertrace",
    index: "03",
    roman: "III",
    name: "CYBERTRACE AI",
    subtitle: "Supervisor-Led Multi-Agent Cyber Investigation Architecture",
    category: "AI-Assisted Cyber Investigation",
    year: "2026",
    status: "Concept & Architecture",
    shortIntro:
      "An AI-assisted digital investigation architecture exploring ten specialized analytical agents coordinated by a central supervisor under mandatory human oversight.",
    motivation:
      "Digital investigations generate fragmented artifacts—logs, domains, metadata, timelines, and entity relationships—that overwhelm manual triage when correlated across tools.",
    problemStatement:
      "Single-prompt AI summaries lack specialization, auditability, and privacy safeguards required when inspecting sensitive investigative evidence.",
    objectives: [
      "Design a supervisor-based multi-agent topology coordinating 10 focused investigative sub-agents.",
      "Prioritize local AI execution so sensitive case artifacts do not leave controlled environments.",
      "Require traceable evidence links and human-in-the-loop review before any conclusion is accepted.",
    ],
    proposedSolution:
      "A central Supervisor Agent decomposes an investigation case into scoped tasks across ten specialized agents (ingestion, metadata, timeline, entity graph, IOC correlation, anomaly triage, NLP context, provenance, explainability, and reporting), consolidating outputs for human analysts.",
    architectureNote:
      "A hierarchical supervisor topology where all 10 domain agents report structured evidence packets back to the central Supervisor, which enforces consistency checks and formats an explainable dossier for human sign-off.",
    architectureComponents: [
      {
        title: "Central Supervisor Agent",
        detail:
          "Decomposes case objectives, routes tasks across the 10 specialized agents, resolves conflicts, and enforces human review gates.",
      },
      {
        title: "Ten Specialized Investigation Agents",
        detail:
          "Artifact Parser, Metadata Extractor, Timeline Builder, Entity Graph Mapper, Pattern Correlator, Anomaly Screener, Text/NLP Analyst, Provenance Auditor, Explainability Narrator, and Case Reporter.",
      },
      {
        title: "Local AI & Privacy Boundary",
        detail:
          "Designed around local model execution so raw evidence payloads remain offline and auditable.",
      },
      {
        title: "Human Oversight & Explainability Gate",
        detail:
          "Every synthesized lead links back to source evidence records; analysts validate or reject findings manually.",
      },
    ],
    architectureNodes: [
      { id: "ingest", label: "Evidence Input", role: "Logs · Artifacts · Metadata", layer: "input", accent: "ice" },
      { id: "sup", label: "Central Supervisor", role: "Task Delegation & Synthesis", layer: "core", accent: "red" },
      { id: "a1", label: "Forensic & Graph Agents (1–5)", role: "Parser · Metadata · Timeline · Graph · IOC", layer: "agent", accent: "blue" },
      { id: "a2", label: "Analysis & Audit Agents (6–10)", role: "Anomaly · NLP · Provenance · Explain · Report", layer: "agent", accent: "blue" },
      { id: "local", label: "Local LLM Runtime", role: "Offline Privacy Boundary", layer: "storage", accent: "ice" },
      { id: "human", label: "Human Analyst Gate", role: "Verification & Sign-off", layer: "output", accent: "red" },
    ],
    architectureFlows: [
      { from: "ingest", to: "sup", label: "Sanitized Case Package" },
      { from: "sup", to: "a1", label: "Sub-tasks 01–05" },
      { from: "sup", to: "a2", label: "Sub-tasks 06–10" },
      { from: "a1", to: "local", label: "Local Inference" },
      { from: "a2", to: "human", label: "Explainable Evidence Trace" },
    ],
    tech: [
      "Multi-Agent Architecture",
      "Python",
      "FastAPI",
      "Graph Analysis",
      "Local LLMs",
      "Explainable AI",
      "Human-in-the-Loop",
    ],
    implementationNotes: [
      "Designed the 10-agent supervisor coordination protocol and evidence-correlation workflow.",
      "Defined strict separation between automated signal correlation and human analyst decision-making.",
    ],
    keyFeatures: [
      "Central supervisor orchestrating 10 specialized analytical roles",
      "Structured evidence-analysis and entity-relationship workflow",
      "Local-first execution concept for evidence privacy",
      "Explainability traces and mandatory human-in-the-loop review",
    ],
    plannedFeatures: [
      "End-to-end production backend benchmarking on standardized forensic datasets",
      "Role-based access controls and immutable audit-log persistence",
    ],
    engineeringChallenges: [
      "Preventing cascading false positives when multiple agents share intermediate hypotheses.",
      "Ensuring deterministic auditability when LLMs assist in narrative summarization.",
    ],
    technicalDecisions: [
      "Adopted a central supervisor instead of peer-to-peer agent chatter to keep task state traceable.",
      "Mandated local inference boundaries and explicit human oversight gates in the design.",
    ],
    evidenceSummary:
      "Architectural concept and multi-agent investigation design documented in portfolio; repository not currently published publicly.",
    demoNotes: "Interactive 10-agent supervisor topology available in this case study.",
    githubUrl: null,
    liveUrl: null,
    futureImprovements: [
      "Publish reference simulation harness with synthetic investigation test cases.",
      "Benchmark supervisor routing latency under local quantized models.",
    ],
    disclaimer:
      "CYBERTRACE AI is an independent architectural concept and development prototype. It is NOT deployed by any police department or law enforcement agency.",
    accentHex: "#E11D48",
    worldLabel: "Crimson & Electric-Blue Investigation Lattice",
    coordinates: "NODE 03 · SUPERVISOR TOPOLOGY",
    featured: true,
  },
  {
    id: "tamira",
    slug: "tamira",
    index: "04",
    roman: "IV",
    name: "TAMIRA AI",
    subtitle: "Tamil & Indian Historical Knowledge Intelligence Engine",
    category: "Tamil & Indian Historical Knowledge Engine",
    year: "2026",
    status: "In Development",
    shortIntro:
      "A structured cultural knowledge exploration project dedicated to Tamil and Indian history—connecting Chola heritage, archaeological records, and the 63 Nayanmars.",
    motivation:
      "Rich historical records on Rajaraja Chola I, temple epigraphy, archaeological sites, and the 63 Nayanmars are scattered across dense texts and inconsistent digital archives.",
    problemStatement:
      "Generic search engines return disconnected articles rather than preserving chronological, dynastic, architectural, and literary lineages in Tamil heritage.",
    objectives: [
      "Organize verified historical entities—such as Rajaraja Chola I, Chola temples, inscriptions, and the 63 Nayanmars—into an interconnected knowledge graph.",
      "Support contextual research workflows linking rulers, eras, archaeological artifacts, and cultural traditions.",
      "Make Tamil and Indian historical exploration intuitive for students and researchers.",
    ],
    proposedSolution:
      "A knowledge-engine architecture combining curated historical source modeling, entity-relationship graphs, and structured narrative presentation.",
    architectureNote:
      "Curated historical records flow through an entity normalization layer into a relational/graph knowledge store, enabling multi-hop exploration across dynasties, temples, archaeological sites, and saint lineages.",
    architectureComponents: [
      {
        title: "Historical Research & Curation Layer",
        detail:
          "Structured ingestion of verified references on Chola history, Rajaraja Chola I, temple architecture, and the 63 Nayanmars.",
      },
      {
        title: "Entity & Lineage Knowledge Graph",
        detail:
          "Maps relationships across rulers, inscriptions, geographic sites, literary works, and historical periods.",
      },
      {
        title: "Exploration & Presentation Interface",
        detail:
          "Interactive timelines, entity dossiers, and cross-referenced cultural heritage views.",
      },
    ],
    architectureNodes: [
      { id: "sources", label: "Historical Records", role: "Epigraphy · Archaeology · Texts", layer: "input", accent: "ice" },
      { id: "curator", label: "Entity Normalization", role: "Rulers · Sites · 63 Nayanmars", layer: "core", accent: "blue" },
      { id: "kg", label: "Knowledge Graph", role: "Temporal & Cultural Links", layer: "storage", accent: "blue" },
      { id: "query", label: "Retrieval Engine", role: "Contextual Lineage Lookup", layer: "agent", accent: "red" },
      { id: "ui", label: "Heritage Explorer", role: "Interactive Research View", layer: "output", accent: "ice" },
    ],
    architectureFlows: [
      { from: "sources", to: "curator", label: "Source Verification" },
      { from: "curator", to: "kg", label: "Graph Indexing" },
      { from: "kg", to: "query", label: "Multi-hop Traversal" },
      { from: "query", to: "ui", label: "Structured Presentation" },
    ],
    tech: [
      "Knowledge Graphs",
      "Python",
      "NLP",
      "SQLite",
      "React",
      "Historical Data Modeling",
    ],
    implementationNotes: [
      "Structured domain taxonomy covering Rajaraja Chola I, Chola archaeological heritage, and the 63 Nayanmars.",
      "Designed relationship schemas connecting historical figures, monuments, and inscriptions.",
    ],
    keyFeatures: [
      "Focused curation of Tamil and Indian historical lineages",
      "Dedicated entries for Rajaraja Chola I and the 63 Nayanmars",
      "Archaeological and temple heritage cross-referencing",
      "Structured research presentation workflow",
    ],
    plannedFeatures: [
      "Tamil-script semantic retrieval and bilingual citation linking",
      "Public repository release after dataset validation",
    ],
    engineeringChallenges: [
      "Reconciling differing historical chronologies and transliterations across Tamil and English sources.",
      "Separating verified archaeological evidence from folklore in knowledge-graph edges.",
    ],
    technicalDecisions: [
      "Prioritized explicit source attribution per entity edge instead of ungrounded LLM generation.",
    ],
    evidenceSummary:
      "Active cultural knowledge-engine initiative; public dataset and codebase organization ongoing.",
    demoNotes: "Knowledge-engine workflow documented in architecture view.",
    githubUrl: null,
    liveUrl: null,
    futureImprovements: [
      "Integrate verified epigraphic corpora and bilingual Tamil/English search.",
    ],
    accentHex: "#60A5FA",
    worldLabel: "Epigraphic Knowledge Constellation",
    coordinates: "10.7870° N · 79.1378° E",
    featured: true,
  },
  {
    id: "tamizh-maruthuvam",
    slug: "tamizh-maruthuvam",
    index: "05",
    roman: "V",
    name: "TAMIZH MARUTHUVAM AI",
    subtitle: "Bilingual Traditional Tamil Medicine Educational Platform",
    category: "Traditional Medicine Knowledge Platform",
    year: "2026",
    status: "In Development",
    shortIntro:
      "A bilingual Tamil and English educational knowledge platform organizing traditional Siddha and Ayurveda concepts for accessible learning and structured information retrieval.",
    motivation:
      "Traditional Tamil medical literature in Siddha and Ayurveda contains rich botanical and cultural knowledge, yet learners often struggle with fragmented terminology across Tamil and English.",
    problemStatement:
      "Unverified health chatbots risk offering unsafe medical advice; there is a need for an explicitly educational, well-organized reference platform focused on traditional concepts rather than diagnosis.",
    objectives: [
      "Provide a clean bilingual Tamil and English learning experience.",
      "Organize Siddha and Ayurveda concepts, herbs, and classical principles systematically.",
      "Ensure transparent educational information retrieval with clear non-clinical boundaries.",
    ],
    proposedSolution:
      "A structured bilingual knowledge base pairing categorized Siddha and Ayurveda reference entries with Tamil/English concept mapping and educational retrieval.",
    architectureNote:
      "Bilingual terminology indexes map Tamil classical terms and English equivalents to curated educational modules, ensuring retrieved content remains grounded in reference material.",
    architectureComponents: [
      {
        title: "Bilingual Tamil / English Taxonomy",
        detail:
          "Synchronized terminology and topic cards bridging Tamil script and English explanations.",
      },
      {
        title: "Knowledge Organization Layer",
        detail:
          "Structured indexing across Siddha foundations, Ayurveda principles, and botanical references.",
      },
      {
        title: "Educational Retrieval Safeguards",
        detail:
          "Built-in framing that restricts outputs to educational reference and blocks diagnostic claims.",
      },
    ],
    architectureNodes: [
      { id: "texts", label: "Reference Corpus", role: "Siddha & Ayurveda Concepts", layer: "input", accent: "ice" },
      { id: "bilingual", label: "Bilingual Indexer", role: "Tamil ↔ English Mapping", layer: "core", accent: "blue" },
      { id: "kb", label: "Structured Knowledge Base", role: "Categorized Topics", layer: "storage", accent: "blue" },
      { id: "guard", label: "Educational Guardrail", role: "Non-Diagnostic Scope", layer: "agent", accent: "red" },
      { id: "portal", label: "Bilingual Learning UI", role: "Search & Study Cards", layer: "output", accent: "ice" },
    ],
    architectureFlows: [
      { from: "texts", to: "bilingual", label: "Term Alignment" },
      { from: "bilingual", to: "kb", label: "Topic Structuring" },
      { from: "kb", to: "guard", label: "Reference Retrieval" },
      { from: "guard", to: "portal", label: "Educational Display" },
    ],
    tech: [
      "Bilingual NLP",
      "Tamil / English UI",
      "Knowledge Organization",
      "Information Retrieval",
      "Python",
      "Web Architecture",
    ],
    implementationNotes: [
      "Designed bilingual Tamil and English information architecture for Siddha and Ayurveda learning modules.",
      "Structured retrieval concepts with explicit non-diagnostic educational disclaimers.",
    ],
    keyFeatures: [
      "Bilingual Tamil and English exploration experience",
      "Structured organization of Siddha and Ayurveda concepts",
      "Educational information retrieval workflow",
      "Strict non-clinical, educational-only safety framing",
    ],
    plannedFeatures: [
      "Expanded bilingual glossary with verified classical citations",
      "Public release once terminology review is complete",
    ],
    engineeringChallenges: [
      "Accurately aligning classical Tamil Siddha terms with modern English descriptions without losing nuance.",
      "Preventing users from misinterpreting educational reference content as medical advice.",
    ],
    technicalDecisions: [
      "Built explicit non-diagnostic guardrails and curated topic structures instead of open-ended medical Q&A.",
    ],
    evidenceSummary:
      "Educational platform design and bilingual knowledge organization documented in portfolio.",
    demoNotes: "Bilingual concept architecture documented in case study.",
    githubUrl: null,
    liveUrl: null,
    futureImprovements: [
      "Add verified scholarly references and pronunciation audio for Tamil terms.",
    ],
    disclaimer:
      "STRICTLY EDUCATIONAL: Tamizh Maruthuvam AI is an educational knowledge platform exploring traditional Siddha and Ayurveda concepts. It is NOT a medical diagnostic, clinical, or treatment system.",
    accentHex: "#2563EB",
    worldLabel: "Bilingual Knowledge Harmonic Matrix",
    coordinates: "NODE 05 · BILINGUAL ARCHIVE",
    featured: true,
  },
  {
    id: "cosmos",
    slug: "cosmos",
    index: "06",
    roman: "VI",
    name: "COSMOS",
    subtitle: "Cognitive Observation & Sky-Motion Investigation System",
    category: "AI-Assisted Scientific Exploration",
    year: "2026",
    status: "Prototype",
    shortIntro:
      "An AI-driven astronomical image investigation engine built for FITS sky-survey exploration—detecting frame differences, mapping WCS coordinates, and weighing competing hypotheses without overclaiming discoveries.",
    motivation:
      "Modern sky surveys produce far more images than astronomers can manually inspect, and most candidate detections turn out to be noise, cosmic-ray artifacts, or stationary known sources.",
    problemStatement:
      "Automated astronomical pipelines need calibrated image alignment, difference imaging, World Coordinate System (WCS) mapping, and cautious evidence-weighted reasoning that never mislabels noise as a discovery.",
    objectives: [
      "Load, clean, align, and compare 512 × 512 astronomical FITS frames.",
      "Detect residual flux changes and map pixel coordinates to celestial RA/Dec via WCS.",
      "Evaluate competing explanations (moving object vs. stationary vs. artifact vs. transient).",
      "Trace every confidence score back to explicit, auditable scientific evidence.",
    ],
    proposedSolution:
      "A Python scientific pipeline (`science_engine/`) paired with a multi-hypothesis autonomous investigation loop (`agi/`, `reasoning/`) and Flask inspection dashboard (`dashboard/app.py`) built for NASA Space Apps Challenge (Team CodeForIndia).",
    architectureNote:
      "FITS frames enter `science_engine/` (`fits_reader.py` → `preprocessing.py` → `alignment.py` via FFT cross-correlation → `difference.py` → `source_detection.py` → `wcs_mapper.py`). Detections pass to `reasoning/` & `agi/` (`hypothesis_manager.py`, `evidence_bridge.py`, `autonomous_loop.py`) to score competing hypotheses and generate cautious reports.",
    architectureComponents: [
      {
        title: "Science Engine (`science_engine/`)",
        detail:
          "Astropy FITS ingestion (`data/sample.fits`, `wcs_test.fits`), SciPy `ndimage` preprocessing, FFT cross-correlation alignment, difference imaging, source matching, and WCS RA/Dec mapping.",
      },
      {
        title: "Autonomous Investigation Loop (`agi/`)",
        detail:
          "`autonomous_loop.py`, `hypothesis_manager.py`, `action_planner.py`, and `reflection.py` identify evidence gaps and iterate checks.",
      },
      {
        title: "Evidence & Cautious Reporting (`reasoning/`, `language/`)",
        detail:
          "Weighs moving-object, stationary, artifact, and transient hypotheses; stores runs in `cosmos_memory.json` and renders via `dashboard/app.py`.",
      },
    ],
    architectureNodes: [
      { id: "fits", label: "512×512 FITS Input", role: "Astropy io.fits · WCS", layer: "input", accent: "ice" },
      { id: "align", label: "Clean & Align", role: "SciPy · FFT Cross-Corr", layer: "core", accent: "blue" },
      { id: "diff", label: "Diff & Detect", role: "Residuals · RA/Dec Map", layer: "core", accent: "blue" },
      { id: "hyp", label: "Hypothesis Reasoner", role: "Moving vs Artifact vs Transient", layer: "agent", accent: "red" },
      { id: "report", label: "Cautious Report", role: "Evidence-Weighted Output", layer: "output", accent: "ice" },
    ],
    architectureFlows: [
      { from: "fits", to: "align", label: "Frame Pair" },
      { from: "align", to: "diff", label: "Sub-pixel Registration" },
      { from: "diff", to: "hyp", label: "Candidate Flux & Motion" },
      { from: "hyp", to: "report", label: "Audited Confidence" },
    ],
    tech: [
      "Python 3.10+",
      "Astropy (FITS / WCS)",
      "NumPy",
      "SciPy",
      "Flask Dashboard",
      "FFT Cross-Correlation",
      "Hypothesis Reasoning",
    ],
    implementationNotes: [
      "Implemented `science_engine/` modules covering `fits_reader.py`, `preprocessing.py`, `alignment.py`, `difference.py`, `source_detection.py`, `source_matching.py`, `wcs_mapper.py`, and `motion_tracker.py`.",
      "Built `create_test_fits.py`, `create_wcs_test.py`, and unit tests (`test_alignment.py`, `test_action_planner.py`, `test_artifact_evidence.py`).",
      "Implemented JSON memory (`cosmos_memory.json`) and web dashboard (`dashboard/app.py`) for inspection.",
      "Developed during NASA Space Apps Challenge 2026 exploration (Team CodeForIndia, Global Nominee recognition).",
    ],
    keyFeatures: [
      "512 × 512 FITS frame preprocessing, alignment, and difference imaging",
      "Celestial RA/Dec coordinate projection via Astropy WCS",
      "Multi-hypothesis competition (moving object, stationary, artifact, transient)",
      "Cautious scientific reporting grounded in traceable evidence",
    ],
    plannedFeatures: [
      "Automated validation across multi-epoch infrared survey tiles (e.g., SPHEREx-inspired formats)",
      "Interactive multi-band FITS overlay tools in the web dashboard",
    ],
    engineeringChallenges: [
      "Distinguishing genuine sub-pixel object motion from residual alignment errors or detector artifacts.",
      "Preventing autonomous reasoning loops from inflating confidence on sparse detections.",
    ],
    technicalDecisions: [
      "Used FFT cross-correlation alignment and explicit artifact-evidence tests before running hypothesis scoring.",
      "Built an interactive 512 × 512 synthetic FITS inspection canvas in this portfolio to visualize the exact pipeline stages.",
    ],
    evidenceSummary:
      "Public repository `cosmos` includes the complete Python `science_engine/`, `agi/` loop, FITS test generators, sample `.fits` datasets, and unit tests.",
    demoNotes:
      "Includes an interactive 512 × 512 synthetic FITS pipeline simulator in the case study view demonstrating alignment, difference imaging, and hypothesis scoring.",
    githubUrl: "https://github.com/sirpranav08-cmyk/cosmos",
    liveUrl: null,
    futureImprovements: [
      "Evaluate against larger public astronomical survey benchmarks.",
      "Extend multi-epoch orbital consistency checks.",
    ],
    disclaimer:
      "Research prototype inspired by astronomical FITS survey workflows. No confirmed astronomical discoveries are claimed, and there is no official affiliation with NASA or SPHEREx.",
    accentHex: "#60A5FA",
    worldLabel: "Deep-Space Astrometric Analysis Field",
    coordinates: "ORBIT 06 · 512×512 FITS",
    featured: true,
  },
];

// ==========================================
// ADDITIONAL PROJECTS
// ==========================================

export const ADDITIONAL_PROJECTS: AdditionalProjectItem[] = [
  {
    id: "spacewatching",
    name: "SpaceWatching",
    category: "Space Telemetry & AI Research",
    status: "Research",
    summary:
      "Python space-monitoring and satellite simulation workspace combining `satellite_simulator.py`, `spacewatch_brain.py`, training/evaluation scripts, security honeypot tests, and curated aerospace AI research papers.",
    verifiedEvidence:
      "Verified in public GitHub repository `sirpranav08-cmyk/SpaceWatching` (Python modules + aerospace literature corpus on satellite telemetry, space debris, and foundation models in space).",
    tech: ["Python", "Simulation", "ML Training", "Anomaly Detection", "Space AI"],
    githubUrl: "https://github.com/sirpranav08-cmyk/SpaceWatching",
  },
  {
    id: "codetrack",
    name: "CodeTrack",
    category: "Full-Stack Developer Analytics",
    status: "Completed",
    summary:
      "Centralized full-stack competitive programming progress tracker monitoring and analyzing profiles across Codeforces, AtCoder, LeetCode, and CodeChef with Excel reporting.",
    verifiedEvidence:
      "Verified in public GitHub repository `sirpranav08-cmyk/CodeTrack` (React 18 + Vite + Recharts frontend; FastAPI + SQLAlchemy + Pandas + OpenPyXL backend with API tests).",
    tech: ["React", "FastAPI", "SQLAlchemy", "Recharts", "SQLite / PostgreSQL"],
    githubUrl: "https://github.com/sirpranav08-cmyk/CodeTrack",
  },
  {
    id: "ai-chat-assistant",
    name: "AI-Chat-Assistant",
    category: "Conversational AI Application",
    status: "Repository Pending Verification",
    summary:
      "Interactive conversational AI assistant workspace exploring prompt handling, structured dialogue UI, and LLM API integration.",
    verifiedEvidence:
      "Tracked in portfolio project index; dedicated public repository link pending upload/verification.",
    tech: ["Python / JS", "LLM APIs", "Conversational UI"],
    githubUrl: null,
  },
  {
    id: "travelloop",
    name: "TravelLoop",
    category: "Intelligent Travel & Planning",
    status: "Repository Pending Verification",
    summary:
      "Travel itinerary and route exploration application concept focused on structured trip planning and user workflows.",
    verifiedEvidence:
      "Tracked in portfolio project index; dedicated public repository link pending upload/verification.",
    tech: ["TypeScript", "Web Application", "API Integration"],
    githubUrl: null,
  },
  {
    id: "sentilens",
    name: "SentiLens",
    category: "NLP & Sentiment Analysis",
    status: "Repository Pending Verification",
    summary:
      "Text sentiment and emotion signal analysis project exploring classification workflows and readable feedback summaries (alongside Tanglish emotion detection experiments).",
    verifiedEvidence:
      "Related experiment `tanglish-emotion-detection` present on GitHub; standalone `SentiLens` repository pending upload/verification.",
    tech: ["Python", "NLP", "Sentiment Classification"],
    githubUrl: null,
  },
  {
    id: "stocksense",
    name: "StockSense",
    category: "Financial Data Exploration",
    status: "Repository Pending Verification",
    summary:
      "Market time-series exploration and analytics project investigating trend visualization and predictive modeling workflows.",
    verifiedEvidence:
      "Tracked in portfolio project index; dedicated public repository link pending upload/verification.",
    tech: ["Python", "Data Analysis", "Visualization"],
    githubUrl: null,
  },
  {
    id: "syncsoul-backend",
    name: "SyncSoul Backend",
    category: "Backend & API Architecture",
    status: "Repository Pending Verification",
    summary:
      "Backend service architecture focused on structured API endpoints, data synchronization, and persistent storage workflows.",
    verifiedEvidence:
      "Tracked in portfolio project index; dedicated public repository link pending upload/verification.",
    tech: ["Node.js / FastAPI", "REST APIs", "Database Modeling"],
    githubUrl: null,
  },
];

// ==========================================
// EXPERIENCE — PROFESSIONAL JOURNEY
// ==========================================

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "queens-of-change",
    index: "01",
    role: "AI Agent Developer Intern",
    org: "Queens Of Change Foundation",
    period: "October 2026 – Present",
    location: "Remote",
    status: "Active",
    summary:
      "Developing and contributing to AI agent workflows, onboarding automation, and role-oriented productivity systems.",
    responsibilities: [
      "Worked on the design and implementation of three AI agents.",
      "Contributed to onboarding workflows and role-related automation tasks.",
      "Reported internal workflow productivity improvement of 69% (reported project outcome, not an independently audited benchmark).",
    ],
    tools: ["Python", "AI Agents", "LLM Workflows", "Automation"],
    evidence: [
      "Active internship role (October 2026 – Present)",
      "Three AI agents contributed across onboarding & role workflows",
      "69% productivity improvement documented as a reported result",
    ],
  },
  {
    id: "in-amigos",
    index: "02",
    role: "Artificial Intelligence Research Intern",
    org: "InAmigos Foundation",
    period: "Selection: 19 December 2026",
    location: "Remote",
    status: "Selected",
    summary:
      "Selected for an Artificial Intelligence Research Internship at InAmigos Foundation. Explicitly tracked as a verified selection rather than completed employment.",
    responsibilities: [
      "Received official selection certificate dated 19 December 2026.",
      "Scoped for AI research tasks; onboarding and completion milestones tracked separately.",
    ],
    tools: ["AI Research", "Machine Learning", "Python"],
    evidence: [
      "Selection certificate dated 19 December 2026",
      "Distinguished from confirmed/completed internship tenure",
    ],
    certificateNote: "Selection certificate recorded (19 December 2026).",
  },
  {
    id: "axlero",
    index: "03",
    role: "Data Science Intern",
    org: "Axlero Solutions",
    period: "26 October 2026 – 26 January 2027 (Recorded)",
    location: "Remote · Part-Time",
    status: "Shortlisted",
    summary:
      "Shortlisted for a remote, part-time Data Science Intern engagement. Joining and completion status remain unverified and are not claimed as completed work.",
    responsibilities: [
      "Recorded remote, part-time Data Science Intern opportunity window (26 October 2026 – 26 January 2027).",
      "Previously shortlisted; official joining confirmation and completion documentation pending verification.",
    ],
    tools: ["Data Science", "Python", "Analytics"],
    evidence: [
      "Shortlisted status explicitly labeled",
      "Joining and completion status unverified",
    ],
  },
  {
    id: "the-ai-signal",
    index: "04",
    role: "AI Engineer Intern / Industrial Placement",
    org: "The AI Signal",
    period: "September – October 2026",
    location: "Remote",
    status: "Completed",
    summary:
      "Researched AI products and built a clean, deduplicated, and normalized AI tool dataset for structured discovery.",
    responsibilities: [
      "Conducted focused research across 20 AI tools.",
      "Curated and normalized a collection of 992 AI tool records.",
      "Organized tool websites, logos, metadata, and descriptions into a uniform schema.",
      "Performed deduplication and quality structuring across catalog entries.",
    ],
    tools: ["Python", "Data Normalization", "Deduplication", "AI Ecosystem Research"],
    evidence: [
      "20 AI tools deeply researched",
      "992 AI tools curated, normalized, and deduplicated",
    ],
  },
  {
    id: "pledge-india",
    index: "05",
    role: "Artificial Intelligence Intern",
    org: "Pledge India Foundation",
    period: "Selected: 27 November 2026",
    location: "Remote",
    status: "Selected",
    summary:
      "Selected for an Artificial Intelligence Internship at Pledge India Foundation. Explicitly presented as a selection unless completion documentation is added.",
    responsibilities: [
      "Selected on 27 November 2026 for AI internship participation.",
      "Completion status kept unverified until completion certificate is issued.",
    ],
    tools: ["Artificial Intelligence", "Python"],
    evidence: [
      "Selection date: 27 November 2026",
      "Presented strictly as Selection (not completed internship)",
    ],
  },
  {
    id: "excelerate",
    index: "06",
    role: "Data Visualization Associate · Digital Strategy Associate",
    org: "Excelerate",
    period: "Enrolled / Selected: 6 July 2026",
    location: "Remote",
    status: "Enrolled",
    summary:
      "Recorded enrollment/selection on 6 July 2026 across Data Visualization Associate and Digital Strategy Associate tracks; final designation and completion status pending official verification.",
    responsibilities: [
      "Enrolled/selected across Data Visualization Associate and Digital Strategy Associate roles (6 July 2026).",
      "Official completion certificate and final role verification pending.",
    ],
    tools: ["Data Visualization", "Digital Strategy", "Analytics"],
    evidence: [
      "Recorded enrollment/selection date: 6 July 2026",
      "Completion status tracked transparently as Enrolled / Unverified Completion",
    ],
  },
  {
    id: "accent-techno-soft",
    index: "07",
    role: "Prompt Engineering Intern",
    org: "Accent Techno Soft",
    period: "18 May – 1 June 2026",
    location: "Coimbatore, India",
    status: "Completed",
    summary:
      "Completed structured internship training in Prompt Engineering with verified certification issued on 2 June 2026.",
    responsibilities: [
      "Completed Prompt Engineering internship program from 18 May to 1 June 2026 in Coimbatore.",
      "Applied structured prompt design and iterative LLM evaluation techniques.",
    ],
    tools: ["Prompt Engineering", "LLMs", "Structured Output Design"],
    evidence: [
      "Certificate issued: 2 June 2026",
      "Certificate ID: QMS/BB3C/L225",
    ],
    certificateNote: "Certificate No: QMS/BB3C/L225 (Issued 2 June 2026).",
  },
];

// ==========================================
// CERTIFICATIONS & CREDENTIAL ARCHIVE
// ==========================================

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-accent",
    index: "01",
    title: "Prompt Engineering Internship",
    issuer: "Accent Techno Soft",
    issueDate: "2 June 2026",
    durationOrPeriod: "18 May – 1 June 2026 · Coimbatore",
    credentialId: "QMS/BB3C/L225",
    category: "Internships",
    status: "Verified Credential",
    skills: ["Prompt Engineering", "LLM Workflows", "Structured Prompting"],
    detail:
      "Completed hands-on internship training in Prompt Engineering in Coimbatore. Official certificate issued on 2 June 2026 under Certificate Number QMS/BB3C/L225.",
    assetPath: null,
  },
  {
    id: "cert-nptel-iot",
    index: "02",
    title: "Internet of Things",
    issuer: "NPTEL",
    issueDate: "2026",
    durationOrPeriod: "12-Week Certification",
    credentialId: null,
    category: "Academic",
    status: "Verified Credential",
    skills: ["IoT Architecture", "Sensors & Actuators", "Embedded Networking"],
    detail:
      "Successfully completed the 12-week NPTEL academic certification course covering Internet of Things architecture, protocols, and connected systems.",
    assetPath: null,
  },
  {
    id: "cert-linkedin-python-dsa",
    index: "03",
    title: "Python Data Structures and Algorithms",
    issuer: "LinkedIn Learning",
    issueDate: "28 September 2026",
    durationOrPeriod: "2 hr 19 min",
    credentialId: null,
    category: "Courses",
    status: "Verified Credential",
    skills: ["Python", "Data Structures", "Algorithms"],
    detail:
      "Completed LinkedIn Learning technical course on stacks, queues, trees, recursion, and algorithmic problem solving in Python (2 hours 19 minutes).",
    assetPath: null,
  },
  {
    id: "cert-linkedin-rel-db",
    index: "04",
    title: "Relational Databases Essential Training",
    issuer: "LinkedIn Learning",
    issueDate: "28 September 2026",
    durationOrPeriod: "2 hr 31 min",
    credentialId: null,
    category: "Courses",
    status: "Verified Credential",
    skills: ["Relational Databases", "Data Integrity", "Normalization"],
    detail:
      "Completed LinkedIn Learning course covering relational database theory, keys, normalization, and schema structure (2 hours 31 minutes).",
    assetPath: null,
  },
  {
    id: "cert-linkedin-db-design",
    index: "05",
    title: "Database Design Fundamentals",
    issuer: "LinkedIn Learning",
    issueDate: "28 September 2026",
    durationOrPeriod: "1 hr 20 min",
    credentialId: null,
    category: "Courses",
    status: "Verified Credential",
    skills: ["Schema Design", "Entity Relationships", "Indexing"],
    detail:
      "Completed LinkedIn Learning course on entity-relationship modeling, relational mapping, and maintainable database design (1 hour 20 minutes).",
    assetPath: null,
  },
  {
    id: "cert-linkedin-java-intro",
    index: "06",
    title: "Hands-On Introduction: Java",
    issuer: "LinkedIn Learning",
    issueDate: "28 September 2026",
    durationOrPeriod: "1 hr 20 min",
    credentialId: null,
    category: "Courses",
    status: "Verified Credential",
    skills: ["Java", "Object-Oriented Programming"],
    detail:
      "Completed LinkedIn Learning hands-on Java fundamentals course covering OOP principles, types, and control structures (1 hour 20 minutes).",
    assetPath: null,
  },
  {
    id: "cert-linkedin-sql-intro",
    index: "07",
    title: "Hands-On Introduction: SQL",
    issuer: "LinkedIn Learning",
    issueDate: "28 September 2026",
    durationOrPeriod: "1 hr 19 min",
    credentialId: null,
    category: "Courses",
    status: "Verified Credential",
    skills: ["SQL", "Querying", "Joins & Aggregations"],
    detail:
      "Completed LinkedIn Learning hands-on SQL querying course covering filtering, joins, grouping, and relational queries (1 hour 19 minutes).",
    assetPath: null,
  },
  {
    id: "cert-linkedin-java-ds",
    index: "08",
    title: "Java: Data Structures",
    issuer: "LinkedIn Learning",
    issueDate: "28 September 2026",
    durationOrPeriod: "49 min",
    credentialId: null,
    category: "Courses",
    status: "Verified Credential",
    skills: ["Java", "Collections", "Data Structures"],
    detail:
      "Completed LinkedIn Learning course on Java lists, maps, sets, and collection performance characteristics (49 minutes).",
    assetPath: null,
  },
  {
    id: "cert-ieee-smartaithon",
    index: "09",
    title: "IEEE SmartAIthon 2026 — Ambassador",
    issuer: "IEEE KCE Student Branch CIS Chapter & Dept. of AI & DS",
    issueDate: "25 August 2026",
    durationOrPeriod: "25 June – 25 August 2026",
    credentialId: "SAIT2026-A117",
    category: "Community & Leadership",
    status: "Verified Credential",
    skills: ["Technical Outreach", "AI Community Leadership"],
    detail:
      "Served as Ambassador for IEEE Smart Cities AI Hackathon 2026 from 25 June to 25 August 2026. Credential ID: SAIT2026-A117.",
    assetPath: null,
  },
  {
    id: "cert-devfest-cbe",
    index: "10",
    title: "DevFest Coimbatore 2026 — Certificate of Participation",
    issuer: "GDG Coimbatore",
    issueDate: "12 December 2026",
    durationOrPeriod: "Kumaraguru Campus, Coimbatore",
    credentialId: null,
    category: "Community & Leadership",
    status: "Participation",
    skills: ["Scalable Systems", "Developer Ecosystem", "AI Engineering"],
    detail:
      "Participated in DevFest Coimbatore 2026 ('Building for Scale') hosted by Google Developer Groups Coimbatore at Kumaraguru Campus.",
    assetPath: null,
  },
  {
    id: "cert-nexbuildon",
    index: "11",
    title: "NexBuildOn Community — Official Member",
    issuer: "NexBuildOn Community",
    issueDate: "20 November 2026",
    durationOrPeriod: "2026 Membership",
    credentialId: "NBO-MEM-2026-T693T",
    category: "Community & Leadership",
    status: "Verified Credential",
    skills: ["Builder Community", "Peer Collaboration"],
    detail:
      "Recognized as an official member of NexBuildOn Community on 20 November 2026. Certificate ID: NBO-MEM-2026-T693T.",
    assetPath: null,
  },
  {
    id: "cert-gsa-2026",
    index: "12",
    title: "Google Student Ambassador 2026 — Selection",
    issuer: "Google Student Ambassador Program",
    issueDate: "2026",
    durationOrPeriod: "2026 Cohort · KCE",
    credentialId: null,
    category: "Community & Leadership",
    status: "Selection Record",
    skills: ["Google Gemini", "Campus AI Advocacy", "Workshops"],
    detail:
      "Selected as a Google Student Ambassador for 2026, supporting student AI literacy and Gemini-focused initiatives at Karpagam College of Engineering.",
    assetPath: null,
  },
];

// ==========================================
// HACKATHONS & COMPETITIONS ARCHIVE (ALL 15)
// ==========================================

export const HACKATHONS: HackathonItem[] = [
  {
    id: "hack-bah-2026",
    index: "01",
    title: "Bharatiya Antariksh Hackathon 2026",
    organizer: "ISRO / Hack2skill",
    institution: "National Space Challenge",
    date: "2026",
    categories: ["National-Level", "Space & Science", "AI / ML"],
    status: "Idea Submission Recorded",
    teamName: "CodeForIndia",
    eventId: "2026H2S06BAH-P08441",
    detail:
      "Participated in ISRO's national-level space technology hackathon via Hack2skill with recorded Idea Submission ID 2026H2S06BAH-P08441.",
    assetPath: null,
  },
  {
    id: "hack-flare-2026",
    index: "02",
    title: "FLARE — National-Level AI Hackathon",
    organizer: "Hoollow",
    institution: "National Online Hackathon",
    date: "7 – 29 November 2026",
    categories: ["National-Level", "AI / ML"],
    status: "Participated",
    teamName: null,
    eventId: null,
    detail:
      "Participated in the national-level FLARE AI Hackathon conducted from 7 to 29 November 2026.",
    assetPath: null,
  },
  {
    id: "hack-h7ctf-2026",
    index: "03",
    title: "H7CTF 2026",
    organizer: "H7CTF Team",
    institution: "SRMIST Kattankulathur",
    date: "26 – 27 September 2026",
    categories: ["Cybersecurity", "Quizzes & Challenges"],
    status: "Participated",
    teamName: "CodeForIndia",
    eventId: "H7CTF26-BHM5-UHJB-YFB3",
    detail:
      "Competed in the H7CTF 2026 cybersecurity Capture The Flag event at SRMIST Kattankulathur with Team CodeForIndia (Team ID: H7CTF26-BHM5-UHJB-YFB3).",
    assetPath: null,
  },
  {
    id: "hack-bwb-2026",
    index: "04",
    title: "Build With Bharat 2.0",
    organizer: "Codeverse",
    institution: "NIT Delhi",
    date: "13 – 14 September 2026",
    categories: ["National-Level", "Software Development", "Innovation"],
    status: "PPT Submission Round",
    teamName: "CodeForIndia",
    eventId: null,
    detail:
      "Participated in the PPT Submission Round of Build With Bharat 2.0 hosted by Codeverse at NIT Delhi as Team CodeForIndia.",
    assetPath: null,
  },
  {
    id: "hack-devjams-2026",
    index: "05",
    title: "DevJams'26 — graVITas'26",
    organizer: "VIT Vellore",
    institution: "Vellore Institute of Technology, Vellore",
    date: "2026",
    categories: ["Software Development", "Innovation"],
    status: "Participated",
    teamName: null,
    eventId: null,
    detail:
      "Participated in DevJams'26, the flagship software engineering hackathon under graVITas'26 at VIT Vellore.",
    assetPath: null,
  },
  {
    id: "hack-agentic-ps",
    index: "06",
    title: "Agentic AI Hackathon",
    organizer: "Product Space",
    institution: "Product Space Community",
    date: "2026",
    categories: ["AI / ML", "Innovation"],
    status: "Participated",
    teamName: "sirpranav08",
    eventId: null,
    detail:
      "Participated in the Product Space Agentic AI Hackathon under Team sirpranav08, focusing on autonomous AI workflows.",
    assetPath: null,
  },
  {
    id: "hack-biobridge-2026",
    index: "07",
    title: "BioBridge — Bio Innovation Hackathon 2026",
    organizer: "KSRCT",
    institution: "K.S. Rangasamy College of Technology",
    date: "2026",
    categories: ["Innovation", "Space & Science"],
    status: "Participated",
    teamName: "CodeForIndia",
    eventId: null,
    detail:
      "Participated in BioBridge Bio Innovation Hackathon 2026 at K.S. Rangasamy College of Technology as Team CodeForIndia.",
    assetPath: null,
  },
  {
    id: "hack-hackyard-2026",
    index: "08",
    title: "Hackyard Build 2026",
    organizer: "Hackyard",
    institution: "Hackyard",
    date: "2026",
    categories: ["Software Development", "Innovation"],
    status: "Participated",
    teamName: "CodeForIndia",
    eventId: null,
    detail:
      "Participated in Hackyard Build 2026 as part of Team CodeForIndia.",
    assetPath: null,
  },
  {
    id: "hack-devengers-2",
    index: "09",
    title: "Hack Devengers 2.0",
    organizer: "Devengers / Unstop / MLH",
    institution: "Multi-Institutional",
    date: "2026",
    categories: ["Software Development", "Innovation"],
    status: "Participated",
    teamName: null,
    eventId: null,
    detail:
      "Participated in Hack Devengers 2.0 collaborative software build event.",
    assetPath: null,
  },
  {
    id: "hack-quizoff-2026",
    index: "10",
    title: "QuizOff 2026 — India's Biggest AI Quiz",
    organizer: "CampusCrew / Unstop",
    institution: "National Online Quiz",
    date: "19 July 2026",
    categories: ["National-Level", "AI / ML", "Quizzes & Challenges"],
    status: "Participated",
    teamName: null,
    eventId: null,
    detail:
      "Participated in QuizOff 2026 (India's Biggest AI Quiz) on 19 July 2026.",
    assetPath: null,
  },
  {
    id: "hack-innovation-unbound",
    index: "11",
    title: "Innovation Unbound — Prelims",
    organizer: "VIT Chennai",
    institution: "Vellore Institute of Technology, Chennai",
    date: "2026",
    categories: ["Innovation"],
    status: "Preliminary Round Participation",
    teamName: null,
    eventId: null,
    detail:
      "Participated in the preliminary round of Innovation Unbound at VIT Chennai.",
    assetPath: null,
  },
  {
    id: "hack-rewired",
    index: "12",
    title: "REWIRED — Rethink What You Know",
    organizer: "Shiv Nadar University, Chennai",
    institution: "Shiv Nadar University, Chennai",
    date: "2026",
    categories: ["Innovation", "Software Development"],
    status: "Participated",
    teamName: "CodeForIndia",
    eventId: null,
    detail:
      "Participated in REWIRED at Shiv Nadar University, Chennai with Team CodeForIndia.",
    assetPath: null,
  },
  {
    id: "hack-devhack-2026",
    index: "13",
    title: "DevHack 2026",
    organizer: "GDG On Campus IIMT",
    institution: "IIMT, Meerut",
    date: "2026",
    categories: ["Software Development", "AI / ML"],
    status: "Participated",
    teamName: "CodeForIndia",
    eventId: null,
    detail:
      "Participated in DevHack 2026 organized by GDG On Campus IIMT as Team CodeForIndia.",
    assetPath: null,
  },
  {
    id: "hack-statnova",
    index: "14",
    title: "StatNova — Minecraft AI Vibe Coding Challenge",
    organizer: "VIT Bhopal",
    institution: "VIT Bhopal University",
    date: "2026",
    categories: ["AI / ML", "Quizzes & Challenges"],
    status: "Tech Debugging Submission",
    teamName: null,
    eventId: null,
    detail:
      "Participated in the Tech Debugging Challenge submission round of StatNova at VIT Bhopal.",
    assetPath: null,
  },
  {
    id: "hack-secura-yuva",
    index: "15",
    title: "Secura of YUVA",
    organizer: "SRMIST Trichy",
    institution: "SRMIST Tiruchirappalli",
    date: "2026",
    categories: ["Cybersecurity", "Quizzes & Challenges"],
    status: "Participated",
    teamName: null,
    eventId: null,
    detail:
      "Participated in the Secura of YUVA cybersecurity technical challenge at SRMIST Trichy.",
    assetPath: null,
  },
];

// ==========================================
// ACHIEVEMENTS & RECOGNITION
// ==========================================

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "nasa-space-apps",
    index: "01",
    title: "NASA Space Apps Challenge 2026",
    recognitionType: "Global Nominee",
    year: "2026",
    dateOrPeriod: "2026 Global Edition",
    organization: "NASA Space Apps Challenge",
    teamOrId: "Team: CodeForIndia",
    summary:
      "Recognized as a Global Nominee in the NASA Space Apps Challenge 2026 alongside Team CodeForIndia through our astronomical investigation initiative (COSMOS).",
    details: [
      "International competition recognition as a Global Nominee (not presented as overall competition winner).",
      "Built the COSMOS FITS difference-imaging and hypothesis-reasoning prototype for sky-survey exploration.",
    ],
  },
  {
    id: "google-student-ambassador",
    index: "02",
    title: "Google Student Ambassador 2026",
    recognitionType: "Selected Ambassador",
    year: "2026",
    dateOrPeriod: "2026 Cohort",
    organization: "Google Student Ambassador Program",
    teamOrId: "Karpagam College of Engineering",
    summary:
      "Selected as a Google Student Ambassador for 2026, representing Google Gemini and supporting AI learning initiatives on campus.",
    details: [
      "Verified selection for the 2026 Google Student Ambassador cohort.",
      "Facilitating peer engagement around generative AI tools and responsible engineering.",
    ],
  },
  {
    id: "ieee-smartaithon",
    index: "03",
    title: "IEEE SmartAIthon 2026",
    recognitionType: "Official Ambassador",
    year: "2026",
    dateOrPeriod: "25 June – 25 August 2026",
    organization: "IEEE KCE Student Branch CIS Chapter & Dept. of AI & DS",
    teamOrId: "Certificate ID: SAIT2026-A117",
    summary:
      "Appointed Ambassador for the IEEE Smart Cities AI Hackathon 2026, supporting outreach and student participation.",
    details: [
      "Certificate period: 25 June – 25 August 2026.",
      "Verified Certificate ID: SAIT2026-A117.",
    ],
  },
  {
    id: "devfest-coimbatore",
    index: "04",
    title: "DevFest Coimbatore 2026 — Building for Scale",
    recognitionType: "Verified Participant",
    year: "2026",
    dateOrPeriod: "12 December 2026",
    organization: "Google Developer Groups (GDG) Coimbatore",
    teamOrId: "Kumaraguru Campus, Coimbatore",
    summary:
      "Participated in GDG Coimbatore's annual developer conference themed 'Building for Scale' at Kumaraguru Campus.",
    details: [
      "Attended sessions on scalable architecture, cloud systems, and applied AI.",
      "Verified attendance on 12 December 2026.",
    ],
  },
];

// ==========================================
// LEADERSHIP & COMMUNITY
// ==========================================

export const LEADERSHIP: LeadershipItem[] = [
  {
    id: "lead-gsa",
    index: "01",
    role: "Google Student Ambassador 2026",
    organization: "Google Student Ambassador Program · KCE",
    period: "2026",
    scope: "Campus AI & Gemini Advocacy",
    contributions: [
      "Selected to represent the Google Student Ambassador Program at Karpagam College of Engineering.",
      "Supports student peer learning around Gemini and practical AI application development.",
    ],
    credentialId: null,
  },
  {
    id: "lead-ieee",
    index: "02",
    role: "IEEE SmartAIthon 2026 Ambassador",
    organization: "IEEE Smart Cities AI Hackathon (KCE CIS Chapter)",
    period: "25 June – 25 August 2026",
    scope: "Hackathon Outreach & Coordination",
    contributions: [
      "Promoted student team participation and technical readiness for the Smart Cities AI Hackathon.",
      "Bridged communication between student innovators and event organizers.",
    ],
    credentialId: "SAIT2026-A117",
  },
  {
    id: "lead-nexbuildon",
    index: "03",
    role: "Official Community Member",
    organization: "NexBuildOn Community",
    period: "Issued 20 November 2026",
    scope: "Builder & Peer Engineering Network",
    contributions: [
      "Active member collaborating with student builders on software and AI prototypes.",
    ],
    credentialId: "NBO-MEM-2026-T693T",
  },
  {
    id: "lead-devfest",
    index: "04",
    role: "Developer Community Participant",
    organization: "GDG Coimbatore — DevFest 2026",
    period: "12 December 2026",
    scope: "Kumaraguru Campus, Coimbatore",
    contributions: [
      "Engaged with Coimbatore's developer ecosystem during 'Building for Scale' technical tracks.",
    ],
    credentialId: null,
  },
  {
    id: "lead-christmas-tech",
    index: "05",
    role: "Technical Coordinator",
    organization: "Inter-College Christmas Tech Quest",
    period: "2026",
    scope: "Technical Coordination & Event Organization",
    contributions: [
      "Handled technical coordination, challenge setup, and event organization workflows for the inter-college tech event.",
    ],
    credentialId: null,
  },
];

// ==========================================
// RESEARCH & EXPERIMENTS JOURNAL
// ==========================================

export const RESEARCH_EXPERIMENTS: ResearchEntry[] = [
  {
    id: "res-multi-agent",
    index: "EXP-01",
    area: "Multi-Agent Systems",
    title: "Supervisor Delegation vs. Unstructured Agent Loops",
    maturity: "Architectural Study",
    summary:
      "Investigating how a central supervisor node with strict output schemas reduces drift compared to unconstrained multi-agent message passing in CYBERTRACE AI and VERONICA.",
    technicalNotes: [
      "Peer-to-peer agent chatter compounds hallucinated assumptions across turns.",
      "Assigning narrow tool scopes per sub-agent simplifies verification and retry logic.",
    ],
    pipelineSteps: [
      "Task Decomposition",
      "Scoped Sub-Agent Execution",
      "Evidence Schema Check",
      "Supervisor Consolidation",
    ],
    findings: [
      "Centralized task routing clarifies accountability for each generated intermediate artifact.",
    ],
    limitations: [
      "Supervisor becomes a sequential bottleneck when sub-agents require high-frequency back-and-forth.",
    ],
    futureDirections: [
      "Benchmark parallel fan-out supervisor patterns with deterministic JSON schema validators.",
    ],
  },
  {
    id: "res-reasoning",
    index: "EXP-02",
    area: "AI Reasoning Architecture",
    title: "From-Scratch PyTorch Transformer & Bilingual EN/TA SFT",
    maturity: "Experimental",
    summary:
      "Exploring transformer capacity, custom BPE tokenization (`pranav_tokenizer.json`), and supervised fine-tuning dynamics across English and Tamil datasets inside PRANORA (`PRANAV-LLM`).",
    technicalNotes: [
      "Implemented custom transformer layers (`model/layers.py`), smoke tests, and learning-rate / generation sweeps (`lr_experiment.py`, `generation_experiment.py`).",
      "Separate validation sets maintained for English and Tamil.",
    ],
    pipelineSteps: [
      "Bilingual Corpus Curation",
      "Custom Tokenizer Training",
      "Base Pretraining",
      "EN/TA SFT Evaluation",
    ],
    findings: [
      "Custom tokenizers significantly alter sequence lengths for agglutinative Tamil text compared to English-centric vocabularies.",
    ],
    limitations: [
      "Small-parameter checkpoints cannot match general reasoning of larger local Ollama models; bridge to VERONICA remains in progress.",
    ],
    futureDirections: [
      "Evaluate distilled routing where PRANAV-LLM handles domain classification while larger models handle open synthesis.",
    ],
  },
  {
    id: "res-llm-orch",
    index: "EXP-03",
    area: "LLM Orchestration",
    title: "Dynamic Model Routing Across Local & Specialized Endpoints",
    maturity: "Prototype Validated",
    summary:
      "Testing task-aware routing (`model_router.py`, `multi_model.py` in VERONICA) between lightweight models (Phi-3) and heavier reasoning models (LLaMA 3 / CodeLlama).",
    technicalNotes: [
      "Routing simple desktop tool triggers to smaller models preserves VRAM and lowers voice round-trip latency.",
    ],
    pipelineSteps: [
      "Intent Complexity Signal",
      "Model Selector",
      "Tool-Call Formatting",
      "Fallback Handler",
    ],
    findings: [
      "Separating router config from the main agent loop simplifies model swapping without touching tool code.",
    ],
    limitations: [
      "Small models occasionally emit malformed tool arguments requiring strict retry parsers.",
    ],
    futureDirections: [
      "Add latency telemetry logging per model family to automate fallback thresholds.",
    ],
  },
  {
    id: "res-memory",
    index: "EXP-04",
    area: "Memory Systems",
    title: "Hybrid Short-Term + ChromaDB Vector + Structured JSON State",
    maturity: "Prototype Validated",
    summary:
      "Combining semantic vector recall (`ChromaDB`) with deterministic JSON stores (`facts.json`, `reminders.json`, `decisions_log.json`) in VERONICA.",
    technicalNotes: [
      "Vector similarity alone struggles with exact temporal constraints like scheduled reminders or recent preferences.",
      "Pairing semantic recall with explicit structured files prevents critical state loss.",
    ],
    pipelineSteps: [
      "Turn Buffer",
      "Fact Extraction",
      "ChromaDB Embedding",
      "Hybrid Context Injection",
    ],
    findings: [
      "Hybrid retrieval keeps factual lookups deterministic while retaining fuzzy conversational recall.",
    ],
    limitations: [
      "Needs automated deduplication and staleness decay as long-term stores grow.",
    ],
    futureDirections: [
      "Implement time-weighted memory scoring and contradiction resolution.",
    ],
  },
  {
    id: "res-local-ai",
    index: "EXP-05",
    area: "Local AI Execution",
    title: "Offline Voice-to-Action Stack (Faster-Whisper + Ollama + Piper)",
    maturity: "Prototype Validated",
    summary:
      "Running speech-to-text, LLM reasoning, and ONNX neural text-to-speech (`en_US-amy-medium.onnx`) locally over WebSockets on consumer hardware.",
    technicalNotes: [
      "Streaming WebSocket connection (`ws://127.0.0.1:8765`) reduces perceived UI freeze during multi-step tool execution.",
    ],
    pipelineSteps: [
      "Mic Capture / VAD",
      "Faster-Whisper STT",
      "Local Ollama Loop",
      "Piper ONNX TTS",
    ],
    findings: [
      "Local ONNX TTS provides deterministic offline responsiveness without cloud audio round-trips.",
    ],
    limitations: [
      "Concurrent STT, LLM, and TTS execution competes for RAM/VRAM on mid-range laptops.",
    ],
    futureDirections: [
      "Profile quantized model memory footprints and lazy-load voice models on hotkey trigger.",
    ],
  },
  {
    id: "res-scientific",
    index: "EXP-06",
    area: "Scientific Data Processing",
    title: "Cautious Hypothesis Scoring Over 512×512 FITS Difference Frames",
    maturity: "Prototype Validated",
    summary:
      "Combining Astropy WCS mapping, FFT cross-correlation alignment, and evidence-weighted hypothesis competition in COSMOS.",
    technicalNotes: [
      "Tested with synthetic FITS generators (`create_test_fits.py`, `create_wcs_test.py`) and artifact rejection unit tests.",
    ],
    pipelineSteps: [
      "FITS Ingestion",
      "FFT Sub-Pixel Alignment",
      "Difference & Detection",
      "Artifact vs Motion Scoring",
    ],
    findings: [
      "Explicit artifact-evidence checks drastically reduce false-positive moving-object labels on noisy synthetic frames.",
    ],
    limitations: [
      "Requires validation on larger multi-instrument real survey archives beyond prototype FITS fixtures.",
    ],
    futureDirections: [
      "Test PSF-matched subtraction and multi-frame tracklet linking.",
    ],
  },
  {
    id: "res-investigation",
    index: "EXP-07",
    area: "AI-Assisted Investigation",
    title: "Explainable Evidence Graphs with Mandatory Human Review Gates",
    maturity: "Architectural Study",
    summary:
      "Structuring cyber-intelligence triage (CYBERTRACE AI) so every AI-proposed relationship remains auditable and requires analyst confirmation.",
    technicalNotes: [
      "Graph edges store provenance pointers back to raw log lines or metadata fields.",
    ],
    pipelineSteps: [
      "Artifact Ingestion",
      "Entity Extraction",
      "Graph Correlation",
      "Analyst Sign-Off Gate",
    ],
    findings: [
      "Forcing provenance links prevents opaque black-box risk scores.",
    ],
    limitations: [
      "Requires standardized evaluation datasets to measure precision/recall quantitatively.",
    ],
    futureDirections: [
      "Build reproducible synthetic log benchmarks for multi-agent triage evaluation.",
    ],
  },
  {
    id: "res-automation",
    index: "EXP-08",
    area: "Intelligent Automation",
    title: "Safe OS Tool Execution & Onboarding Workflow Agents",
    maturity: "Prototype Validated",
    summary:
      "Designing tool execution boundaries (`run_shell` blocklists in VERONICA) alongside role-based onboarding automation agents explored during internship work.",
    technicalNotes: [
      "Explicit parameter schemas and command allow/blocklists prevent destructive unintended OS mutations.",
    ],
    pipelineSteps: [
      "Schema Validation",
      "Policy / Blocklist Check",
      "Sandboxed Execution",
      "Decision Log Audit",
    ],
    findings: [
      "Logging every tool input and output into `decisions_log.json` makes debugging agent errors straightforward.",
    ],
    limitations: [
      "Host-level command blocklists are weaker than container isolation; Docker sandboxing remains on roadmap.",
    ],
    futureDirections: [
      "Move arbitrary script execution inside ephemeral Docker containers.",
    ],
  },
];
