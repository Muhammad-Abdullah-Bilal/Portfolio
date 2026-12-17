export interface GptBullet {
  label: string;
  detail: string;
  tag?: string;
}

export interface GptLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface GptResponse {
  title: string;
  intro?: string;
  bullets?: GptBullet[];
  footer?: string;
  links?: GptLink[];
  followUps?: string[];
}

interface ProjectKnowledge {
  keywords: string[];
  title: string;
  category: string;
  summary: string;
  highlights: GptBullet[];
  repoUrl?: string;
  liveUrl?: string;
}

const PROJECTS_KB: ProjectKnowledge[] = [
  {
    keywords: ["talentloom", "talent loom", "recruiting", "coral protocol", "elevenlabs"],
    title: "TalentLoom – AI Recruiting Platform",
    category: "Flagship AI & Web App",
    summary:
      "AI recruitment platform featuring semantic candidate discovery, Coral Protocol MCP tool orchestration, automated offer summaries, and ElevenLabs voice agents.",
    highlights: [
      { label: "Orchestration", detail: "Coral Protocol MCP & Crossmint verification", tag: "MCP" },
      { label: "Voice Screening", detail: "ElevenLabs AI voice evaluation & offer automation", tag: "Voice AI" },
      { label: "Stack", detail: "React, TypeScript, Coral Protocol MCP, Crossmint, ElevenLabs" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/talent-loom-37",
  },
  {
    keywords: ["amanah", "zakat", "charity", "charitable"],
    title: "Amanah AI",
    category: "Flagship Full-Stack AI",
    summary:
      "Intelligent Zakat and charitable assistance platform combining document intelligence, urgency scoring, human-in-the-loop verification, and PostgreSQL audit schemas.",
    highlights: [
      { label: "Verification", detail: "Automated document parsing + urgency scoring + human sign-off", tag: "HITL" },
      { label: "Architecture", detail: "Next.js frontend, FastAPI backend, normalized PostgreSQL", tag: "Full-Stack" },
      { label: "Stack", detail: "Next.js, FastAPI, PostgreSQL, Groq, Tailwind CSS" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/Amanah-Ai",
  },
  {
    keywords: ["breakin", "breakin direct", "proof of work", "proof-of-work", "squadroom"],
    title: "BreakIn Direct – Proof-of-Work Hiring",
    category: "Flagship Full-Stack Platform",
    summary:
      "Zero-resumé simulation hiring platform replacing static CVs with pseudonymized engineering sprints, automated code evaluation, and recruiter pipelines.",
    highlights: [
      { label: "Anti-Spam Eval", detail: "Automated code evaluator with boilerplate interception", tag: "FastAPI" },
      { label: "Blind Matching", detail: "Pseudonym sprints unlocking candidate profiles at >=85% score", tag: "MongoDB" },
      { label: "Stack", detail: "Next.js, FastAPI, MongoDB, OpenAI API, shadcn/ui" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/BreakIn",
  },
  {
    keywords: ["brainbridge", "brain bridge", "inclusive", "wcag", "accommodation"],
    title: "BrainBridge – Inclusive Career Platform",
    category: "Flagship Inclusive AI Web App",
    summary:
      "Accessible career matching platform translating complex job descriptions into plain language, evaluating workplace accommodations, and adhering to WCAG standards.",
    highlights: [
      { label: "Accessibility", detail: "Plain-language job translation & WCAG-compliant interface", tag: "WCAG" },
      { label: "Backend & Auth", detail: "FastAPI + LangChain + Groq with JWT authentication", tag: "LangChain" },
      { label: "Stack", detail: "React, TypeScript, FastAPI, Groq, LangChain, JWT" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/BrainBridge",
  },
  {
    keywords: ["linkedin", "resume agent", "ats", "cover letter"],
    title: "LinkedIn AI Resume Agent",
    category: "AI Career Agent",
    summary:
      "AI career assistant matching resumes against target job descriptions, generating ATS compatibility scorecards, and producing tailored resumes and cover letters with factual guardrails.",
    highlights: [
      { label: "Guardrails", detail: "Factual alignment preventing fabricated claims in tailored outputs", tag: "Guardrails" },
      { label: "Exports", detail: "Structured ATS scorecards and PDF/DOCX resume generation" },
      { label: "Stack", detail: "Python, JavaScript, Groq, Gradio, PDF/DOCX" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/Linkedin-Resume-Agent",
  },
  {
    keywords: ["convoscribe", "meeting", "diarization", "whisper", "transcript"],
    title: "ConvoScribe – Meeting Intelligence",
    category: "Audio & NLP Pipeline",
    summary:
      "Speech-to-text intelligence pipeline transcribing multi-speaker audio, identifying speakers, extracting key decisions, and assigning structured action items.",
    highlights: [
      { label: "Audio Pipeline", detail: "Whisper API transcription with speaker diarization", tag: "Whisper" },
      { label: "Extraction", detail: "Groq LLM decision logging & owner-assigned action items" },
      { label: "Stack", detail: "Python, Whisper API, Groq LLM, FastAPI, NLP" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/Convoscribe",
  },
  {
    keywords: ["blogboard", "blog board", "blog generator", "ai-blog-generator"],
    title: "BlogBoard (AI Blog Generator)",
    category: "Autonomous Content Pipeline",
    summary:
      "Autonomous technical publishing workflow generating and deploying research-backed AI/ML articles across 7 domains via scheduled GitHub Actions.",
    highlights: [
      { label: "Scale", detail: "112+ articles across ML, DL, NLP, CV, Gen AI, Stats, and AI News", tag: "Live" },
      { label: "Automation", detail: "LangGraph + Groq synthesis committed via GitHub Actions CI" },
      { label: "Stack", detail: "Python, LangGraph, Groq, GitHub Actions, Markdown" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/AI-Blog-Generator",
    liveUrl: "https://muhammad-abdullah-bilal.github.io/AI-Blog-Generator/",
  },
  {
    keywords: ["tablemate", "table mate", "restaurant", "dining", "chef console"],
    title: "TableMate – Restaurant Ordering AI Agent",
    category: "Conversational Ordering System",
    summary:
      "Intelligent dining assistant managing menu exploration, dietary filtering, contextual cart modifications, and a real-time Chef Console kitchen queue.",
    highlights: [
      { label: "Customer Flow", detail: "Conversational menu discovery & PKR order placement", tag: "Live App" },
      { label: "Kitchen Queue", detail: "Live Chef Console tracking delivery and preparation states" },
      { label: "Stack", detail: "Python, LangChain, FastAPI, Streamlit, Groq" },
    ],
    liveUrl: "https://table-mate-frontend.vercel.app/",
  },
  {
    keywords: ["marswalk", "mars", "a*", "astar", "rover", "terrain"],
    title: "Marswalk Navigators (NASA Space Apps 2026)",
    category: "Algorithmic Systems & Geospatial Backend",
    summary:
      "Terrain-aware Martian path-planning engine built for the 2026 NASA Space Apps Challenge using vectorized A* search over elevation, slope, and roughness grids.",
    highlights: [
      { label: "Algorithm", detail: "Vectorized 2.5D A* pathfinding across Martian terrain hazards", tag: "A* Search" },
      { label: "Challenge", detail: "Interplanetary Survival Guide: Martian Map (2026 NASA Space Apps)" },
      { label: "Stack", detail: "Python, FastAPI, NumPy, A* Algorithm, Pytest" },
    ],
    repoUrl: "https://github.com/shamveelmazhar/marswalk-navigators",
    liveUrl: "https://marswalk-navigators.vercel.app/",
  },
  {
    keywords: ["abc solutions", "hr rag", "hybrid rag", "faiss", "neondb", "postgressaver"],
    title: "ABC Solutions – Enterprise HR Hybrid RAG",
    category: "Enterprise Agentic RAG",
    summary:
      "Multi-department corporate policy RAG portal partitioning 5 company manuals inside FAISS with LangGraph sub-query routing and NeonDB PostgresSaver memory.",
    highlights: [
      { label: "Metadata Isolation", detail: "Strict department filtering across HR, IT, Finance, Marketing, Ops", tag: "FAISS" },
      { label: "Routing & Memory", detail: "LangGraph workflow (classify -> retrieve -> generate) + NeonDB", tag: "LangGraph" },
      { label: "Stack", detail: "Next.js, FastAPI, LangGraph, FAISS, NeonDB, Groq" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/HR-RAG-Agent-Backend",
  },
  {
    keywords: ["autotest", "ast", "pytest", "sandbox"],
    title: "AutoTest Agent",
    category: "Autonomous Developer Agent",
    summary:
      "Developer agent that parses Python Abstract Syntax Trees (AST) and specifications to plan test strategies and run generated pytest suites in an isolated sandbox.",
    highlights: [
      { label: "Code Analysis", detail: "Python AST introspection mapping branches & edge cases", tag: "AST" },
      { label: "Execution", detail: "Automated pytest generation & sandboxed verification" },
      { label: "Stack", detail: "Python, Groq LLM, AST Analysis, Pytest, Flask" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/AutoTest-Agent",
  },
  {
    keywords: ["consensus", "broker", "websocket", "telemetry"],
    title: "Multi-Modal Consensus Broker",
    category: "Real-Time Backend Systems",
    summary:
      "Low-latency Node.js WebSocket telemetry broker ingesting, streaming, and arbitrating live feeds across parallel vision and sensor nodes.",
    highlights: [
      { label: "Streaming", detail: "Deterministic WebSocket arbitration across multi-modal sensors", tag: "WebSockets" },
      { label: "Stack", detail: "Node.js, WebSockets, JavaScript, Telemetry Core, MongoDB" },
    ],
    repoUrl: "https://github.com/madiha-creator/MULTI-MODEL-CONSENCUS",
  },
  {
    keywords: ["crisisresponse", "crisis response", "emergency", "command center"],
    title: "CrisisResponse – Command Center",
    category: "Multi-Agent Emergency Assistant",
    summary:
      "Multi-agent emergency response system providing real-time incident classification, localized disaster protocols, and step-by-step dispatch guidance.",
    highlights: [
      { label: "Coordination", detail: "Situation triage and regional safety protocol routing", tag: "Agents SDK" },
      { label: "Stack", detail: "Next.js, React, FastAPI, OpenAI Agents SDK, GPT Models" },
    ],
    repoUrl: "https://github.com/habib-u-rahman/CrisisResponse",
  },
  {
    keywords: ["chaos", "production chaos", "clickhouse", "film"],
    title: "Production Chaos Controller",
    category: "Autonomous Decision Engine",
    summary:
      "Agentic operations engine for film production that detects live schedule disruptions, evaluates cost impacts via ClickHouse MCP, and proposes recovery plans.",
    highlights: [
      { label: "Analytics", detail: "ClickHouse MCP + Gemini reasoning for schedule/budget recovery", tag: "ClickHouse MCP" },
      { label: "Stack", detail: "Next.js, FastAPI, ClickHouse MCP, Gemini, Python" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/Production-Chaos-Controller",
  },
  {
    keywords: ["scamshield", "scam", "phishing", "security"],
    title: "ScamShield AI",
    category: "Explainable AI Security",
    summary:
      "Explainable AI security inspector analyzing suspicious URLs, screenshots, and text using a LangGraph workflow hardened with prompt-injection defense.",
    highlights: [
      { label: "Threat Analysis", detail: "Multi-input phishing detection with explainable risk verdicts", tag: "Security" },
      { label: "Stack", detail: "Python, FastAPI, LangGraph, SQLite, React" },
    ],
    repoUrl: "https://github.com/Yasirkhan790/ScamShield-AI",
  },
  {
    keywords: ["omnipost", "tavily", "social agent"],
    title: "OmniPost AI – Content Generation Agent",
    category: "Autonomous Social Agent",
    summary:
      "Multi-platform social agent crafting grounded LinkedIn, Facebook, and Instagram posts using real-time Tavily web search and PostgreSQL persistence.",
    highlights: [
      { label: "Live Research", detail: "Tavily search citations paired with channel-specific formatting", tag: "Tavily" },
      { label: "Stack", detail: "Next.js, FastAPI, Groq, PostgreSQL, Tavily" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/Omnipost-AI",
  },
  {
    keywords: ["exoplanet", "kepler", "three.js", "light-curve"],
    title: "Exoplanet Lab – AI Space Exploration (NASA Space Apps 2025)",
    category: "3D Scientific Visualization",
    summary:
      "2025 NASA Space Apps Challenge project exploring exoplanets via transit light-curve analysis, orbital mechanics simulations, and Three.js 3D visualizations.",
    highlights: [
      { label: "3D Visualization", detail: "Interactive React Three Fiber planetary & transit views", tag: "Three.js" },
      { label: "Stack", detail: "React, Three.js, React Three Fiber, Data Visualization" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/Exoplanet",
  },
  {
    keywords: ["skin specialist", "dermatology", "skin", "triage"],
    title: "AI Skin Specialist",
    category: "Multimodal Medical Triage",
    summary:
      "Multimodal consultation assistant combining voice symptom descriptions and dermatological imagery to generate structured triage guidance.",
    highlights: [
      { label: "Multimodal", detail: "Groq Whisper + Deepgram voice processing with Vision AI", tag: "Vision AI" },
      { label: "Stack", detail: "Gradio, Groq Whisper, Vision AI, Deepgram, Python" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/AI-Skin-Specialist",
  },
  {
    keywords: ["oncolnc", "brca", "tcga", "survival", "kaplan", "cancer", "bioinformatics"],
    title: "OncoLnc-BRCA – Survival Analysis ML",
    category: "Bioinformatics & Statistical ML",
    summary:
      "Bioinformatics ML pipeline analyzing TCGA breast cancer gene expression cohorts using Cox proportional hazards and Kaplan-Meier survival curves.",
    highlights: [
      { label: "Modeling", detail: "Lifelines survival stratification & p-value cohort analysis", tag: "Bio-ML" },
      { label: "Stack", detail: "Python, Scikit-learn, Pandas, TCGA Genomics, Lifelines" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/OncoLnc-BRCA",
  },
  {
    keywords: ["autonest", "finance", "financing", "budget"],
    title: "AutoNest – Personal Finance AI Agent",
    category: "Financial Analytics Dashboard",
    summary:
      "Personal finance dashboard analyzing transaction CSVs, tracking category budgets, and generating Gemini-powered spending insights.",
    highlights: [
      { label: "Analytics", detail: "Interactive Plotly breakdowns & savings tracking", tag: "Plotly" },
      { label: "Stack", detail: "Python, Streamlit, Pandas, Plotly, Gemini API" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/Financing-AI-Agent",
  },
  {
    keywords: ["offline", "emnist", "digit", "character recognition", "tkinter"],
    title: "Offline Letter & Digit Recognition",
    category: "Computer Vision Desktop App",
    summary:
      "Offline desktop application using a Convolutional Neural Network (CNN) trained on EMNIST for 62-class alphanumeric handwriting recognition.",
    highlights: [
      { label: "Offline ML", detail: "Local TensorFlow/Keras CNN inference with Tkinter canvas", tag: "CNN" },
      { label: "Stack", detail: "Python, TensorFlow, Keras, CNN, Tkinter" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/Offline-Letter-Number-Recognition",
  },
  {
    keywords: ["ecovision", "eco vision", "sustainability", "eco-vision"],
    title: "EcoVision AI",
    category: "Sustainability Web App",
    summary:
      "Product sustainability analyzer providing drag-and-drop image previews, eco-friendliness scoring (0-100), confidence bars, and Flask ML API integration.",
    highlights: [
      { label: "UI & Client", detail: "React, TypeScript, Vite, shadcn/ui, Axios multipart upload", tag: "Web App" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/eco-vision-spark",
  },
  {
    keywords: ["nexus mentor", "mentormatch", "mentor match"],
    title: "Nexus Mentor (MentorMatch.AI)",
    category: "Mentorship Web Platform",
    summary:
      "Role-based mentorship platform featuring 3-step validated Mentor and Mentee onboarding wizards and a custom Radix/shadcn design system.",
    highlights: [
      { label: "Workflows", detail: "3-step Mentor & Mentee onboarding wizards + role matching", tag: "TypeScript" },
    ],
    repoUrl: "https://github.com/Muhammad-Abdullah-Bilal/nexus-mentor",
  },
];

const DEFAULT_FOLLOW_UPS = [
  "What are your top Agentic AI projects?",
  "Tell me about NASA Space Apps 2025 & 2026",
  "What is Abdullah's tech stack?",
  "Show experience & Pak Angels role",
];

const matchesKeyword = (text: string, kw: string): boolean => {
  const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i").test(text);
};

/**
 * Generates structured, verified responses for Abdullah GPT strictly from
 * Muhammad Abdullah Bilal's portfolio sections and project catalog.
 */
export function generateAbdullahGptResponse(rawQuery: string): GptResponse {
  const q = rawQuery.trim().toLowerCase();

  if (!q) {
    return {
      title: "Abdullah GPT Ready",
      intro: "Ask any question about Abdullah's projects, NASA challenges, skills, experience, or contact details.",
      followUps: DEFAULT_FOLLOW_UPS,
    };
  }

  // 1. Greetings / General Intro
  if (/^(hi|hello|hey|salam|assalam|good morning|good evening|yo)\b/.test(q) || q.includes("who is abdullah") || q.includes("about abdullah") || q.includes("introduce")) {
    return {
      title: "Muhammad Abdullah Bilal — Portfolio Overview",
      intro:
        "AI Engineer & Systems Architect specializing in Agentic AI, multi-agent orchestration, MCP integrations, and high-throughput FastAPI/Next.js backends.",
      bullets: [
        { label: "Flagship Achievements", detail: "2× NASA Space Apps Galactic Problem Solver (2025 & 2026) & Appointed Pak Angels AI Mentor/Judge", tag: "Verified" },
        { label: "Engineering Output", detail: "23 portfolio projects built across AI Agents, Backend Systems, ML/Bioinformatics, and Full-Stack Web Apps", tag: "23 Builds" },
        { label: "Academic Standing", detail: "BS Computer Science at UAF (2023–2027) · CGPA 3.60 / 4.00", tag: "UAF" },
      ],
      links: [
        { label: "Explore Projects", href: "#projects" },
        { label: "Contact / Hire", href: "#contact" },
      ],
      followUps: DEFAULT_FOLLOW_UPS,
    };
  }

  // 2. Direct single-project lookup (whole-token boundary matching prevents substring collisions)
  const matchedProject = PROJECTS_KB.find((p) => p.keywords.some((kw) => matchesKeyword(q, kw)));
  if (matchedProject) {
    const links: GptLink[] = [];
    if (matchedProject.repoUrl) {
      links.push({ label: "View GitHub Repo", href: matchedProject.repoUrl, external: true });
    }
    if (matchedProject.liveUrl) {
      links.push({ label: "Open Live Demo", href: matchedProject.liveUrl, external: true });
    }
    links.push({ label: "Browse All Projects", href: "#projects" });

    return {
      title: matchedProject.title,
      intro: matchedProject.summary,
      bullets: matchedProject.highlights,
      footer: `Category: ${matchedProject.category}`,
      links,
      followUps: ["What are your top Agentic AI projects?", "What is Abdullah's tech stack?", "How can I hire Abdullah?"],
    };
  }

  // 3. NASA Space Apps (2025 & 2026)
  if (q.includes("nasa") || q.includes("space apps") || q.includes("galactic")) {
    return {
      title: "2× NASA Space Apps Galactic Problem Solver",
      intro: "Abdullah competed and earned Galactic Problem Solver recognition in both 2025 and 2026:",
      bullets: [
        {
          label: "2026 — Marswalk Navigators",
          detail: "Team Marswalk Navigators · Challenge: Interplanetary Survival Guide: Martian Map. Vectorized A* terrain path-planning engine deployed on Vercel.",
          tag: "Nov 2026",
        },
        {
          label: "2025 — Exoplanet Lab",
          detail: "Team Nexa · Challenge: A World Away: Hunting for Exoplanets with AI. Transit light-curve analysis and interactive Three.js 3D orbital views.",
          tag: "Oct 2025",
        },
      ],
      links: [
        { label: "Marswalk Live App", href: "https://marswalk-navigators.vercel.app/", external: true },
        { label: "View Certificates", href: "#certificates" },
      ],
      followUps: ["Tell me about Marswalk Navigators", "Tell me about Exoplanet Lab", "Show all certificates"],
    };
  }

  // 4. Top / Featured / AI Projects
  if (
    q.includes("project") ||
    q.includes("agentic") ||
    q.includes("build") ||
    q.includes("portfolio") ||
    q.includes("rag") ||
    q.includes("best work")
  ) {
    return {
      title: "Top Featured & Agentic AI Projects",
      intro: "Here are Abdullah's flagship systems leading the portfolio (23 verified builds total):",
      bullets: [
        { label: "TalentLoom", detail: "AI recruiting with semantic matching, Coral Protocol MCP & ElevenLabs voice agents.", tag: "MCP + Web" },
        { label: "Amanah AI", detail: "Zakat & aid intelligence using document parsing, urgency scoring & PostgreSQL.", tag: "Full-Stack" },
        { label: "BreakIn Direct", detail: "Zero-resumé Proof-of-Work hiring platform with anti-spam code evaluation.", tag: "Next.js + FastAPI" },
        { label: "BrainBridge", detail: "WCAG-compliant accessible career matcher translating jargon into plain language.", tag: "LangChain" },
        { label: "ABC Solutions HR Hybrid RAG", detail: "5-department FAISS isolation, LangGraph sub-query routing & NeonDB PostgresSaver.", tag: "Hybrid RAG" },
        { label: "AutoTest Agent", detail: "Python AST introspection + Groq LLM + sandboxed pytest suite execution.", tag: "Dev Agent" },
      ],
      footer: "Ask about any specific project (e.g., BlogBoard, TableMate, ConvoScribe, Marswalk) for a deep dive.",
      links: [
        { label: "Jump to Projects", href: "#projects" },
        { label: "GitHub Profile", href: "https://github.com/Muhammad-Abdullah-Bilal", external: true },
      ],
      followUps: ["Tell me about ABC Solutions HR RAG", "Tell me about BlogBoard", "Tell me about TableMate"],
    };
  }

  // 5. Automation / GoHighLevel / n8n
  if (q.includes("automation") || q.includes("ghl") || q.includes("gohighlevel") || q.includes("n8n") || q.includes("zapier") || q.includes("make.com")) {
    return {
      title: "AI Automation & CRM Workflows",
      intro: "Abdullah builds production lead pipelines, webhook orchestrations, and AI-driven business automations:",
      bullets: [
        { label: "GoHighLevel (GHL)", detail: "Enterprise CRM automation, custom pipeline routing, webhook triggers & client nurture flows.", tag: "CRM" },
        { label: "n8n & Make / Zapier", detail: "Self-hosted n8n nodes, JSON transformations, multi-app webhooks & event routing.", tag: "Workflows" },
        { label: "AI Agent Integrations", detail: "Connecting LLM tool-calling agents directly to REST APIs, Postgres, and email/chat channels.", tag: "Agents" },
      ],
      links: [{ label: "View Skills", href: "#skills" }, { label: "Book Automation Project", href: "#contact" }],
      followUps: ["What is Abdullah's tech stack?", "How can I hire Abdullah?"],
    };
  }

  // 6. Tech Stack & Skills
  if (
    q.includes("tech") ||
    q.includes("stack") ||
    q.includes("skill") ||
    q.includes("language") ||
    q.includes("framework") ||
    q.includes("python") ||
    q.includes("fastapi") ||
    q.includes("database") ||
    q.includes("sql") ||
    q.includes("postgres") ||
    q.includes("langgraph") ||
    q.includes("langchain") ||
    q.includes("mcp") ||
    q.includes("docker") ||
    q.includes("next.js") ||
    q.includes("typescript")
  ) {
    return {
      title: "Core Technical Stack (25+ Skills)",
      intro: "Organized around production Agentic AI engineering and resilient backend architecture:",
      bullets: [
        { label: "Agentic AI & Protocols", detail: "Agentic AI Development, AI Agents System Design, MCP, LangGraph, LangChain, Prompt Guardrails", tag: "Primary" },
        { label: "Backend & Data", detail: "FastAPI, Python Asyncio, Node.js, WebSockets, PostgreSQL, NeonDB, FAISS, MongoDB", tag: "Systems" },
        { label: "Applied LLMs & ML", detail: "Groq (Llama 3.3), Gemini, OpenAI APIs, Hybrid RAG, Scikit-learn, TensorFlow/Keras CNNs", tag: "AI / ML" },
        { label: "Full-Stack & DevOps", detail: "Next.js 16, React, TypeScript, Tailwind CSS, Docker, Pytest, GitHub Actions CI/CD", tag: "Web & Ops" },
        { label: "Automation", detail: "GoHighLevel (GHL), n8n, Make.com, Zapier, Claude Code, Cursor AI", tag: "Automation" },
      ],
      links: [{ label: "Explore Skills Section", href: "#skills" }],
      followUps: ["What are your top Agentic AI projects?", "Show AI automation skills"],
    };
  }

  // 7. Experience / Internships / Pak Angels / Leadership
  if (
    q.includes("experience") ||
    /\bwork (history|experience)\b|\broles\b|\bcareer\b/.test(q) ||
    q.includes("intern") ||
    q.includes("mentor") ||
    q.includes("judge") ||
    q.includes("pak angels") ||
    q.includes("scouts")
  ) {
    return {
      title: "Experience & Technical Leadership",
      intro: "Hands-on AI/ML engineering internships, international judging, and technical mentorship:",
      bullets: [
        { label: "Pak Angels · Nov 2026", detail: "Appointed Generative & Agentic AI Mentor & Judge evaluating hackathon prototypes & multi-agent workflows.", tag: "Mentor & Judge" },
        { label: "DevelopersHub Corp · Feb–Mar 2026", detail: "AI / ML Intern (Best Award) — built real-world ML models, feature engineering & Git workflows.", tag: "Best Award" },
        { label: "Elevvo Pathways · Feb–Mar 2026", detail: "AI / ML Intern (Cairo, Remote) — EDA, classification/regression & hyperparameter tuning.", tag: "ML Intern" },
        { label: "Agriversity Scouts, UAF · 2023–Present", detail: "Senior Rover Mate & Volunteer Technical Trainer teaching Emerging Technologies to students.", tag: "Leadership" },
      ],
      links: [{ label: "View Experience Timeline", href: "#experience" }],
      followUps: ["Show certifications & awards", "Tell me about Abdullah's education"],
    };
  }

  // 8. Education & Academic Record
  if (
    q.includes("education") ||
    q.includes("degree") ||
    q.includes("university") ||
    q.includes("uaf") ||
    q.includes("cgpa") ||
    q.includes("gpa") ||
    q.includes("study") ||
    q.includes("college") ||
    q.includes("bachelor") ||
    q.includes("smit") ||
    q.includes("saylani")
  ) {
    return {
      title: "Academic Foundation & Training",
      intro: "Computer Science degree paired with intensive applied AI & Data Science training:",
      bullets: [
        { label: "BS Computer Science (2023–2027)", detail: "University of Agriculture Faisalabad (UAF) · CGPA: 3.60 / 4.00 · DSA, OOP, OS, Databases, AI.", tag: "CGPA 3.60" },
        { label: "Saylani Mass IT Training (2024–2025)", detail: "Year-long AI & Data Science certification: Python, FastAPI, OpenCV/Keras, LangGraph, Next.js & Docker.", tag: "AI & DS" },
        { label: "FSc Pre-Engineering (2021–2023)", detail: "Punjab Group of Colleges, Pir Mahal · 945 / 1100 Marks (85.9%).", tag: "85.9%" },
      ],
      links: [{ label: "View Education", href: "#education" }],
      followUps: ["Show certifications & awards", "What is Abdullah's tech stack?"],
    };
  }

  // 9. Certificates & Competitions
  if (q.includes("cert") || q.includes("award") || q.includes("harvard") || q.includes("stanford") || q.includes("cs50") || q.includes("meta") || q.includes("hackathon") || q.includes("leetcode")) {
    return {
      title: "32+ Verified Credentials & Hackathons",
      intro: "Global recognitions across Agentic AI, space systems, algorithmic coding, and leadership:",
      bullets: [
        { label: "AI & Mentorship", detail: "Pak Angels Mentor & Judge, AxioNet Agentic AI Specialist, Open Agent Hackathon 2026 (GenAI Works).", tag: "AI" },
        { label: "Global Hackathons", detail: "2× NASA Space Apps Galactic Problem Solver (2025 & 2026), FortyGuard'26, 4× lablab.ai Hackathons.", tag: "20+ Events" },
        { label: "University & CS", detail: "Harvard CS50x Puzzle Day (9/9 Solved), Stanford Code in Place, Aspire Leaders Program (Harvard Faculty).", tag: "Academic" },
        { label: "Competitive Coding", detail: "Meta Hacker Cup 2025 Competitor, ICSC Global, LeetCode 50 Days Badge.", tag: "Algorithms" },
      ],
      links: [{ label: "Browse All 32 Certificates", href: "#certificates" }],
      followUps: ["Tell me about NASA Space Apps 2025 & 2026", "Show experience & Pak Angels role"],
    };
  }

  // 10. Contact / Hiring / Location / Availability
  if (
    q.includes("hire") ||
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("whatsapp") ||
    q.includes("phone") ||
    q.includes("number") ||
    q.includes("linkedin") ||
    q.includes("github") ||
    q.includes("location") ||
    q.includes("based") ||
    q.includes("live") ||
    q.includes("pakistan") ||
    q.includes("available") ||
    q.includes("freelance") ||
    q.includes("remote")
  ) {
    return {
      title: "Hire or Connect with Abdullah",
      intro: "Available worldwide (remote or hybrid) for Agentic AI Engineering, Backend Systems, and AI Automation roles:",
      bullets: [
        { label: "Direct Email", detail: "muhammadabdullahb52@gmail.com", tag: "Fastest" },
        { label: "WhatsApp", detail: "+923407437039", tag: "Direct" },
        { label: "Location & Availability", detail: "Lahore, Punjab, Pakistan · Open to full-time roles, contracts, and global AI consultations.", tag: "Worldwide" },
        { label: "Profiles", detail: "GitHub (Muhammad-Abdullah-Bilal) · LinkedIn · LeetCode", tag: "Verified" },
      ],
      links: [
        { label: "Send Message via Form", href: "#contact" },
        { label: "WhatsApp Chat", href: "https://wa.me/923407437039", external: true },
        { label: "LinkedIn Profile", href: "https://www.linkedin.com/in/muhammad-abdullah-bilal-a0403b310/", external: true },
        { label: "GitHub", href: "https://github.com/Muhammad-Abdullah-Bilal", external: true },
      ],
      followUps: ["What are your top Agentic AI projects?", "What is Abdullah's tech stack?"],
    };
  }

  // 11. Graceful Structured Fallback
  return {
    title: "Explore Abdullah's Portfolio",
    intro:
      "I specialize in questions about Muhammad Abdullah Bilal's projects, engineering stack, NASA Space Apps work, experience, and credentials.",
    bullets: [
      { label: "Projects (23 Builds)", detail: "Ask about TalentLoom, Amanah AI, BreakIn Direct, BlogBoard, TableMate, ABC Solutions RAG, or Marswalk." },
      { label: "Credentials & Experience", detail: "Ask about Pak Angels Mentor/Judge, NASA Space Apps 2025 & 2026, Harvard CS50, or ML internships." },
      { label: "Hiring & Stack", detail: "Ask about FastAPI, LangGraph, MCP, GoHighLevel, or how to reach Abdullah directly." },
    ],
    followUps: DEFAULT_FOLLOW_UPS,
  };
}
