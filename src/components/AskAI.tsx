"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  X,
  Send,
  ExternalLink,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import {
  generateAbdullahGptResponse,
  type GptResponse,
} from "@/lib/abdullahGpt";

interface Message {
  sender: "bot" | "user";
  text?: string;
  structured?: GptResponse;
}

const INITIAL_MESSAGE: Message = {
  sender: "bot",
  structured: {
    title: "Hello! I'm Abdullah GPT",
    intro:
      "Ask me anything about Muhammad Abdullah Bilal's Agentic AI projects, NASA Space Apps awards, tech stack, experience, or how to hire him.",
    followUps: [
      "What are your top Agentic AI projects?",
      "Tell me about NASA Space Apps 2025 & 2026",
      "What is Abdullah's tech stack?",
      "How can I hire Abdullah?",
    ],
  },
};

export default function AskAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend ?? input).trim();
    if (!text || isTyping) return;

    setMessages((prev) => [...prev, { sender: "user", text }]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAbdullahGptResponse(text);
      setMessages((prev) => [...prev, { sender: "bot", structured: response }]);
      setIsTyping(false);
    }, 350);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setIsTyping(false);
  };

  // Show contextual follow-ups from the latest bot message
  const lastBotMessage = [...messages].reverse().find((m) => m.sender === "bot");
  const activeFollowUps = lastBotMessage?.structured?.followUps ?? [];

  return (
    <>
      {/* Floating Action Trigger Button (Bottom-Right) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60]">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center gap-2.5 px-3.5 py-3 sm:px-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-xs sm:text-sm shadow-2xl shadow-emerald-500/30 border border-emerald-400/30 cursor-pointer focus:outline-none"
          aria-label="Open Abdullah GPT"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
          </span>

          <Bot className="w-4 h-4" />
          <span className="hidden sm:inline">Abdullah GPT</span>
        </motion.button>
      </div>

      {/* Floating Glassmorphic Chat Drawer / Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-20 right-4 sm:right-6 z-[60] w-[calc(100vw-2rem)] sm:w-[420px] h-[500px] sm:h-[540px] max-h-[calc(100dvh-10.5rem)] flex flex-col rounded-2xl glass-panel border border-emerald-500/40 shadow-2xl shadow-emerald-950/20 dark:shadow-emerald-950/60 overflow-hidden bg-white/95 dark:bg-[#0B0F19]/95 backdrop-blur-xl"
          >
            {/* Chat Header */}
            <div className="px-4 py-3 bg-slate-100 dark:bg-[#0F172A] border-b border-slate-200 dark:border-white/10 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
                    <span>Abdullah GPT</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                  </h4>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 block">
                    Portfolio Intelligence
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleReset}
                  title="Reset chat"
                  className="p-1.5 rounded-lg bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-200 dark:hover:bg-white/15 transition-colors cursor-pointer"
                  aria-label="Reset Conversation"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:text-white hover:bg-red-500 transition-colors cursor-pointer"
                  aria-label="Close Abdullah GPT"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2.5 ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.sender === "bot" && (
                    <div className="w-6 h-6 rounded-full bg-emerald-50 dark:bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  {msg.sender === "user" ? (
                    <div className="px-3.5 py-2.5 rounded-2xl rounded-tr-none max-w-[82%] leading-relaxed bg-emerald-500 text-white font-medium shadow-sm">
                      {msg.text}
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-2xl rounded-tl-none max-w-[88%] bg-slate-100 dark:bg-slate-900/95 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 shadow-sm space-y-2.5">
                      {msg.structured ? (
                        <>
                          {/* Title */}
                          <div className="font-bold text-[13px] text-emerald-700 dark:text-emerald-400 leading-snug">
                            {msg.structured.title}
                          </div>

                          {/* Intro */}
                          {msg.structured.intro && (
                            <p className="text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                              {msg.structured.intro}
                            </p>
                          )}

                          {/* Structured Bullet Items */}
                          {msg.structured.bullets && msg.structured.bullets.length > 0 && (
                            <ul className="space-y-2 pt-0.5">
                              {msg.structured.bullets.map((item, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="p-2 rounded-xl bg-white/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10"
                                >
                                  <div className="flex items-center justify-between gap-2 mb-0.5">
                                    <span className="font-semibold text-[11.5px] text-slate-900 dark:text-white">
                                      {item.label}
                                    </span>
                                    {item.tag && (
                                      <span className="px-1.5 py-0.5 rounded-md text-[9.5px] font-mono font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 flex-shrink-0">
                                        {item.tag}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                                    {item.detail}
                                  </p>
                                </li>
                              ))}
                            </ul>
                          )}

                          {/* Optional Footer Note */}
                          {msg.structured.footer && (
                            <p className="text-[10.5px] italic text-slate-500 dark:text-slate-400 pt-0.5">
                              {msg.structured.footer}
                            </p>
                          )}

                          {/* Action Links */}
                          {msg.structured.links && msg.structured.links.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {msg.structured.links.map((link, lIdx) => (
                                <a
                                  key={lIdx}
                                  href={link.href}
                                  target={link.external ? "_blank" : undefined}
                                  rel={link.external ? "noopener noreferrer" : undefined}
                                  onClick={() => {
                                    if (!link.external) setIsOpen(false);
                                  }}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10.5px] font-semibold bg-emerald-500/10 hover:bg-emerald-500 text-emerald-700 dark:text-emerald-300 hover:text-white border border-emerald-500/30 transition-colors"
                                >
                                  <span>{link.label}</span>
                                  {link.external ? (
                                    <ExternalLink className="w-2.5 h-2.5" />
                                  ) : (
                                    <ArrowRight className="w-2.5 h-2.5" />
                                  )}
                                </a>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <p className="leading-relaxed">{msg.text}</p>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-[11px] font-mono pl-8">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-bounce" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  />
                  <span className="ml-1">Synthesizing...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Contextual Quick Prompt Chips */}
            {activeFollowUps.length > 0 && !isTyping && (
              <div className="px-3.5 py-2 flex flex-wrap gap-1.5 border-t border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-900/40">
                {activeFollowUps.map((prompt, pIndex) => (
                  <button
                    key={pIndex}
                    onClick={() => handleSend(prompt)}
                    className="text-[10px] px-2.5 py-1 rounded-full bg-white dark:bg-white/5 hover:bg-emerald-50 dark:hover:bg-emerald-500/20 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300 border border-slate-200 dark:border-white/10 transition-colors text-left truncate max-w-full cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Chat Input Field */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-slate-100 dark:bg-[#0F172A] border-t border-slate-200 dark:border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about projects, skills, NASA..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs focus:outline-none focus:border-emerald-500 transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="p-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 disabled:hover:bg-emerald-500 text-white transition-colors cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
