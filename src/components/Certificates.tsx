"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  X,
} from "lucide-react";
import { useIsMobile } from "@/hooks/useIsMobile";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  domain: string;
  credentialId?: string;
  image: string;
  description: string;
  category: "ai-agents" | "hackathons" | "academic" | "internships";
}

export default function Certificates() {
  const [showAll, setShowAll] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const isMobile = useIsMobile();
  const initialCount = isMobile ? 3 : 6;

  // Close lightbox modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const certificates: Certificate[] = [
    {
      id: "pak-angels-judge",
      title: "Noble Service Recognition — Mentor & Judge",
      issuer: "Pak Angels",
      issueDate: "November 2026",
      domain: "Agentic AI & Mentorship",
      credentialId: "PAGAI-NS-0046",
      image: "/certificates/pak_angels_judge_mentor.png",
      description:
        "Appointed mentor and technical judge for emerging AI engineers, evaluating agentic architectures and RAG pipelines.",
      category: "ai-agents",
    },
    {
      id: "axionet-agentic-ai",
      title: "Agentic AI Specialist",
      issuer: "AxioNet Technologies",
      issueDate: "October 2026",
      domain: "Agentic AI & Swarms",
      credentialId: "AXT-AI-26-013",
      image: "/certificates/axionet_agentic_ai.png",
      description:
        "Specialized training in autonomous decision-making agents, multi-agent frameworks, tool orchestration, and adaptive execution loops.",
      category: "ai-agents",
    },
    {
      id: "genai-open-agent-hackathon",
      title: "Open Agent Hackathon 2026",
      issuer: "GenAI Works (Steve Nouri)",
      issueDate: "October 2026",
      domain: "Autonomous Agents",
      credentialId: "CERT-2026-G5PB5",
      image: "/certificates/genai_works_open_agent_hackathon.png",
      description:
        "Building and deploying open agent systems through vibe coding and autonomous workflows, certified by Steve Nouri (CEO, GenAI.Works).",
      category: "ai-agents",
    },
    {
      id: "nasa-space-apps-2026",
      title: "2026 NASA Space Apps — Galactic Problem Solver",
      issuer: "NASA International Space Apps Challenge",
      issueDate: "November 2026",
      domain: "Martian Surface AI",
      image: "/certificates/nasa_space_apps_2026.jpg",
      description:
        "Galactic Problem Solver award signed by Program Scientist Marc Kuchner. Engineered the Marswalk Navigators terrain-aware path planner for the 'Interplanetary Survival Guide: Martian Map' challenge.",
      category: "hackathons",
    },
    {
      id: "nasa-space-apps-2025",
      title: "2025 NASA Space Apps — Galactic Problem Solver",
      issuer: "NASA International Space Apps Challenge",
      issueDate: "October 2025",
      domain: "Exoplanet AI & Orbital Analysis",
      image: "/certificates/nasa_space_apps_galactic_solver.png",
      description:
        "Galactic Problem Solver award signed by Program Scientist Dr. Keith Gaddis. Built deep learning transit light-curve models with Team Nexa for 'A World Away: Hunting for Exoplanets with AI'.",
      category: "hackathons",
    },
    {
      id: "fortyguard-hackathon",
      title: "FortyGuard Hackathon'26 — Demonstrated Excellence",
      issuer: "FortyGuard",
      issueDate: "August 2026",
      domain: "Urban AI & Heat Resilience",
      image: "/certificates/fortyguard_hackathon_excellence.jpg",
      description:
        "Recognized for technical excellence and innovation in developing a hyperlocal urban heat-risk assessment platform, authorized by Jay Sadiq (Founder & CEO).",
      category: "hackathons",
    },
    {
      id: "developershub-internship",
      title: "AI & Machine Learning Internship — Best Award",
      issuer: "DevelopersHub Corporation",
      issueDate: "March 2026",
      domain: "Machine Learning & AI",
      credentialId: "DHC-1503",
      image: "/certificates/developershub_ai_ml_internship.png",
      description:
        "Completed a 6-week intensive AI & Machine Learning internship with the prestigious 'Best Award' distinction for outstanding technical contribution.",
      category: "internships",
    },
    {
      id: "aspire-leaders-program",
      title: "Aspire Leaders Program 2025",
      issuer: "Aspire Institute (Harvard University Faculty)",
      issueDate: "October 2025",
      domain: "Leadership & AI Ethics",
      image: "/certificates/aspire_leaders_program.png",
      description:
        "Completed comprehensive 40-hour coursework across leadership, AI ethics, and trust, certified by Harvard Business School professors Tarun Khanna and Karim Lakhani.",
      category: "academic",
    },
    {
      id: "harvard-cs50-puzzle",
      title: "CS50x Puzzle Day — 9/9 Puzzles Solved",
      issuer: "Harvard University",
      issueDate: "April 2025",
      domain: "Algorithmic Thinking",
      credentialId: "71ef2be9-c624-40c1-8b83-9003c3f99a5c",
      image: "/certificates/harvard_cs50_puzzle_day.png",
      description:
        "Certified by Prof. David J. Malan from Cambridge, MA, for solving 9 out of 9 complex algorithmic puzzles under rigorous constraints.",
      category: "academic",
    },
    {
      id: "stanford-code-in-place",
      title: "Code in Place — Python Methodologies",
      issuer: "Stanford University",
      issueDate: "June 2025",
      domain: "Computer Science & Python",
      credentialId: "wj44wy",
      image: "/certificates/stanford_code_in_place.png",
      description:
        "Rigorous coursework based on Stanford's flagship CS106A course, certified by Prof. Christopher Piech covering computational problem solving.",
      category: "academic",
    },
    {
      id: "meta-hacker-cup",
      title: "Meta Hacker Cup 2025 Competitor",
      issuer: "Meta",
      issueDate: "October 2025",
      domain: "Competitive Programming",
      credentialId: "1726879898514979",
      image: "/certificates/meta_hacker_cup_round1.png",
      description:
        "Progressed through the competitive Meta Hacker Cup 2025 tournament, ranking 1,371st globally in the Practice Round and advancing through Round 1.",
      category: "hackathons",
    },
    {
      id: "icsc-competition",
      title: "International Computer Science Competition",
      issuer: "ICSC Global",
      issueDate: "September 2025",
      domain: "Algorithmic Logic",
      credentialId: "QR-2025-FFAFF27B09D",
      image: "/certificates/icsc_competition_2025.png",
      description:
        "Successfully participated in the international qualification round, solving advanced problems in algorithmic computing and mathematical logic.",
      category: "hackathons",
    },
    {
      id: "codebettle-ai-automation",
      title: "AI Automation Course — Batch 1",
      issuer: "CodeBettle",
      issueDate: "2026",
      domain: "Workflow Automation & AI",
      credentialId: "CBAIB1007",
      image: "/certificates/codebettle_ai_automation.png",
      description:
        "Course completion in building intelligent automation workflows, webhook pipelines, and integrating AI agents into business operations.",
      category: "ai-agents",
    },
    {
      id: "internet-of-agents",
      title: "The Internet of Agents Hackathon",
      issuer: "lablab.ai (@Solana Skyline)",
      issueDate: "September 2025",
      domain: "Agentic Swarms & Web3",
      credentialId: "cmg2lmj0b0033570s1f2mfbq3",
      image: "/certificates/lablab_internet_of_agents.png",
      description:
        "Competitive global hackathon building autonomous agent swarms, decentralized tool calls, and decentralized agent workflows.",
      category: "hackathons",
    },
    {
      id: "lablab-gpt5",
      title: "Co-Creating with GPT-5 Hackathon",
      issuer: "lablab.ai",
      issueDate: "August 2025",
      domain: "Next-Gen Generative AI",
      credentialId: "cmf2u389g00488c0sa4kiskq6",
      image: "/certificates/lablab_gpt5_hackathon.png",
      description:
        "Outstanding performance and attendance for designing innovative generative AI workflows and next-generation reasoning architectures.",
      category: "hackathons",
    },
    {
      id: "trae-ai-ide",
      title: "Trae AI IDE: Zero Limits Hackathon",
      issuer: "lablab.ai",
      issueDate: "June 2025",
      domain: "AI Engineering Tools",
      credentialId: "cmd5yymg7000w6h0sah4ihjug",
      image: "/certificates/lablab_trae_ai_ide.png",
      description:
        "Competitive development utilizing intelligent AI IDE environments to build automated coding and reasoning pipelines.",
      category: "hackathons",
    },
    {
      id: "neuravia-hacks",
      title: "NeuraVia Hacks 2025 Participant",
      issuer: "NeuraVia",
      issueDate: "August 2025",
      domain: "AI & Neural Systems",
      image: "/certificates/neuravia_hacks_2025.png",
      description:
        "Participated in NeuraVia Hacks 2025 hackathon focusing on artificial intelligence and neural computing innovations.",
      category: "hackathons",
    },
    {
      id: "elevvo-internship",
      title: "Machine Learning Internship",
      issuer: "Elevvo",
      issueDate: "March 2026",
      domain: "Applied Machine Learning",
      image: "/certificates/elevvo_ml_internship.png",
      description:
        "Certificate of Achievement for successfully completing the 1-month Machine Learning Internship Program at Elevvo, Cairo, Egypt.",
      category: "internships",
    },
    {
      id: "deeplearning-ai-everyone",
      title: "AI For Everyone",
      issuer: "DeepLearning.AI / Coursera",
      issueDate: "July 2025",
      domain: "AI Strategy & Foundations",
      credentialId: "PEVTDOHOFOIP",
      image: "/certificates/deeplearning_ai_for_everyone.png",
      description:
        "Authorized by DeepLearning.AI and taught by AI pioneer Andrew Ng, covering foundational principles of machine learning and modern AI.",
      category: "academic",
    },
    {
      id: "pak-angels-genai-developer",
      title: "Generative AI Application Developer",
      issuer: "Pak Angels",
      issueDate: "August 2025",
      domain: "Generative AI & LLMs",
      credentialId: "8e423296be94a9cf",
      image: "/certificates/pak_angels_genai_developer.png",
      description:
        "Completed intensive Generative AI Application Developer training (Cohort 11) with 'Skilled Performer' award distinction.",
      category: "ai-agents",
    },
    {
      id: "nexus-ai-ml",
      title: "Machine Learning Proficiency",
      issuer: "Nexus AI Digital",
      issueDate: "2026",
      domain: "Machine Learning & Data",
      image: "/certificates/nexus_ai_machine_learning.png",
      description:
        "Comprehensive 6-week program mastering machine learning pipelines and intelligent data processing algorithms.",
      category: "internships",
    },
    {
      id: "icodeguru-guest-speaker",
      title: "Guest Speaker & Technical Trainer",
      issuer: "iCodeGuru & ADIGHSSD",
      issueDate: "July 2026",
      domain: "Community Tech Leadership",
      image: "/certificates/icode_guru_guest_speaker.jpeg",
      description:
        "Awarded Certificate of Appreciation by Dr. Zafar Shahid for serving as Guest Speaker and Trainer in the Computer Literacy Program.",
      category: "internships",
    },
    {
      id: "lablab-ai-genesis",
      title: "/execute: AI Genesis Hackathon",
      issuer: "lablab.ai",
      issueDate: "April 2025",
      domain: "AI System Genesis",
      image: "/certificates/lablab_ai_genesis.png",
      description:
        "Participated and submitted solutions in the global /execute: AI Genesis hackathon developing generative applications.",
      category: "hackathons",
    },
    {
      id: "devtown-gdg-chatbot",
      title: "Generative AI Chatbot Bootcamp",
      issuer: "DevTown & Google Developer Groups",
      issueDate: "March 2026",
      domain: "Chatbot Architecture",
      credentialId: "KUCcB",
      image: "/certificates/devtown_genai_chatbot_gdg.png",
      description:
        "Participated in hands-on Generative AI Chatbot bootcamp in collaboration with Google Developer Groups on Campus - VIT-AP.",
      category: "ai-agents",
    },
    {
      id: "devtown-msit-chatbot",
      title: "Generative AI Chatbot Development",
      issuer: "DevTown & Microsoft Student Chapter",
      issueDate: "March 2026",
      domain: "Conversational AI",
      credentialId: "1OtJNS",
      image: "/certificates/devtown_genai_chatbot_msit.png",
      description:
        "Participation and project completion for Generative AI Chatbot in collaboration with Microsoft Learn Student Ambassador chapter.",
      category: "ai-agents",
    },
    {
      id: "leetcode-50-days",
      title: "LeetCode 50 Days Problem Solving Badge",
      issuer: "LeetCode",
      issueDate: "2026",
      domain: "DSA & Problem Solving",
      image: "/certificates/leetcode_50_days_badge.png",
      description:
        "Prestigious competitive coding milestone for maintaining daily problem-solving consistency on LeetCode across algorithms and data structures.",
      category: "academic",
    },
    {
      id: "coursera-communication",
      title: "Communication Skills for Engineers",
      issuer: "Packt & Coursera",
      issueDate: "July 2025",
      domain: "Professional Engineering",
      credentialId: "CCQ35SL814KX",
      image: "/certificates/coursera_communication_skills.png",
      description:
        "Completed structured curriculum on high-impact professional technical communication and workplace leadership.",
      category: "academic",
    },
    {
      id: "codebettle-genai-workshop",
      title: "Generative AI & New Tech Skill Stack",
      issuer: "CodeBettle",
      issueDate: "January 2026",
      domain: "Generative AI",
      image: "/certificates/codebettle_genai_workshop.png",
      description:
        "Hands-on workshop on practical generative AI engineering, modern tool stacks, and industry application.",
      category: "ai-agents",
    },
    {
      id: "mindluster-ai-ethics",
      title: "AI Ethics Principles & Governance",
      issuer: "MindLuster",
      issueDate: "April 2024",
      domain: "AI Governance",
      credentialId: "17587159879",
      image: "/certificates/mindluster_ai_ethics.png",
      description:
        "Certified course on ethical artificial intelligence principles, bias mitigation, and safety governance frameworks.",
      category: "ai-agents",
    },
    {
      id: "mindluster-leading-orgs",
      title: "Leading Organizations",
      issuer: "MindLuster",
      issueDate: "April 2024",
      domain: "Organizational Leadership",
      credentialId: "17587155746",
      image: "/certificates/mindluster_leading_organizations.png",
      description:
        "Management and team leadership strategies for organizational growth and high-performing engineering culture.",
      category: "academic",
    },
    {
      id: "mindluster-comm-skills",
      title: "Communication Skills Importance",
      issuer: "MindLuster",
      issueDate: "April 2024",
      domain: "Workplace Communication",
      credentialId: "17587159861",
      image: "/certificates/mindluster_communication_skills.png",
      description:
        "Principles of effective stakeholder communication, active listening, and technical presentation.",
      category: "academic",
    },
    {
      id: "uaf-freelancing",
      title: "Digital Business & Global Commerce Workshop",
      issuer: "Freelancing Club, UAF",
      issueDate: "August 2025",
      domain: "Business & Commerce",
      image: "/certificates/uaf_freelancing_club.png",
      description:
        "Completed practical hands-on workshop on international freelancing, digital commercialization, and digital marketing.",
      category: "internships",
    },
  ];

  // Filter categories
  const categories = [
    { id: "all", label: "All Credentials", count: certificates.length },
    { id: "ai-agents", label: "AI & Agents", count: certificates.filter((c) => c.category === "ai-agents").length },
    { id: "hackathons", label: "Hackathons & Competitions", count: certificates.filter((c) => c.category === "hackathons").length },
    { id: "academic", label: "Academic & Global", count: certificates.filter((c) => c.category === "academic").length },
    { id: "internships", label: "Internships & Training", count: certificates.filter((c) => c.category === "internships").length },
  ];

  const filteredCertificates =
    activeCategory === "all"
      ? certificates
      : certificates.filter((cert) => cert.category === activeCategory);

  const displayedCertificates = showAll
    ? filteredCertificates
    : filteredCertificates.slice(0, initialCount);

  return (
    <section id="certificates" className="relative py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3"
          >
            <span className="bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
              Professional Certificates
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed"
          >
            Authentic verified credentials and global competition awards demonstrating mastery across Agentic AI, machine learning pipelines, space systems, and algorithmic computing.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setShowAll(false);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                    : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificates Grid (3 Columns on Desktop with Real Images) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {displayedCertificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="glass-panel rounded-2xl border border-slate-200 dark:border-white/10 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-xl hover:shadow-2xl hover:shadow-emerald-950/20 hover:scale-[1.01]"
              >
                {/* Real Certificate Image Frame */}
                <div
                  onClick={() => setSelectedCert(cert)}
                  className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden cursor-pointer group/img border-b border-slate-200 dark:border-white/10"
                >
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Subtle Dark Gradient Overlay for Badges */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/40 pointer-events-none" />

                  {/* Top Domain & Date Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold border border-emerald-500/35 bg-white/95 text-emerald-700 dark:bg-slate-950/85 dark:text-emerald-300 backdrop-blur-md shadow-md truncate">
                      {cert.domain}
                    </span>
                    <span className="text-[11px] font-mono text-slate-800 dark:text-white/90 bg-white/95 dark:bg-slate-950/85 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-white/15 shadow-md flex-shrink-0">
                      {cert.issueDate}
                    </span>
                  </div>

                  {/* Hover Quick Action Badge */}
                  <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 text-white font-semibold text-xs backdrop-blur-[2px]">
                    <Eye className="w-4 h-4 text-emerald-400" />
                    <span>View Full Certificate</span>
                  </div>
                </div>

                {/* Certificate Body Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Certificate Title */}
                    <h3
                      onClick={() => setSelectedCert(cert)}
                      className="text-base font-bold text-slate-900 dark:text-white tracking-tight mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors cursor-pointer line-clamp-2"
                    >
                      {cert.title}
                    </h3>

                    {/* Issuer Organization */}
                    <p className="text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400/90 mb-2.5 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                      <span className="truncate">{cert.issuer}</span>
                    </p>

                    {/* Description */}
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-4 line-clamp-3">
                      {cert.description}
                    </p>
                  </div>

                  {/* Bottom Action Footer */}
                  <div className="pt-3 border-t border-slate-200 dark:border-white/5 flex flex-col gap-2">
                    {cert.credentialId && (
                      <div className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-700 dark:text-slate-300 flex items-center justify-between">
                        <span className="text-[9px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                          ID:
                        </span>
                        <span className="text-cyan-600 dark:text-cyan-400 font-bold truncate max-w-[200px]" title={cert.credentialId}>
                          {cert.credentialId}
                        </span>
                      </div>
                    )}

                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="w-full mt-0.5 py-2 px-3 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-emerald-500 hover:text-white border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer group/btn"
                    >
                      <Eye className="w-3.5 h-3.5 text-emerald-500 group-hover/btn:text-white transition-colors" />
                      <span>Preview</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Expandable "Show More" Button */}
        {filteredCertificates.length > initialCount && (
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
                  <span>
                    Show More ({filteredCertificates.length - initialCount} more in this category)
                  </span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Interactive Certificate Lightbox Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md p-4 sm:p-6 md:p-10 flex items-center justify-center overflow-y-auto"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full bg-white dark:bg-[#0B0F19] border border-slate-200 dark:border-emerald-500/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col my-auto max-h-[90vh]"
              >
                {/* Modal Header */}
                <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-white/10 flex items-center justify-between bg-slate-50 dark:bg-white/5">
                  <div className="flex items-center gap-2.5 pr-4 truncate">
                    <Award className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    <div className="truncate">
                      <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                        {selectedCert.title}
                      </h4>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                        {selectedCert.issuer} • {selectedCert.issueDate}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedCert(null)}
                    className="p-1.5 rounded-lg bg-slate-200 dark:bg-white/10 hover:bg-red-500 hover:text-white text-slate-700 dark:text-slate-300 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Certificate High-Res Image Display */}
                <div className="relative flex-1 min-h-[300px] sm:min-h-[450px] bg-slate-950 flex items-center justify-center p-3 overflow-hidden">
                  <div className="relative w-full h-full min-h-[300px] sm:min-h-[450px]">
                    <Image
                      src={selectedCert.image}
                      alt={selectedCert.title}
                      fill
                      className="object-contain"
                      sizes="(max-width: 1024px) 100vw, 900px"
                      priority
                    />
                  </div>
                </div>

                {/* Modal Footer / Verification Bar */}
                <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 dark:bg-white/5 text-center sm:text-left">
                  <div className="text-xs">
                    {selectedCert.credentialId && (
                      <span className="font-mono text-slate-600 dark:text-slate-300 block">
                        Credential ID:{" "}
                        <span className="font-bold text-cyan-600 dark:text-cyan-400">
                          {selectedCert.credentialId}
                        </span>
                      </span>
                    )}
                    <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                      Domain: {selectedCert.domain}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setSelectedCert(null)}
                      className="px-5 py-2 rounded-xl bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 text-slate-800 dark:text-slate-200 font-semibold text-xs transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
