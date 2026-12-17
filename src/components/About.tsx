"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Bot,
  Cpu,
  Layers,
  Activity,
  Layout,
  Zap,
  BarChart3,
  Users,
  Terminal,
  ShieldCheck,
} from "lucide-react";

export default function About() {
  const specializations = [
    {
      title: "Agentic AI & Swarms",
      description:
        "Architecting autonomous multi-agent systems, Model Context Protocol (MCP), LangGraph, LangChain, OpenAI Agents SDK, tool/function calling, and ReAct loops.",
      icon: Bot,
      color: "text-emerald-600 dark:text-emerald-400",
      border: "border-emerald-500/30 hover:border-emerald-400",
      bg: "bg-emerald-50/40 dark:bg-emerald-950/20 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30",
      glow: "hover:shadow-[0_0_25px_-5px_rgba(16,185,129,0.3)]",
      badge: "border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    },
    {
      title: "Advanced RAG & LLMs",
      description:
        "Building production RAG pipelines (Vector RAG, Graph RAG), semantic search, persistent agent memory, prompt-injection guardrails, and Groq (Llama 3.3) & Gemini.",
      icon: Layers,
      color: "text-cyan-600 dark:text-cyan-400",
      border: "border-cyan-500/30 hover:border-cyan-400",
      bg: "bg-cyan-50/40 dark:bg-cyan-950/20 hover:bg-cyan-50/70 dark:hover:bg-cyan-950/30",
      glow: "hover:shadow-[0_0_25px_-5px_rgba(6,182,212,0.3)]",
      badge: "border-cyan-500/30 bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    },
    {
      title: "Systems & Backend Architecture",
      description:
        "Engineering high-throughput asynchronous microservices with FastAPI (Asyncio), Node.js, WebSockets, ClickHouse, PostgreSQL, and robust Pydantic data schemas.",
      icon: Cpu,
      color: "text-indigo-600 dark:text-indigo-400",
      border: "border-indigo-500/30 hover:border-indigo-400",
      bg: "bg-indigo-50/40 dark:bg-indigo-950/20 hover:bg-indigo-50/70 dark:hover:bg-indigo-950/30",
      glow: "hover:shadow-[0_0_25px_-5px_rgba(99,102,241,0.3)]",
      badge: "border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
    },
    {
      title: "Algorithms & Core CS",
      description:
        "Strong fundamentals in Data Structures & Algorithms, vectorized A* heuristic search (NASA Space Apps project), Python AST code parsing, and CNN character models.",
      icon: Activity,
      color: "text-rose-600 dark:text-rose-400",
      border: "border-rose-500/30 hover:border-rose-400",
      bg: "bg-rose-50/40 dark:bg-rose-950/20 hover:bg-rose-50/70 dark:hover:bg-rose-950/30",
      glow: "hover:shadow-[0_0_25px_-5px_rgba(244,63,94,0.3)]",
      badge: "border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300",
    },
    {
      title: "Full-Stack Development",
      description:
        "Developing responsive, accessible modern web applications using Next.js, React, TypeScript, Tailwind CSS, RESTful endpoints, and clean client-server architecture.",
      icon: Layout,
      color: "text-sky-600 dark:text-sky-400",
      border: "border-sky-500/30 hover:border-sky-400",
      bg: "bg-sky-50/40 dark:bg-sky-950/20 hover:bg-sky-50/70 dark:hover:bg-sky-950/30",
      glow: "hover:shadow-[0_0_25px_-5px_rgba(14,165,233,0.3)]",
      badge: "border-sky-500/30 bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300",
    },
    {
      title: "Workflow & AI Automation",
      description:
        "Hands-on experience in GoHighLevel (GHL) CRM workflows and business automation, with practical knowledge of n8n, Make.com, Zapier, Webhooks, and API orchestration.",
      icon: Zap,
      color: "text-amber-600 dark:text-amber-400",
      border: "border-amber-500/30 hover:border-amber-400",
      bg: "bg-amber-50/40 dark:bg-amber-950/20 hover:bg-amber-50/70 dark:hover:bg-amber-950/30",
      glow: "hover:shadow-[0_0_25px_-5px_rgba(245,158,11,0.3)]",
      badge: "border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300",
    },
    {
      title: "Data Science & Bio-ML",
      description:
        "Exploratory data analysis with Pandas, NumPy, Scikit-learn, Plotly, and bioinformatics survival modeling across multidimensional TCGA cancer genomics data.",
      icon: BarChart3,
      color: "text-teal-600 dark:text-teal-400",
      border: "border-teal-500/30 hover:border-teal-400",
      bg: "bg-teal-50/40 dark:bg-teal-950/20 hover:bg-teal-50/70 dark:hover:bg-teal-950/30",
      glow: "hover:shadow-[0_0_25px_-5px_rgba(20,184,166,0.3)]",
      badge: "border-teal-500/30 bg-teal-50 dark:bg-teal-500/10 text-teal-700 dark:text-teal-300",
    },
    {
      title: "Mentoring & Technical Leadership",
      description:
        "Appointed Generative & Agentic AI Mentor & Judge at Pak Angels (ID: PAGAI-NS-0046), international hackathon evaluator, and volunteer trainer at Agriversity Scouts.",
      icon: Users,
      color: "text-purple-600 dark:text-purple-400",
      border: "border-purple-500/30 hover:border-purple-400",
      bg: "bg-purple-50/40 dark:bg-purple-950/20 hover:bg-purple-50/70 dark:hover:bg-purple-950/30",
      glow: "hover:shadow-[0_0_25px_-5px_rgba(168,85,247,0.3)]",
      badge: "border-purple-500/30 bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300",
    },
  ];

  return (
    <section id="about" className="relative py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Custom Differentiator */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3"
          >
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              About Me
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-slate-700 dark:text-slate-300 font-normal leading-relaxed"
          >
            AI Engineer, Systems Architect, and autonomous agent builder bridging intelligent reasoning with scalable backend architecture.
          </motion.p>
        </div>

        {/* ================= WORKSPACE SHOWCASE & PLACEHOLDER FRAME ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full mb-12 glass-panel rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl relative"
        >
          {/* Top Mac-style Titlebar */}
          <div className="px-4 py-3 bg-slate-100/90 dark:bg-[#0B0F19]/90 border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <span className="hidden sm:flex text-xs font-mono text-slate-600 dark:text-slate-400 items-center gap-1.5 truncate min-w-0">
              <Terminal className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
              <span className="truncate">m-abdullah-bilal // core-architecture &amp; telemetry</span>
            </span>
            <div className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400/80 flex items-center gap-1 flex-shrink-0">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>NASA &amp; Pak Angels Verified</span>
            </div>
          </div>

          {/* Differentiated Visual Showcase: Split Layout (Workspace Photo Placeholder + Telemetry Terminal) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Left: Simple Minimalist Architecture Graphic */}
            <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[360px] bg-white dark:bg-[#07090F] flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10 overflow-hidden group p-4 sm:p-6">
              <div className="relative w-full h-full min-h-[280px] sm:min-h-[320px]">
                <Image
                  src="/workspace.svg?v=3"
                  alt="Agentic AI &amp; Systems Architecture"
                  fill
                  unoptimized
                  className="object-contain object-center group-hover:scale-[1.02] transition-transform duration-500"
                  priority
                />
              </div>
            </div>

            {/* Right: Architecture & Agentic Telemetry Visualizer */}
            <div className="lg:col-span-6 p-5 sm:p-7 bg-slate-50/80 dark:bg-[#0B0F19]/80 font-mono text-xs text-slate-700 dark:text-slate-300 leading-relaxed flex flex-col justify-between min-w-0">
              <div className="space-y-2 overflow-x-auto pb-1">
                <div className="flex items-center justify-between text-slate-500 pb-1 border-b border-slate-200 dark:border-white/5">
                  <span>{"// Agentic Swarm Architecture"}</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">STATUS: ACTIVE</span>
                </div>
                <p>
                  <span className="text-purple-600 dark:text-purple-400">class</span>{" "}
                  <span className="text-cyan-600 dark:text-cyan-400">AgenticReasoningLoop</span>:
                </p>
                <p className="pl-4">
                  <span className="text-purple-600 dark:text-purple-400">async def</span>{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">execute_workflow</span>
                  (self, query: <span className="text-amber-600 dark:text-amber-400">UserPrompt</span>) -&gt; <span className="text-amber-600 dark:text-amber-400">Plan</span>:
                </p>
                <p className="pl-8 text-slate-500 dark:text-slate-400">
                  context = <span className="text-purple-600 dark:text-purple-400">await</span> self.rag_engine.retrieve(query)
                </p>
                <p className="pl-8 text-slate-500 dark:text-slate-400">
                  tools = <span className="text-purple-600 dark:text-purple-400">await</span> self.mcp_client.list_tools()
                </p>
                <p className="pl-8 text-slate-500 dark:text-slate-400">
                  decision = <span className="text-purple-600 dark:text-purple-400">await</span> self.agent.reason(context, tools)
                </p>
                <p className="pl-8 text-emerald-600 dark:text-emerald-400">
                  <span className="text-purple-600 dark:text-purple-400">return await</span> decision.dispatch_actions()
                </p>
              </div>

              {/* Verified Metrics Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-slate-200 dark:border-white/5 mt-4">
                <div className="p-2 rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/5 text-center shadow-sm">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block font-medium">CGPA</span>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">3.60 / 4.0</span>
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/5 text-center shadow-sm">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block truncate font-medium">NASA Space Apps</span>
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400 truncate block">Galactic Solver</span>
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/5 text-center shadow-sm">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block font-medium">AI Systems</span>
                  <span className="text-xs font-bold text-cyan-600 dark:text-cyan-400">15+ Deployed</span>
                </div>
                <div className="p-2 rounded-lg bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/5 text-center shadow-sm">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase block font-medium">Pak Angels</span>
                  <span className="text-xs font-bold text-purple-600 dark:text-purple-400">Appointed Judge</span>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* ================= NARRATIVE BIO DUAL COLUMN (HONEST & METRIC-DRIVEN) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-panel p-6 sm:p-8 rounded-2xl mb-14 border border-slate-200 dark:border-white/10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            <div>
              <p className="mb-4">
                I’m Muhammad Abdullah Bilal, an <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">AI Engineer &amp; Systems Architect</strong> completing Computer Science at the University of Agriculture Faisalabad (<strong className="text-emerald-600 dark:text-emerald-400 font-semibold">CGPA 3.60 / 4.00</strong>) and specializing as a dedicated <strong className="text-teal-600 dark:text-teal-400 font-semibold">Agentic AI &amp; Backend Engineer</strong> from Pakistan.
              </p>
              <p>
                My passion lies in <strong className="text-purple-600 dark:text-purple-400 font-semibold">Agentic AI and Intelligent Workflows</strong>. I have deep hands-on experience building systems with <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">AI Agents, tool &amp; function calling, RAG (Retrieval-Augmented Generation), LangChain, LangGraph, OpenAI Agents SDK, Model Context Protocol (MCP)</strong>, persistent memory, multi-agent swarms, and defensive prompt engineering. I love building systems that can reason, invoke tools, interact with external databases, and automate complex multi-step processes.
              </p>
            </div>
            <div>
              <p className="mb-4">
                Rather than commercial agency client work, my skills have been rigorously forged through <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">competitive international hackathons, deep algorithmic practice, and self-driven portfolio systems</strong>. I have engineered <strong className="text-cyan-600 dark:text-cyan-400 font-semibold">15+ practical AI and backend projects</strong> exploring real-world problems.
              </p>
              <p>
                These projects include the <strong className="text-amber-600 dark:text-amber-400 font-semibold">NASA Space Apps Challenge</strong> (2× Galactic Problem Solver in 2025 &amp; 2026) with the <em className="text-rose-600 dark:text-rose-400 font-semibold not-italic">Marswalk Navigators</em> A* path-planning engine, AST code introspection and test generation engines, and high-performance backend systems. I also serve as an appointed <strong className="text-purple-600 dark:text-purple-400 font-semibold">Generative &amp; Agentic AI Mentor &amp; Judge at Pak Angels</strong>, evaluating emerging developers in 20+ international competitions.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ================= 8-CARD SPECIALIZATION GRID WITH VIBRANT ACCENTS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {specializations.map((spec, i) => {
            const Icon = spec.icon;
            return (
              <motion.div
                key={spec.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`glass-panel p-5 rounded-xl border border-slate-200 dark:border-white/10 ${spec.border} ${spec.bg} ${spec.glow} transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${spec.color}`} />
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${spec.badge}`}>
                      CORE
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {spec.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {spec.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
