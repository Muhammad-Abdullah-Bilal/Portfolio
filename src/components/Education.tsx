"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  score?: string;
  description: string;
  highlights: string[];
  badges: string[];
}

export default function Education() {
  const educationData: EducationItem[] = [
    {
      id: "uaf-bscs",
      degree: "Bachelor of Science in Computer Science (BS CS)",
      institution: "University of Agriculture Faisalabad (UAF)",
      period: "2023 – 2027",
      location: "Faisalabad, Pakistan",
      score: "CGPA: 3.60 / 4.00",
      description:
        "Pursuing a Bachelor's degree in Computer Science, building a strong foundation in programming, software engineering, data structures, algorithms, database systems, and artificial intelligence, with an emphasis on practical application and problem-solving.",
      highlights: [
        "Maintained a strong academic record with a 3.60/4.00 CGPA across completed semesters.",
        "Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Systems, Operating Systems, Software Engineering, and Artificial Intelligence.",
        "Developed 15+ practical software and AI projects, applying academic knowledge to real-world problem-solving.",
        "Participated in 20+ national and international hackathons, gaining experience in collaborative development, innovation, and technical problem-solving",
      ],
      badges: ["CGPA 3.60 / 4.0", "Core CS", "Algorithms & DSA", "Software Engineering"],
    },
    {
      id: "saylani-smit",
      degree: "AI & Data Science Certification",
      institution: "Saylani Mass IT Training (SMIT)",
      period: "2024 – 2025",
      location: "Faisalabad, Pakistan · On-site",
      description:
        "Comprehensive year-long technical program covering core Python, backend API development, machine learning lifecycles, and modern agentic LLM architectures.",
      highlights: [
        "Mastered core Python, AI Theory & terminologies, and high-performance backend development with FastAPI and Databases (SQL, NoSQL).",
        "Applied data engineering and computer vision libraries: NumPy, Pandas, and OpenCV with Keras model development lifecycles.",
        "Engineered Generative AI & Agentic solutions with LLMs (Gemini, OpenAI, Ollama), LangChain, and LangGraph.",
        "Implemented full-stack agent interfaces using Next.js chatbot UI and deployed services with Docker & DevOps pipelines.",
      ],
      badges: ["FastAPI & Python", "LangChain & LangGraph", "LLMs (Gemini / OpenAI)", "Docker & Next.js"],
    },
    {
      id: "fsc-pre-eng",
      degree: "FSc Pre-Engineering",
      institution: "Punjab Group of Colleges, Pir Mahal",
      period: "2021 – 2023",
      location: "Pir Mahal, Punjab, Pakistan",
      score: "Marks: 945 / 1100",
      description:
        "Higher secondary education focused on foundational physical and mathematical sciences, establishing quantitative analytical rigor.",
      highlights: [
        "Major Subjects: Mathematics, Physics, and Chemistry.",
        "Secured 945 out of 1100 marks (85.9%), building strong mathematical rigor, calculus, and logical problem-solving foundations.",
      ],
      badges: ["Marks: 945/1100", "Mathematics", "Physics", "Chemistry"],
    },
  ];

  return (
    <section id="education" className="relative py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3"
          >
            <span className="bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
              Education
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed"
          >
            Academic foundation and specialized training in computer science, software engineering, and applied AI.
          </motion.p>
        </div>

        {/* Illuminated Vertical Timeline Container (Matching Screenshot 9 & 10) */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Illuminated Line */}
          <div className="absolute left-3.5 sm:left-8 top-3 bottom-3 w-[2px] bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-500 opacity-60" />

          {/* Timeline Cards List */}
          <div className="space-y-8 sm:space-y-12">
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-10 sm:pl-20 group"
              >
                {/* Illuminated Circular Node along the Line */}
                <div className="absolute left-[15px] sm:left-[33px] top-2 -translate-x-1/2 flex items-center justify-center">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-emerald-400 bg-white dark:bg-[#0B0F19] flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.5)] group-hover:scale-110 transition-transform duration-300">
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                  </div>
                </div>

                {/* Education Card (Glassmorphic panel matching Screenshot 9 & 10) */}
                <div className="glass-panel p-5 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-emerald-500/40 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-emerald-950/20">
                  
                  {/* Top Metadata Row: Date Badge & Score */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-500/30">
                      {edu.period}
                    </span>

                    {edu.score && (
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/10 border border-amber-500/30">
                        {edu.score}
                      </span>
                    )}
                  </div>

                  {/* Degree / Program Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {edu.degree}
                  </h3>

                  {/* Institution Name */}
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                    <p className="text-sm sm:text-base font-semibold text-emerald-600 dark:text-emerald-400/90">
                      {edu.institution}
                    </p>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                      {edu.location}
                    </span>
                  </div>

                  {/* Program Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-5">
                    {edu.description}
                  </p>

                  {/* Key Highlights / Coursework */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-white/5 mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block mb-2">
                      Key Highlights &amp; Coursework:
                    </span>
                    {edu.highlights.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {edu.badges.map((badge, bIndex) => (
                      <span
                        key={bIndex}
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-medium border border-cyan-500/30 bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
