import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import NeuralCanvas from "@/components/NeuralCanvas";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muhammad Abdullah Bilal | AI Engineer & Systems Architect",
  description:
    "Portfolio of Muhammad Abdullah Bilal — AI Engineer, Agentic AI & AI Automation specialist, Backend Architecture, and NASA Space Apps Galactic Problem Solver.",
  keywords: [
    "Muhammad Abdullah Bilal",
    "Agentic AI Engineer",
    "AI Automation",
    "Python",
    "FastAPI",
    "Next.js",
    "LangGraph",
    "MCP",
    "Software Engineer",
  ],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-full flex flex-col bg-[#0B0F19] text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-300">
        <ThemeProvider>
          {/* Interactive Neural Mesh Canvas (Fixed in Background) */}
          <NeuralCanvas />

          {/* Sticky Header */}
          <Header />

          {/* Main Content Area */}
          <div className="relative z-10 flex-1 flex flex-col pt-20">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
