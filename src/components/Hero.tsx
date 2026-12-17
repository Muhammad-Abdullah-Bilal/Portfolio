"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  Trophy,
  Code2,
  GraduationCap,
  Brain,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetCodeIcon, GmailIcon } from "@/components/Icons";

export default function Hero() {
  const stats = [
    {
      icon: Brain,
      value: "15+",
      label: "AI Systems",
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-500/20",
    },
    {
      icon: Code2,
      value: "20+",
      label: "Hackathons & Comps",
      color: "text-cyan-600 dark:text-cyan-400",
      bg: "bg-cyan-50 dark:bg-cyan-500/10 border-cyan-500/20",
    },
    {
      icon: GraduationCap,
      value: "3.60",
      label: "BS CS (UAF)",
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-50 dark:bg-purple-500/10 border-purple-500/20",
    },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/muhammad-abdullah-bilal-a0403b310/",
      icon: LinkedinIcon,
      style: "text-[#0A66C2] bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 border-[#0A66C2]/30 hover:border-[#0A66C2] shadow-[0_0_15px_rgba(10,102,194,0.15)] hover:shadow-[0_0_25px_rgba(10,102,194,0.4)]",
    },
    {
      name: "GitHub",
      href: "https://github.com/Muhammad-Abdullah-Bilal",
      icon: GithubIcon,
      style: "text-slate-900 dark:text-white bg-slate-900/10 dark:bg-white/10 hover:bg-slate-900/20 dark:hover:bg-white/20 border-slate-300 dark:border-white/20 hover:border-slate-500 dark:hover:border-white shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,255,255,0.25)]",
    },
    {
      name: "LeetCode",
      href: "https://leetcode.com/u/Muhammad-Abdullah-Bilal/",
      icon: LeetCodeIcon,
      style: "text-[#FFA116] bg-[#FFA116]/10 hover:bg-[#FFA116]/20 border-[#FFA116]/30 hover:border-[#FFA116] shadow-[0_0_15px_rgba(255,161,22,0.15)] hover:shadow-[0_0_25px_rgba(255,161,22,0.4)]",
    },
    {
      name: "Email",
      href: "mailto:muhammadabdullahb52@gmail.com",
      icon: GmailIcon,
      style: "text-[#EA4335] bg-[#EA4335]/10 hover:bg-[#EA4335]/20 border-[#EA4335]/30 hover:border-[#EA4335] shadow-[0_0_15px_rgba(234,67,53,0.15)] hover:shadow-[0_0_25px_rgba(234,67,53,0.4)]",
    },
  ];

  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex items-center justify-center pt-8 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* ================= LEFT COLUMN ================= */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start text-left z-10"
          >
            {/* Top Subtitle / Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono mb-4 tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              AVAILABLE FOR AGENTIC AI &amp; BACKEND ROLES
            </div>

            {/* Main Name Heading with Gradient Mask */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-4">
              <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
                Muhammad Abdullah
              </span>{" "}
              <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
                Bilal
              </span>
            </h1>

            {/* Subtitle 1: Primary Titles */}
            <h2 className="text-lg sm:text-xl font-semibold text-emerald-600 dark:text-emerald-400 tracking-wide mb-2">
              AI Engineer | Agentic AI &amp; AI Automation | Backend Systems
            </h2>

            {/* Subtitle 2: Mission Statement */}
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl mb-2 font-normal">
              Building Intelligent and Automated Agentic AI Systems with state-of-the-art Technologies and Frameworks.
            </p>

            {/* Subtitle 3: Special Accent Credential with distinct Emerald '&' delimiter */}
            <p className="text-sm sm:text-base font-semibold mb-6 flex flex-wrap items-center">
              <span className="text-blue-600 dark:text-cyan-400">2× NASA Space Apps Galactic Problem Solver</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold mx-2 text-base">&amp;</span>
              <span className="text-purple-600 dark:text-purple-400">Appointed AI Mentor/Judge</span>
            </p>

            {/* Social Links Row */}
            <div className="flex items-center gap-3.5 mb-10">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className={`w-12 h-12 sm:w-13 sm:h-13 rounded-full flex items-center justify-center border transition-all duration-300 hover:scale-110 active:scale-95 ${item.style}`}
                  >
                    <Icon className="w-6 h-6 sm:w-6.5 sm:h-6.5" />
                  </a>
                );
              })}
            </div>

            {/* 3 Stat Metric Counters */}
            <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-start sm:justify-center sm:gap-20 lg:gap-24 w-full pt-6 border-t border-slate-200 dark:border-white/5">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                    className="flex flex-col items-center text-center gap-1.5 group"
                  >
                    <div
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-sm ${stat.bg}`}
                    >
                      <Icon className={`w-4 h-4 ${stat.color}`} />
                    </div>
                    <span className={`text-xl sm:text-2xl font-bold ${stat.color} tracking-tight leading-tight`}>
                      {stat.value}
                    </span>
                    <span className="text-xs text-slate-600 dark:text-slate-400 font-medium tracking-tight">
                      {stat.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* ================= RIGHT COLUMN (PORTRAIT & CREDENTIALS) ================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-5 flex items-center justify-center relative mt-6 lg:mt-0"
          >
            {/* Ambient Backlight Glow */}
            <div className="absolute w-72 h-72 sm:w-80 sm:h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

            {/* Floating Decorative Colored Dots (as seen in reference screenshot) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-2 right-12 w-4 h-4 rounded-full bg-emerald-400/80 shadow-lg shadow-emerald-400/50"
            />
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute bottom-10 left-6 w-3 h-3 rounded-full bg-purple-400/80 shadow-lg shadow-purple-400/50"
            />
            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute top-1/2 right-2 sm:-right-4 w-3.5 h-3.5 rounded-full bg-cyan-400/80 shadow-lg shadow-cyan-400/50"
            />

            {/* Circular Framed Profile Container */}
            <div className="relative flex flex-col items-center sm:mb-6">
              {/* Outer Golden/Amber Ring */}
              <div className="w-60 h-60 sm:w-80 sm:h-80 rounded-full p-[3px] bg-gradient-to-tr from-amber-400/70 via-emerald-400/50 to-amber-300/80 shadow-2xl shadow-emerald-500/10 relative">
                {/* Inner Frame */}
                <div className="w-full h-full rounded-full overflow-hidden bg-[#0B0F19] flex items-center justify-center relative border-4 border-[#0B0F19] shadow-inner">
                  
                  {/* High-Tech Developer Avatar / Portrait - Original, Clear & Bright (Unoptimized Full Quality) */}
                  <Image
                    src="/abdullah-bilal-original.jpg?v=2"
                    alt="Muhammad Abdullah Bilal"
                    fill
                    unoptimized
                    className="object-cover object-[center_18%] brightness-[1.1] contrast-[1.05] saturate-[1.03] transition-all duration-300"
                    priority
                  />

                  {/* Clean, subtle bottom rim accent that keeps the suit and photo bright and fully visible */}
                  <div className="absolute inset-x-0 bottom-0 py-2.5 px-3 bg-gradient-to-t from-[#0B0F19]/80 via-[#0B0F19]/35 to-transparent flex flex-col items-center justify-end text-center select-none z-10 pointer-events-none">
                    <span className="text-xs sm:text-sm font-bold text-white tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                      M. Abdullah Bilal
                    </span>
                    <span className="text-[10px] sm:text-[11px] text-emerald-400 font-mono tracking-wide font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                      Systems &amp; Agentic AI
                    </span>
                  </div>

                </div>
              </div>

              {/* Credential Badges (Side-by-side below portrait on mobile; floating symmetrically on sm+) */}
              <div className="mt-5 grid grid-cols-2 gap-2 w-full max-w-[350px] sm:mt-0 sm:block sm:w-auto sm:max-w-none">
                {/* Badge 1: NASA Space Apps */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                  className="sm:absolute sm:-bottom-6 sm:-left-10 glass-panel rounded-xl p-2 sm:p-2.5 shadow-2xl sm:max-w-[200px] border border-slate-200 dark:border-white/10 backdrop-blur-md"
                >
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center flex-shrink-0">
                      <Trophy className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] sm:text-[11px] font-bold text-amber-600 dark:text-amber-300 whitespace-nowrap">
                        2× NASA Space Apps
                      </span>
                      <span className="text-[8.5px] sm:text-[9px] text-slate-600 dark:text-slate-400 font-medium truncate">
                        Galactic Problem Solver
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Badge 2: Pak Angels Mentor / Judge */}
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut", delay: 0.5 }}
                  className="sm:absolute sm:-bottom-6 sm:-right-10 glass-panel rounded-xl p-2 sm:p-2.5 shadow-2xl sm:max-w-[185px] border border-slate-200 dark:border-white/10 backdrop-blur-md"
                >
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                      <Award className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] sm:text-[11px] font-bold text-purple-600 dark:text-purple-300 whitespace-nowrap">
                        Pak Angels Judge
                      </span>
                      <span className="text-[8.5px] sm:text-[9px] text-slate-600 dark:text-slate-400 font-medium truncate">
                        Agentic AI Mentor
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
