"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Brain,
  Cpu,
  Layers,
  Activity,
  Zap,
  Database,
  Sparkles,
  Terminal,
  Workflow,
  ChevronDown,
  ChevronUp,
  Server,
  Code2,
  Box,
  FileCode,
  Network,
  Sliders,
  MessageSquare,
  Braces,
  Globe,
  Binary,
} from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";

interface SkillItem {
  id: string;
  name: string;
  icon: React.ElementType;
  percentage: number;
  summary: string;
  previewTags: string[];
  color: string;
  glow: string;
}

export default function Skills() {
  const [showMore, setShowMore] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const isMobile = useIsMobile();
  const initialCount = isMobile ? 6 : 10;

  // TOP 10 PRIMARY SKILLS (Flagship focus areas at the front: Agentic AI, System Design, Gen AI, Prompt Engineering, etc.)
  const top10Skills: SkillItem[] = [
    {
      id: "agentic-ai",
      name: "Agentic AI Development",
      icon: Brain,
      percentage: 96,
      summary: "Autonomous decision-making agent loops, multi-agent coordination, and adaptive tool invocation systems.",
      previewTags: ["Multi-Agent", "Autonomous"],
      color: "text-emerald-400",
      glow: "hover:border-emerald-500/50 hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)]",
    },
    {
      id: "ai-system-design",
      name: "AI Agents System Design",
      icon: Bot,
      percentage: 94,
      summary: "Architecting resilient agent state machines, structured short/long-term memory, and defensive execution guardrails.",
      previewTags: ["Agent Architecture", "System Design"],
      color: "text-emerald-400",
      glow: "hover:border-emerald-500/50 hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)]",
    },
    {
      id: "generative-ai",
      name: "Generative AI",
      icon: Sparkles,
      percentage: 95,
      summary: "Multimodal generative pipelines with state-of-the-art vision, audio, reasoning, and foundational LLM models.",
      previewTags: ["Multimodal AI", "Transformers"],
      color: "text-cyan-400",
      glow: "hover:border-cyan-500/50 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)]",
    },
    {
      id: "prompt-engineering",
      name: "Prompt Engineering",
      icon: MessageSquare,
      percentage: 96,
      summary: "Few-shot templates, Chain-of-Thought (CoT) prompting, adversarial defense, and structured JSON output schema extraction.",
      previewTags: ["Chain-of-Thought", "Guardrails"],
      color: "text-indigo-400",
      glow: "hover:border-indigo-500/50 hover:shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)]",
    },
    {
      id: "chatbot-dev",
      name: "Chatbot Development",
      icon: Bot,
      percentage: 93,
      summary: "Context-aware conversational assistants with session state persistence, intent routing, and real-time tool calling.",
      previewTags: ["Conversational Memory", "Multi-Turn"],
      color: "text-teal-400",
      glow: "hover:border-teal-500/50 hover:shadow-[0_0_20px_-5px_rgba(20,184,166,0.3)]",
    },
    {
      id: "fastapi-python",
      name: "FastAPI & Python Asyncio",
      icon: Server,
      percentage: 94,
      summary: "High-throughput asynchronous microservices, Uvicorn ASGI workers, Pydantic data validation, and RESTful routing.",
      previewTags: ["Async Endpoints", "Pydantic Schemas"],
      color: "text-emerald-400",
      glow: "hover:border-emerald-500/50 hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)]",
    },
    {
      id: "ghl-automation",
      name: "GoHighLevel (GHL)",
      icon: Zap,
      percentage: 91,
      summary: "Enterprise CRM automation, custom pipeline routing, webhook triggers, and multi-channel client nurture workflows.",
      previewTags: ["CRM Automation", "Lead Pipelines"],
      color: "text-amber-400",
      glow: "hover:border-amber-500/50 hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.3)]",
    },
    {
      id: "javascript-typescript",
      name: "JavaScript & TypeScript",
      icon: Braces,
      percentage: 93,
      summary: "Modern ES6+ syntax, strict type safety, asynchronous event-driven programming, and full-stack interfaces.",
      previewTags: ["TypeScript", "ES6+ Async"],
      color: "text-sky-400",
      glow: "hover:border-sky-500/50 hover:shadow-[0_0_20px_-5px_rgba(14,165,233,0.3)]",
    },
    {
      id: "web-development",
      name: "Web Development",
      icon: Globe,
      percentage: 92,
      summary: "Modern web applications with Next.js App Router, React components, and responsive, accessible Tailwind CSS styling.",
      previewTags: ["Next.js", "React & Tailwind"],
      color: "text-blue-400",
      glow: "hover:border-blue-500/50 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)]",
    },
    {
      id: "software-engineering",
      name: "Software Engineering",
      icon: Binary,
      percentage: 95,
      summary: "Core computer science fundamentals, clean code architecture, object-oriented design patterns, and agile engineering practices.",
      previewTags: ["Clean Architecture", "OOP Design"],
      color: "text-purple-400",
      glow: "hover:border-purple-500/50 hover:shadow-[0_0_20px_-5px_rgba(168,85,247,0.3)]",
    },
  ];

  // ADDITIONAL SKILLS (Accessible in the "Show More" expansion grid)
  const additionalSkills: SkillItem[] = [
    {
      id: "python-core",
      name: "Python",
      icon: FileCode,
      percentage: 96,
      summary: "Primary programming language for AI agent orchestration, asynchronous backend microservices, data processing, and scripting.",
      previewTags: ["Asyncio", "Core OOP"],
      color: "text-emerald-400",
      glow: "hover:border-emerald-500/50 hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)]",
    },
    {
      id: "machine-learning",
      name: "Machine Learning",
      icon: Brain,
      percentage: 92,
      summary: "Applied supervised learning, classification, regression pipelines, exploratory data analysis (EDA), and evaluation with Scikit-learn.",
      previewTags: ["Scikit-learn", "EDA & Modeling"],
      color: "text-rose-400",
      glow: "hover:border-rose-500/50 hover:shadow-[0_0_20px_-5px_rgba(244,63,94,0.3)]",
    },
    {
      id: "mcp-protocol",
      name: "Model Context Protocol (MCP)",
      icon: Layers,
      percentage: 95,
      summary: "Standardized protocol connecting autonomous agents to external tools, filesystem resources, and databases.",
      previewTags: ["MCP Protocol", "Tool Registration"],
      color: "text-indigo-400",
      glow: "hover:border-indigo-500/50 hover:shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)]",
    },
    {
      id: "langchain-langgraph",
      name: "LangChain & LangGraph",
      icon: Network,
      percentage: 94,
      summary: "Stateful agent graphs, cyclic workflow routing, checkpoint persistence, and autonomous ReAct reasoning loops.",
      previewTags: ["StateGraph", "ReAct Loops"],
      color: "text-cyan-400",
      glow: "hover:border-cyan-500/50 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)]",
    },
    {
      id: "rag-systems",
      name: "Advanced RAG Systems",
      icon: Sparkles,
      percentage: 93,
      summary: "Retrieval-Augmented Generation featuring hybrid vector retrieval, contextual chunking, and semantic reranking.",
      previewTags: ["Vector Search", "Semantic Rerank"],
      color: "text-cyan-400",
      glow: "hover:border-cyan-500/50 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)]",
    },
    {
      id: "llm-integration",
      name: "LLM Integration",
      icon: Cpu,
      percentage: 94,
      summary: "Production integrations with Groq (Llama 3.3), Google Gemini, and OpenAI APIs with robust error and rate-limit handling.",
      previewTags: ["Groq & Gemini", "OpenAI APIs"],
      color: "text-teal-400",
      glow: "hover:border-teal-500/50 hover:shadow-[0_0_20px_-5px_rgba(20,184,166,0.3)]",
    },
    {
      id: "databases-sql",
      name: "PostgreSQL & Databases",
      icon: Database,
      percentage: 91,
      summary: "Relational data modeling, ACID transaction safety, indexed queries in PostgreSQL, and fast analytical storage.",
      previewTags: ["PostgreSQL", "Relational SQL"],
      color: "text-sky-400",
      glow: "hover:border-sky-500/50 hover:shadow-[0_0_20px_-5px_rgba(14,165,233,0.3)]",
    },
    {
      id: "astar-heuristics",
      name: "A* Algorithm & Heuristics",
      icon: Activity,
      percentage: 95,
      summary: "Vectorized 2.5D terrain path-planning and heuristic navigation engineered for the NASA Space Apps Challenge.",
      previewTags: ["NASA Space Apps", "Path Planning"],
      color: "text-rose-400",
      glow: "hover:border-rose-500/50 hover:shadow-[0_0_20px_-5px_rgba(244,63,94,0.3)]",
    },
    {
      id: "python-ast",
      name: "Python AST & Pytest",
      icon: Code2,
      percentage: 93,
      summary: "Abstract Syntax Tree code inspection, automated test suite generation, and isolated subprocess sandbox execution.",
      previewTags: ["AST Parsing", "Pytest Gen"],
      color: "text-emerald-400",
      glow: "hover:border-emerald-500/50 hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)]",
    },
    {
      id: "deep-learning-cnn",
      name: "Deep Learning (CNNs)",
      icon: Brain,
      percentage: 90,
      summary: "Convolutional Neural Networks for alphanumeric character classification on EMNIST with 92%+ test accuracy.",
      previewTags: ["CNNs", "PyTorch / Keras"],
      color: "text-rose-400",
      glow: "hover:border-rose-500/50 hover:shadow-[0_0_20px_-5px_rgba(244,63,94,0.3)]",
    },
    {
      id: "docker-git",
      name: "Docker & Git CI/CD",
      icon: Box,
      percentage: 91,
      summary: "Containerized environments for reproducible agent deployments, Git version control, and automated GitHub CI/CD workflows.",
      previewTags: ["Docker", "GitHub CI/CD"],
      color: "text-blue-400",
      glow: "hover:border-blue-500/50 hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)]",
    },
    {
      id: "claude-code",
      name: "Claude Code",
      icon: Terminal,
      percentage: 92,
      summary: "Agentic developer workflows, terminal command automation, subagent orchestration, and deep codebase introspection.",
      previewTags: ["Agentic CLI", "Codebase Workflows"],
      color: "text-amber-400",
      glow: "hover:border-amber-500/50 hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.3)]",
    },
    {
      id: "n8n-automation",
      name: "n8n Automation",
      icon: Workflow,
      percentage: 90,
      summary: "Self-hosted workflow automations, custom node triggers, JSON transformations, and webhook data integration.",
      previewTags: ["Self-Hosted", "Webhooks"],
      color: "text-amber-400",
      glow: "hover:border-amber-500/50 hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.3)]",
    },
    {
      id: "make-zapier",
      name: "Make.com & Zapier",
      icon: Sliders,
      percentage: 91,
      summary: "Visual business logic automations, multi-scenario routing, and automated webhook event integrations.",
      previewTags: ["Make.com", "Zapier Logic"],
      color: "text-amber-400",
      glow: "hover:border-amber-500/50 hover:shadow-[0_0_20px_-5px_rgba(245,158,11,0.3)]",
    },
    {
      id: "vibe-engineering",
      name: "AI-Assisted Engineering",
      icon: Code2,
      percentage: 95,
      summary: "Advanced AI-augmented engineering workflows with Cursor AI, combining rapid prototyping with rigorous architecture verification.",
      previewTags: ["Cursor AI", "Rapid Dev"],
      color: "text-purple-400",
      glow: "hover:border-purple-500/50 hover:shadow-[0_0_20px_-5px_rgba(168,85,247,0.3)]",
    },
  ];

  const allSkills = [...top10Skills, ...additionalSkills];
  const visiblePrimarySkills = allSkills.slice(0, initialCount);
  const hiddenExtraSkills = allSkills.slice(initialCount);

  const renderSkillCard = (skill: SkillItem, index: number) => {
    const Icon = skill.icon;
    const isHovered = hoveredId === skill.id;
    const colDesktop = index % 5;
    const tooltipPosClass =
      colDesktop === 0
        ? "left-0 translate-x-0"
        : colDesktop === 4
          ? "right-0 left-auto translate-x-0"
          : "left-1/2 -translate-x-1/2";
    const arrowPosClass =
      colDesktop === 0
        ? "left-8"
        : colDesktop === 4
          ? "right-8"
          : "left-1/2 -translate-x-1/2";

    return (
      <div
        key={skill.id}
        className="relative"
        onMouseEnter={() => setHoveredId(skill.id)}
        onMouseLeave={() => setHoveredId(null)}
        onClick={() => setHoveredId(isHovered ? null : skill.id)}
      >
        {/* Base Skill Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: (index % 10) * 0.03 }}
          className={`glass-panel p-3.5 sm:p-5 rounded-2xl border border-white/10 ${skill.glow} transition-all duration-300 text-center flex flex-col items-center justify-between min-h-[135px] sm:min-h-[145px] group hover:scale-[1.03] shadow-lg cursor-pointer`}
        >
          {/* Glowing Top Icon */}
          <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center mb-2.5 transition-transform duration-300 group-hover:scale-110">
            <Icon className={`w-5 h-5 ${skill.color}`} />
          </div>

          {/* Skill Name */}
          <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors tracking-tight mb-2.5 line-clamp-2">
            {skill.name}
          </h3>

          {/* Clean Keyword Badges (1-2 real tags, no "+2") */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 w-full">
            {skill.previewTags.map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className="px-2 py-0.5 rounded-full text-[10px] font-medium border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Mobile Inline Detail Drawer (Tap to expand, zero horizontal overflow) */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="md:hidden w-full overflow-hidden mt-3 pt-2.5 border-t border-slate-200 dark:border-white/10 text-left"
              >
                <div className="flex items-center justify-between text-[11px] font-mono font-bold mb-1">
                  <span className="text-emerald-600 dark:text-emerald-400">Proficiency</span>
                  <span className="text-slate-700 dark:text-slate-300">{skill.percentage}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-1.5">
                  <div
                    style={{ width: `${skill.percentage}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400"
                  />
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {skill.summary}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Sleek Tooltip Popover on Hover (Desktop / Tablet, edge-aware) */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className={`hidden md:block absolute z-50 bottom-[calc(100%+8px)] ${tooltipPosClass} w-[270px] sm:w-[290px] p-4 rounded-xl bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-xl border border-emerald-500/40 shadow-xl shadow-emerald-950/20 dark:shadow-emerald-950/50 pointer-events-none`}
            >
              {/* Header: Skill Name & Proficiency % */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 tracking-tight">
                  {skill.name}
                </span>
                <span className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                  {skill.percentage}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mb-2.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.percentage}%` }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400"
                />
              </div>

              {/* Description Summary */}
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {skill.summary}
              </p>

              {/* Bottom Subtle Arrow Pointer */}
              <div className={`absolute -bottom-1.5 ${arrowPosClass} w-3 h-3 bg-white dark:bg-[#0F172A] border-r border-b border-emerald-500/40 rotate-45`} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <section id="skills" className="relative py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3"
          >
            <span className="bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
              Skills &amp; Expertise
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed"
          >
            Specialized technical expertise spanning Agentic AI, autonomous multi-agent architectures, LLM reasoning pipelines, and modern full-stack systems.
          </motion.p>
        </div>

        {/* Primary Skills Cards Grid (6 on mobile, 10 on tablet/desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {visiblePrimarySkills.map((skill, index) => renderSkillCard(skill, index))}
        </div>

        {/* Expandable Additional Skills Grid */}
        <AnimatePresence>
          {showMore && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-visible mt-4"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 pt-2">
                {hiddenExtraSkills.map((skill, index) =>
                  renderSkillCard(skill, index + initialCount)
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Signature Glowing Expand Button */}
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setShowMore(!showMore)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-red-500 via-rose-500 to-red-600 hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg shadow-red-500/25 hover:scale-105 active:scale-95 focus:outline-none cursor-pointer"
          >
            {showMore ? (
              <>
                <ChevronUp className="w-4 h-4" />
                <span>Show Less</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 animate-bounce" />
                <span>Show More ({hiddenExtraSkills.length} more)</span>
              </>
            )}
          </button>
        </div>

      </div>
    </section>
  );
}
