"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Eye, ChevronDown, ChevronUp } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { useIsMobile } from "@/hooks/useIsMobile";

interface Project {
  id: string;
  title: string;
  category: "all" | "ai" | "backend" | "ml" | "web";
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
  featured: boolean;
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState<"all" | "ai" | "backend" | "ml" | "web">("all");
  const [showAll, setShowAll] = useState(false);
  const isMobile = useIsMobile();
  const initialCount = isMobile ? 3 : 6;

  // Comprehensive Project Catalogue
  // Top 8 user-prioritized flagship/core projects ranked #1-#8, followed by remaining 15 projects ranked #9-#23 by technical depth and importance.
  const projects: Project[] = [
    // ================= TOP 8 PRIORITIZED PROJECTS (RANKED #1 - #8) =================
    {
      id: "talentloom",
      title: "TalentLoom – AI Recruiting Platform",
      category: "web",
      description:
        "AI recruitment platform featuring semantic candidate discovery, Coral Protocol MCP for tool orchestration, automated offer summaries, and voice agents.",
      tags: ["React", "TypeScript", "Coral Protocol MCP", "Crossmint", "ElevenLabs"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/talent-loom-37",
      image: "/projects/talentloom-v2.png",
      featured: true,
    },
    {
      id: "amanah-ai",
      title: "Amanah AI",
      category: "web",
      description:
        "Intelligent Zakat and charitable assistance platform using document intelligence, urgency scoring, human verification, and normalized PostgreSQL schemas.",
      tags: ["Next.js", "FastAPI", "PostgreSQL", "Groq", "Tailwind CSS"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/Amanah-Ai",
      image: "/projects/amanah-ai-v2.png",
      featured: true,
    },
    {
      id: "breakin-direct",
      title: "BreakIn Direct – Proof-of-Work Hiring",
      category: "web",
      description:
        "Zero-resumé simulation hiring platform featuring pseudonym sprint collaboration, anti-spam code evaluation, mentor feedback, and recruiter pipelines.",
      tags: ["Next.js", "FastAPI", "MongoDB", "OpenAI API", "shadcn/ui"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/BreakIn",
      image: "/projects/breakin-direct-v2.png",
      featured: true,
    },
    {
      id: "brainbridge",
      title: "BrainBridge – Inclusive Career Platform",
      category: "web",
      description:
        "Career matching platform translating complex job descriptions into plain language, assessing workplace accommodations, and adhering to WCAG standards.",
      tags: ["React", "TypeScript", "FastAPI", "Groq", "LangChain", "JWT"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/BrainBridge",
      image: "/projects/brainbridge-v2.png",
      featured: true,
    },
    {
      id: "linkedin-resume",
      title: "LinkedIn AI Resume Agent",
      category: "ai",
      description:
        "AI career assistant matching resumes against job specs, generating ATS scorecards, and creating tailored resumes and cover letters with factual guardrails.",
      tags: ["Python", "JavaScript", "Groq", "Gradio", "PDF/DOCX"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/Linkedin-Resume-Agent",
      image: "/projects/linkedin-resume-v2.png",
      featured: true,
    },
    {
      id: "convoscribe",
      title: "ConvoScribe – Meeting Intelligence",
      category: "ai",
      description:
        "Speech-to-text intelligence pipeline transcribing multi-speaker audio, identifying speakers, extracting key decisions, and assigning action items.",
      tags: ["Python", "Whisper API", "Groq LLM", "FastAPI", "NLP"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/Convoscribe",
      image: "/projects/convoscribe-v2.png",
      featured: true,
    },
    {
      id: "blogboard",
      title: "BlogBoard (AI Blog Generator)",
      category: "ai",
      description:
        "Autonomous article-generation workflow creating and publishing research-backed technical AI/ML articles through scheduled GitHub Actions.",
      tags: ["Python", "LangGraph", "Groq", "GitHub Actions", "Markdown"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/AI-Blog-Generator",
      image: "/projects/blogboard-v3.png",
      featured: false,
    },
    {
      id: "restaurant-agent",
      title: "TableMate – Restaurant Ordering AI Agent",
      category: "ai",
      description:
        "Conversational ordering agent managing menu exploration, dietary restrictions, contextual cart modifications, and automated checkout flows.",
      tags: ["Python", "LangChain", "FastAPI", "Streamlit", "Groq"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal",
      liveUrl: "https://table-mate-frontend.vercel.app/",
      image: "/projects/restaurant-agent-v3.png",
      featured: false,
    },

    // ================= REMAINING PROJECTS (RANKED #9 - #23 BY ENGINEERING IMPORTANCE) =================
    {
      id: "marswalk",
      title: "Marswalk Navigators",
      category: "backend",
      description:
        "Terrain-aware routing engine for the NASA Space Apps Challenge using vectorized A* path-planning across Martian elevation, slope, and roughness grids.",
      tags: ["Python", "FastAPI", "NumPy", "A* Algorithm", "Pytest"],
      githubUrl: "https://github.com/shamveelmazhar/marswalk-navigators",
      liveUrl: "https://marswalk-navigators.vercel.app/",
      image: "/projects/marswalk-v2.png",
      featured: false,
    },
    {
      id: "abc-hr-rag",
      title: "ABC Solutions – Enterprise HR Hybrid RAG",
      category: "ai",
      description:
        "Multi-department agentic RAG portal partitioning corporate policies in FAISS with LangGraph sub-query routing, Groq LLM, and NeonDB PostgresSaver memory.",
      tags: ["Next.js", "FastAPI", "LangGraph", "FAISS", "NeonDB", "Groq"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/HR-RAG-Agent-Backend",
      image: "/projects/abc-hr-rag-v2.png",
      featured: false,
    },
    {
      id: "autotest-agent",
      title: "AutoTest Agent",
      category: "ai",
      description:
        "Autonomous developer agent parsing Python Abstract Syntax Trees (AST) and specs to formulate test strategies and execute generated pytest suites in a sandbox.",
      tags: ["Python", "Groq LLM", "AST Analysis", "Pytest", "Flask"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/AutoTest-Agent",
      image: "/projects/autotest-agent-v2.png",
      featured: false,
    },
    {
      id: "consensus-broker",
      title: "Multi-Modal Consensus Broker",
      category: "backend",
      description:
        "Real-time WebSocket telemetry ingestion server in Node.js streaming and arbitrating live data feeds between parallel vision and sensor systems.",
      tags: ["Node.js", "WebSockets", "JavaScript", "Telemetry Core", "MongoDB"],
      githubUrl: "https://github.com/madiha-creator/MULTI-MODEL-CONSENCUS",
      image: "/projects/consensus-broker-v2.png",
      featured: false,
    },
    {
      id: "crisis-response",
      title: "CrisisResponse – Command Center",
      category: "web",
      description:
        "Multi-agent emergency response assistant providing situation classification, localized disaster protocols, and step-by-step guidance via a Next.js UI.",
      tags: ["Next.js", "React", "FastAPI", "OpenAI Agents SDK", "GPT Models"],
      githubUrl: "https://github.com/habib-u-rahman/CrisisResponse",
      image: "/projects/crisis-response-v2.png",
      featured: false,
    },
    {
      id: "production-chaos",
      title: "Production Chaos Controller",
      category: "ai",
      description:
        "Autonomous agentic decision engine for film production that detects live disruptions, evaluates schedule/cost impacts, and generates recovery plans.",
      tags: ["Next.js", "FastAPI", "ClickHouse MCP", "Gemini", "Python"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/Production-Chaos-Controller",
      image: "/projects/production-chaos-v2.png",
      featured: false,
    },
    {
      id: "scamshield",
      title: "ScamShield AI",
      category: "ai",
      description:
        "Explainable AI security application analyzing suspicious URLs, screenshots, and text via a LangGraph-style workflow with prompt-injection defense.",
      tags: ["Python", "FastAPI", "LangGraph", "SQLite", "React"],
      githubUrl: "https://github.com/Yasirkhan790/ScamShield-AI",
      image: "/projects/scamshield-v2.png",
      featured: false,
    },
    {
      id: "omnipost",
      title: "OmniPost AI – Content Generation Agent",
      category: "ai",
      description:
        "Multi-platform autonomous social agent creating contextual posts for LinkedIn, Facebook, and Instagram with real-time Tavily search integration.",
      tags: ["Next.js", "FastAPI", "Groq", "PostgreSQL", "Tavily"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/Omnipost-AI",
      image: "/projects/omnipost-v2.png",
      featured: false,
    },
    {
      id: "exoplanet-lab",
      title: "Exoplanet Lab – AI Space Exploration",
      category: "ml",
      description:
        "NASA Space Apps project exploring exoplanets through transit light-curve analysis, orbital simulations, and interactive Three.js 3D visualizations.",
      tags: ["React", "Three.js", "React Three Fiber", "Data Visualization"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/Exoplanet",
      image: "/projects/exoplanet-lab-v2.png",
      featured: false,
    },
    {
      id: "skin-specialist",
      title: "AI Skin Specialist",
      category: "ml",
      description:
        "Multimodal consultation assistant processing voice descriptions and dermatological imagery to deliver structured medical triage guidance.",
      tags: ["Gradio", "Groq Whisper", "Vision AI", "Deepgram", "Python"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/AI-Skin-Specialist",
      image: "/projects/skin-specialist-v2.png",
      featured: false,
    },
    {
      id: "oncolnc-brca",
      title: "OncoLnc-BRCA – Survival Analysis ML",
      category: "ml",
      description:
        "Bioinformatics machine learning pipeline analyzing TCGA breast cancer gene expression datasets with Cox proportional hazards and Kaplan-Meier modeling.",
      tags: ["Python", "Scikit-learn", "Pandas", "TCGA Genomics", "Lifelines"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/OncoLnc-BRCA",
      image: "/projects/oncolnc-brca-v2.png",
      featured: false,
    },
    {
      id: "autonest",
      title: "AutoNest – Personal Finance AI Agent",
      category: "ml",
      description:
        "Personal finance analytics dashboard analyzing transaction datasets, tracking multi-category expense trends, budget allocations, and financial insights.",
      tags: ["Python", "Streamlit", "Pandas", "Plotly", "Gemini API"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/Financing-AI-Agent",
      image: "/projects/autonest-v2.png",
      featured: false,
    },
    {
      id: "offline-recognition",
      title: "Offline Letter & Digit Recognition",
      category: "ml",
      description:
        "Offline desktop application utilizing a Convolutional Neural Network (CNN) trained on EMNIST for 62-class alphanumeric character recognition.",
      tags: ["Python", "TensorFlow", "Keras", "CNN", "Tkinter"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/Offline-Letter-Number-Recognition",
      image: "/projects/offline-recognition-v2.png",
      featured: false,
    },
    {
      id: "ecovision-ai",
      title: "EcoVision AI",
      category: "web",
      description:
        "Product sustainability analyzer offering drag-and-drop image previews, threshold-based eco scoring, confidence indicators, and Flask ML API integration.",
      tags: ["React", "TypeScript", "Vite", "shadcn/ui", "Axios"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/eco-vision-spark",
      image: "/projects/ecovision-ai-v2.png",
      featured: false,
    },
    {
      id: "nexus-mentor",
      title: "Nexus Mentor (MentorMatch.AI)",
      category: "web",
      description:
        "Mentorship matching platform featuring validated 3-step Mentor & Mentee onboarding wizards, role-based workflows, and a custom Radix/shadcn design system.",
      tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"],
      githubUrl: "https://github.com/Muhammad-Abdullah-Bilal/nexus-mentor",
      image: "/projects/nexus-mentor-v2.png",
      featured: false,
    },
  ];

  const filterTabs = [
    { id: "all", label: "All Projects" },
    { id: "ai", label: "AI Solutions" },
    { id: "backend", label: "Backend & Systems" },
    { id: "ml", label: "ML & Data Science" },
    { id: "web", label: "Web Apps" },
  ];

  const filteredProjects = projects.filter(
    (p) => activeTab === "all" || p.category === activeTab
  );

  const displayedProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, initialCount);

  return (
    <section id="projects" className="relative py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3"
          >
            <span className="bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed"
          >
            Comprehensive portfolio showcasing innovative AI agents, intelligent systems, backend architectures, and full-stack applications.
          </motion.p>
        </div>

        {/* Tabbed Category Filter Bar (Matching Screenshot 5 & 6) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as typeof activeTab);
                  setShowAll(false);
                }}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 scale-105"
                    : "glass-panel text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Projects Cards Grid (3 Columns on Desktop, matching Screenshots 5 & 6) */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {displayedProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="glass-panel rounded-2xl border border-slate-200 dark:border-white/10 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-xl hover:shadow-2xl hover:shadow-emerald-950/30 hover:scale-[1.01]"
              >
                {/* Top Project UI Preview Window */}
                <div
                  className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900 border-b border-slate-200 dark:border-white/10"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  />

                  {/* Subtle gradient overlay for crisp badge contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-slate-950/15 pointer-events-none" />

                  {/* Featured Star Badge for Top Projects */}
                  {project.featured && (
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[11px] font-semibold backdrop-blur-md shadow-md">
                      <Star className="w-3 h-3 fill-current text-white" />
                      <span>Featured</span>
                    </div>
                  )}

                  {/* GitHub Icon Link on Top Right */}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/95 text-slate-900 dark:bg-slate-950/85 dark:text-white hover:bg-emerald-500 dark:hover:bg-emerald-500 hover:text-white dark:hover:text-white border border-slate-200 dark:border-white/20 backdrop-blur-md shadow-md transition-all"
                    aria-label="View Source Code"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>

                  {/* Card Content Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Project Title */}
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {project.title}
                      </h3>

                      {/* Project Description */}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-5 line-clamp-3">
                        {project.description}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap items-center gap-1.5 mb-6">
                        {project.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Full-Width "Review" Action Button (Matching Screenshot 5 & 6) */}
                    <div className="pt-2">
                      <a
                        href={project.liveUrl || project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 shadow-md shadow-emerald-500/20 hover:scale-[1.01] active:scale-[0.99]"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Review</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
          </AnimatePresence>
        </motion.div>

        {/* Expandable "Show More" Button (Matching Screenshot 6) */}
        {filteredProjects.length > initialCount && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-red-500 via-rose-500 to-red-600 hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg shadow-red-500/25 hover:scale-105 active:scale-95 focus:outline-none cursor-pointer"
            >
              {showAll ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  <span>Show Less</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4 animate-bounce" />
                  <span>Show More ({filteredProjects.length - initialCount} more)</span>
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
