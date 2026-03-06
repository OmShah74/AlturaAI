"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Github, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const products = [
  {
    id: "agflow",
    name: "Agflow",
    tagline: "Visual AI Agent Orchestration Framework",
    description: "An open-source, low-code platform designed to build, test, and deploy Agentic AI workflows visually. Connect large language models, custom tools, and RAG pipelines via React Flow drag-and-drop simplicity, while retaining full code-first flexibility through an integrated Monaco Python editor.",
    href: "/agflow",
    highlights: ["React Flow Canvas", "pgvector RAG Integration", "Multi-Model Native (Groq, OpenAI)"],
  },
  {
    id: "dsforge",
    name: "DS-Forge",
    tagline: "The Automated Data Science Operating System",
    description: "An end-to-end platform covering the entire machine learning lifecycle. Automate repetitive data science tasks with a 6-phase pipeline: intelligent data ingestion, 25+ atomic cleaning operations, complex feature engineering, automated model training, qualitative evaluation, and immediate production deployment as an auto-generated REST API.",
    href: "/dsforge",
    highlights: ["25+ Clean Operations", "28+ Feature Tools", "One-Click REST Deployment"],
  },
  {
    id: "albot",
    name: "Albot",
    tagline: "Advanced Multimodal RAG & Neural Memory System",
    description: "A production-ready conversational retrieval system surpassing traditional RAG. It fuses multimodal understanding (Text, Image OCR, Whisper Audio) with a hybrid retrieval engine (Vector Similarity, Personalized PageRank Graph Traversal, BM25). Equipped with autonomous deep research agents and a persistent Tri-Layer Cognitive Memory.",
    href: "/albot",
    highlights: ["Hybrid Graph+Vector Search", "Tri-Layer Cognitive Memory", "Recursive Context Aggregation"],
  },
];

const philosophy = [
  {
    title: "AI-Native Production Reliability",
    description: "Every module in the Altura Ecosystem is engineered for production environments—featuring Docker-first containerization, unified environmental variable tracking, multi-layered error handling, and robust typing with TypeScript and Pydantic. We believe AI applications should crash less and execute predictably.",
  },
  {
    title: "Interoperable Architecture System",
    description: "Agflow, DS-Forge, and Albot share a unified architectural DNA: highly optimized Next.js 14/15 frontends paired with high-concurrency FastAPI Python asynchronous backends. Storage boundaries are cleanly separated using PostgreSQL, Supabase, and ArangoDB for complex graph topologies.",
  },
  {
    title: "Code-First Extensibility Standard",
    description: "Visual builders must never become glass ceilings. Altura's systems are designed natively around headless APIs. Every workflow you design, model you configure, or intelligence pipe you scaffold translates down into editable, portable, and programmable Python code under the hood.",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen noise-bg flex flex-col justify-between">
      <Navbar />

      {/* Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-8 pt-48 pb-32 flex flex-col items-center text-center relative z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-10 pointer-events-none rounded-full bg-white/20 blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.02] text-xs font-medium text-gray-300 mb-10 tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Introducing the unified ecosystem
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white mb-10 leading-[1.1] pb-2">
            Build the next generation of <br className="hidden md:block" />
            <span className="text-gradient">AI-powered applications.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-16 leading-relaxed font-light">
            From deterministic visual agent orchestration and automated data science to intelligent
            multimodal reasoning capabilities — access an open-source product ecosystem designed for scale.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/products"
              className="px-8 py-3.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            >
              Explore the Suite <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://om-shah-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full border border-white/10 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              Meet Om Shah <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Products Presentation Section */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-40 relative z-10">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <h2 className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-4">Core Ecosystem</h2>
          <h3 className="text-4xl md:text-5xl font-semibold text-white tracking-tight leading-tight">
            Three distinct platforms.<br/>One unified vision.
          </h3>
          <p className="mt-6 text-gray-400 text-lg leading-relaxed font-light">
            Each infrastructure component has been designed to solve specific bottlenecks in the AI development loop, ranging from ideation flows to deployment environments.
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="sleek-card p-12 md:p-16 flex flex-col gap-12 items-center text-center"
            >
              <div className="w-full max-w-3xl flex flex-col items-center">
                <h4 className="text-3xl font-semibold text-white mb-3 tracking-tight">{product.name}</h4>
                <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-8">{product.tagline}</p>
                <p className="text-gray-400 leading-relaxed font-light mb-8">
                  {product.description}
                </p>
                
                <div className="flex flex-col items-center space-y-3 mb-10">
                  {product.highlights.map(hl => (
                    <div key={hl} className="flex items-center justify-center gap-3 text-sm text-gray-300 font-light">
                      <div className="w-1 h-1 rounded-full bg-white/40" />
                      {hl}
                    </div>
                  ))}
                </div>

                <Link
                  href={product.href}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  View full documentation <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="w-full max-w-4xl h-64 md:h-96 rounded-2xl bg-gradient-to-br from-white/[0.02] to-white/[0.05] border border-white/[0.05] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 grid-overlay opacity-30" />
                <div className="text-gray-600 font-mono text-sm">[ {product.name.toUpperCase()}_CONSOLE_UI ]</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Engineering Philosophy Section */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-40 relative z-10">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <h2 className="text-4xl font-semibold text-white tracking-tight leading-tight mb-6">
            Engineering First Principles
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed font-light">
            We reject "vibe-coded slop." Every layer of the Altura ecosystem rests upon reliable software practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {philosophy.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center border-t border-white/10 pt-8"
            >
              <h3 className="text-xl font-medium text-white mb-4">{item.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed font-light">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="w-full border-t border-white/5 bg-white/[0.02] py-32 relative z-10">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-semibold text-white tracking-tight mb-8">
            Begin integrating Altura into your workflow.
          </h2>
          <p className="text-lg text-gray-400 mb-12 leading-relaxed font-light max-w-2xl mx-auto">
            The documentation includes comprehensive setup guides, hardware recommendations, container compositions, and architecture mappings for all products.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/docs"
              className="px-8 py-3.5 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors w-full sm:w-auto"
            >
              Read the Documentation
            </Link>
            <a
              href="https://github.com/OmShah74"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <Github className="w-4 h-4" /> Visit GitHub Repositories
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
