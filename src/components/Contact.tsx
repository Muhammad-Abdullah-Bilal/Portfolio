"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  Copy,
  Check,
  ExternalLink,
  MapPin,
  MessageCircle,
  ArrowUp,
  Loader2,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, LeetCodeIcon, GmailIcon } from "@/components/Icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copiedWhatsapp, setCopiedWhatsapp] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const emailAddress = "muhammadabdullahb52@gmail.com";
  const whatsappNumber = "+923407437039";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyWhatsapp = () => {
    navigator.clipboard.writeText(whatsappNumber);
    setCopiedWhatsapp(true);
    setTimeout(() => setCopiedWhatsapp(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "bd9fa04a-1b75-446c-bba0-aab40a93cae0",
          name: formData.name,
          email: formData.email,
          subject: formData.subject || `New Portfolio Message from ${formData.name}`,
          message: formData.message,
          from_name: `${formData.name} (via Portfolio)`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setFormSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => {
          setFormSubmitted(false);
        }, 6000);
      } else {
        setErrorMessage(result.message || "Failed to dispatch message. Please try again or email directly.");
      }
    } catch {
      setErrorMessage("Network error occurred. Please try again or email me directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="contact" className="relative pt-24 pb-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-3"
          >
            <span className="bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent">
              Let&apos;s Build Something Intelligent
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed"
          >
            Whether you have an autonomous agent workflow, high-throughput backend architecture, full-stack application, or research collaboration in mind - my inbox is always open.
          </motion.p>
        </div>

        {/* Contact Layout: Split Grid (Direct Connection Card + Message Form) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto mb-20">
          
          {/* Left Column: Direct Connection & Profile Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 shadow-xl"
          >
            <div>
              <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-2 font-bold">
                Direct Channels
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
                Reach Out Directly
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal mb-6">
                Available for full-time engineering roles, high-impact contract projects, and agentic AI consultations worldwide.
              </p>

              {/* Direct Channel Cards */}
              <div className="space-y-3 mb-6">
                {/* Email with 1-Click Copy */}
                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 flex items-center justify-between group">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 text-emerald-600 dark:text-emerald-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block">
                        Email Address
                      </span>
                      <span className="text-xs font-bold text-slate-900 dark:text-white truncate block">
                        {emailAddress}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-white dark:bg-white/5 hover:bg-emerald-500 hover:text-white text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 transition-colors flex-shrink-0"
                    title="Copy Email"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* WhatsApp with 1-Click Copy & Direct Chat */}
                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 flex items-center justify-between group">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-8 h-8 rounded-lg bg-[#25D366]/10 border border-[#25D366]/30 flex items-center justify-center flex-shrink-0 text-[#16a34a] dark:text-[#25D366]">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block">
                        WhatsApp
                      </span>
                      <a
                        href="https://wa.me/923407437039"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-slate-900 dark:text-white hover:text-[#16a34a] dark:hover:text-[#25D366] transition-colors truncate block"
                      >
                        {whatsappNumber}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      onClick={handleCopyWhatsapp}
                      className="p-2 rounded-lg bg-white dark:bg-white/5 hover:bg-emerald-500 hover:text-white text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 transition-colors cursor-pointer"
                      title="Copy WhatsApp Number"
                      aria-label="Copy WhatsApp Number"
                    >
                      {copiedWhatsapp ? (
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <a
                      href="https://wa.me/923407437039"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white dark:bg-white/5 hover:bg-[#25D366] hover:text-white text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 transition-colors"
                      title="Chat on WhatsApp"
                      aria-label="Chat on WhatsApp"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0 text-cyan-600 dark:text-cyan-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono block">
                      Location
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white block">
                      Lahore, Punjab, Pakistan
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links Bar */}
            <div className="pt-5 border-t border-slate-200 dark:border-white/10">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-3 font-semibold">
                Professional Profiles
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/muhammad-abdullah-bilal-a0403b310/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[#0A66C2] bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 border border-[#0A66C2]/30 hover:border-[#0A66C2] transition-all duration-300 hover:scale-110 active:scale-95 shadow-[0_0_12px_rgba(10,102,194,0.15)] hover:shadow-[0_0_20px_rgba(10,102,194,0.35)]"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-5.5 h-5.5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://github.com/Muhammad-Abdullah-Bilal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-slate-900 dark:text-white bg-slate-900/10 dark:bg-white/10 hover:bg-slate-900/20 dark:hover:bg-white/20 border border-slate-300 dark:border-white/20 hover:border-slate-500 dark:hover:border-white transition-all duration-300 hover:scale-110 active:scale-95 shadow-[0_0_12px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-5.5 h-5.5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://leetcode.com/u/Muhammad-Abdullah-Bilal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[#FFA116] bg-[#FFA116]/10 hover:bg-[#FFA116]/20 border border-[#FFA116]/30 hover:border-[#FFA116] transition-all duration-300 hover:scale-110 active:scale-95 shadow-[0_0_12px_rgba(255,161,22,0.15)] hover:shadow-[0_0_20px_rgba(255,161,22,0.35)]"
                  aria-label="LeetCode"
                >
                  <LeetCodeIcon className="w-5.5 h-5.5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href={`mailto:${emailAddress}`}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[#EA4335] bg-[#EA4335]/10 hover:bg-[#EA4335]/20 border border-[#EA4335]/30 hover:border-[#EA4335] transition-all duration-300 hover:scale-110 active:scale-95 shadow-[0_0_12px_rgba(234,67,53,0.15)] hover:shadow-[0_0_20px_rgba(234,67,53,0.35)]"
                  aria-label="Email"
                >
                  <GmailIcon className="w-5.5 h-5.5 sm:w-6 sm:h-6" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Message Dispatcher */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 shadow-xl"
          >
            <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider block mb-2 font-bold">
              Dispatch Message
            </span>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
              Send a Transmission
            </h3>

            {formSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-500/30 text-center flex flex-col items-center justify-center min-h-[320px]"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-3">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  Message Dispatched!
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm">
                  Thank you for reaching out. I will respond to your transmission promptly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono text-slate-600 dark:text-slate-400 block mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Rivera"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-mono text-slate-600 dark:text-slate-400 block mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-600 dark:text-slate-400 block mb-1.5">
                    Subject / Topic
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. AI Engineering Role / Project Inquiry"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-slate-600 dark:text-slate-400 block mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell me about your project, timeline, or engineering opportunity..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                  />
                </div>

                {errorMessage && (
                  <div className="p-3 rounded-lg bg-red-50 dark:bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-medium">
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-emerald-500/25 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Transmission</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

        </div>

        {/* Minimalist Footer Bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-white/10 relative flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          
          <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              © 2026 Muhammad Abdullah Bilal. All rights reserved.
            </span>
          </div>

          <div className="sm:absolute sm:right-0 flex items-center gap-3">
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg glass-panel border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
