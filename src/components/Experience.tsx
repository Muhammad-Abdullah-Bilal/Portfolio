"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  skills: string[];
}

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      id: "pak-angels",
      role: "Generative & Agentic AI Mentor / Judge",
      company: "Pak Angels",
      period: "Nov 2026",
      location: "Remote · Appointed Role",
      description:
        "Selected as a technical mentor and judge following the Agentic & Generative AI program, supporting participants and evaluating submissions during the end-of-course hackathon.",
      achievements: [
        "Mentored hackathon participants throughout their building process, resolving technical queries and guiding agentic AI implementations.",
        "Reviewed project submissions alongside team evaluators, scoring AI workflows and prototypes to assist senior leadership in final rankings.",
      ],
      skills: ["Agentic AI", "Mentorship", "Project Evaluation", "Prompt Engineering", "Hackathon"],
    },
    {
      id: "developershub",
      role: "AI / Machine Learning Intern",
      company: "DevelopersHub Corporation©",
      period: "Feb 2026 – Mar 2026",
      location: "Remote · 2 mos",
      description:
        "Completed a 6-week AI & Machine Learning internship focused on building real-world machine learning models and data preprocessing pipelines.",
      achievements: [
        "Built and evaluated machine learning models using real-world datasets with feature engineering and model optimization.",
        "Performed data preprocessing, feature transformation, and managed modular project using Git and GitHub.",
      ],
      skills: ["Python", "Machine Learning", "Data Preprocessing", "Feature Engineering", "Git & GitHub"],
    },
    {
      id: "elevvo",
      role: "AI / Machine Learning Intern",
      company: "Elevvo Pathways",
      period: "Feb 2026 – Mar 2026",
      location: "Cairo, Egypt · Remote · 2 mos",
      description:
        "Hands-on machine learning internship applying classification and regression algorithms on structured datasets.",
      achievements: [
        "Applied classification and regression models on structured data with thorough EDA and data transformations.",
        "Conducted model performance evaluations and enhanced accuracy through systematic hyperparameter tuning.",
      ],
      skills: ["Machine Learning", "Python", "EDA", "Classification & Regression", "Hyperparameter Tuning"],
    },
    {
      id: "scouts-leadership",
      role: "Senior Rover Mate & Volunteer Technical Trainer",
      company: "Agriversity Scouts Group, UAF",
      period: "Sep 2023 – Present",
      location: "Faisalabad, Pakistan · On-site",
      description:
        "Active member of the Agriversity Scouts Group at the University of Agriculture, Faisalabad, contributing to university events, community service initiatives, scouting activities, and youth development as a Senior Rover Mate.",
      achievements: [
        "Participated in university events, social welfare initiatives, community service activities, tree plantation campaigns, and blood group screening camps.",
        "Engaged in outdoor scouting activities including hiking, trekking, and one-night camping programs.",
        "Served as a volunteer technical trainer, teaching a Computer Literacy course module on Emerging Technologies and Data Collection to 9th-grade students.",
      ],
      skills: ["Senior Rover Mate", "Social Service Duties", "Tree Plantation & Camps", "Hiking & Trekking", "Computer Literacy"],
    },
  ];

  return (
    <section id="experience" className="relative py-24 scroll-mt-20">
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
              Professional Experience
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed"
          >
            Journey through cutting-edge AI development, systems engineering, and technical leadership roles.
          </motion.p>
        </div>

        {/* Illuminated Vertical Timeline Container (Matching Screenshot 7 & 8) */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Illuminated Line */}
          <div className="absolute left-3.5 sm:left-8 top-3 bottom-3 w-[2px] bg-gradient-to-b from-emerald-400 via-teal-400 to-cyan-500 opacity-60" />

          {/* Timeline Items List */}
          <div className="space-y-8 sm:space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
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

                {/* Experience Card (Glassmorphic panel matching Screenshot 7 & 8) */}
                <div className="glass-panel p-5 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 hover:border-emerald-500/40 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-emerald-950/20">
                  
                  {/* Top Metadata Row: Date Badge & Location */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-500/30">
                      {exp.period}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Job Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {exp.role}
                  </h3>

                  {/* Company Name */}
                  <p className="text-sm sm:text-base font-semibold text-emerald-600 dark:text-emerald-400/90 mb-4">
                    {exp.company}
                  </p>

                  {/* Role Overview */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-5">
                    {exp.description}
                  </p>

                  {/* Key Achievements */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-white/5 mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block mb-2">
                      Key Achievements:
                    </span>
                    {exp.achievements.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 mt-2 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Skills Pills */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {exp.skills.map((skill, sIndex) => (
                      <span
                        key={sIndex}
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-medium border border-cyan-500/30 bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"
                      >
                        {skill}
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
