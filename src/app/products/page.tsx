"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Workflow, Database, Bot, CheckCircle2, Cpu } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const products = [
  {
    id: "agflow",
    name: "Agflow",
    tagline: "Visual AI Agent Orchestration",
    description: "An incredibly powerful node-based canvas for scaffolding agentic AI logic. Agflow bridges the gap between drag-and-drop builder simplicity and raw Python execution. You can connect Llama 3, GPT-4, and Claude models to custom vectorized knowledge bases stored in pgvector. At any node step, inject raw Python code via the integrated Monaco editor to perform custom data transformations or API calls without needing to leave the ecosystem.",
    href: "/agflow",
    icon: Workflow,
    colorClass: "text-white",
    features: [
      "React Flow Powered Canvas with Unlimited Undo/Redo State Tracking",
      "Native integration with Groq, OpenAI, and Anthropic standard models",
      "Seamless RAG ingestion layer saving chunks to Supabase pgvector",
      "In-browser Monaco Python scripting executed securely on the FastAPI backend",
      "REST API generation to trigger your saved visual flows externally",
      "Automated prompt-chaining and conditional logic routing between nodes",
    ],
    tech: ["Next.js App Router", "Server Actions", "FastAPI Core Engine", "Agno Framework", "Supabase", "React Flow", "Tailwind CSS"]
  },
  {
    id: "dsforge",
    name: "DS-Forge",
    tagline: "The Data Science Operating System",
    description: "Machine learning workflows are notoriously brittle. DS-Forge provides an end-to-end robust pipeline environment. Instead of writing pandas code for the 100th time, securely upload Datasets (.csv, .json, .xlsx) and leverage 25+ automated cleaning operations (imputation, outlier removal) and 28+ complex feature engineering algorithms (PCA, t-SNE, Polynomial expansion). Finally, train from a curated model zoo and deploy instantly.",
    href: "/dsforge",
    icon: Database,
    colorClass: "text-white",
    features: [
      "Secure dragging and dropping of massive tabular datasets",
      "25+ comprehensive atomic cleaning operations with dataset preview diffs",
      "28+ feature engineering tools encompassing scaling, encoding, and reduction",
      "Curated ML Model Zoo with Random Forests, SVMs, Gradient Boosting, etc.",
      "Llama-powered automated qualitative analysis on test-set feature performance",
      "One-click deployment that wraps all pipelines into a /predict REST endpoint",
    ],
    tech: ["Next.js UI", "FastAPI Orchestration", "Scikit-Learn Standard", "Pandas Backend", "Docker Isolation Environments"]
  },
  {
    id: "albot",
    name: "Albot",
    tagline: "Advanced Multimodal RAG System",
    description: "Standard Retrieval-Augmented Generation relies on naive cosine similarity, leading to severe hallucination on complex repositories. Albot implements Hybrid Search—fusing Vector Similarity, Relational Graph Traversal via Personalized PageRank on ArangoDB, and Lexical BM-25 scoring. It incorporates a Tri-Layer Cognitive Memory (Working, Session, Semantic) and deep multimodal ingestion (Whisper for audio, OCR for images).",
    href: "/albot",
    icon: Bot,
    colorClass: "text-white",
    features: [
      "Multimodal pipeline ingesting Text, Images (VLM+OCR), Audio, and Video frames",
      "Highly exact Hybrid Retrieval engine utilizing Graph Databases (ArangoDB)",
      "Tri-Layer Cognitive Memory with active decay parameters modeling human retention",
      "Dynamic multi-LLM routing logic to circumvent API rate limits in production",
      "Recursive Context Aggregation bypassing typical max-token context windows",
      "Autonomous Deep Research agent loop utilizing DuckDuckGo indexing and scraping",
    ],
    tech: ["Next.js React Server Components", "FastAPI Async", "ArangoDB Graphs", "PyTorch Tensors", "NetworkX Algorithms", "Whisper Audio"]
  },
  {
    id: "alan",
    name: "Alan",
    tagline: "Hierarchical Multi-Agent Orchestrator",
    description: "A deterministic state-driven orchestration engine capable of recursive planning and execution. Alan acts as the apex decision-maker, delegating tasks across 5 strictly isolated subagents (Code Execution, Command Execution, File Operation, Tool Executor, and Local Executor). It guarantees zero capability overlap, preventing race conditions while solving complex multi-step objectives.",
    href: "/alan",
    icon: Cpu,
    colorClass: "text-white",
    features: [
      "Deterministic State-Driven execution loop with global task locking",
      "5 strictly sandboxed Subagents operating without capability overlap",
      "Robust Tool Executor registry supporting 30+ external integrations natively",
      "Local Guardrail Executor requiring dynamic tier-based human confirmation",
      "Advanced Multi-LLM API rotation preventing rate-limit latency",
      "Automated hierarchical rollback and replanning upon step failure",
    ],
    tech: ["Deterministic State Machine", "Containerized Sandboxes", "Distributed Mutex Locking", "Tiered Access Guardrails", "API Rotation Matrix"]
  },
];

export default function ProductsPage() {
  return (
    <main className="relative min-h-screen noise-bg flex flex-col justify-between">
      <Navbar />

      {/* Hero */}
      <section className="w-full max-w-5xl mx-auto px-6 lg:px-8 pt-48 pb-32 text-center relative z-10 flex flex-col items-center">
        <h1 className="text-5xl md:text-6xl font-semibold text-white tracking-tight mb-8">
          The <span className="text-gradient">Altura Ecosystem</span> Suite
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl leading-relaxed font-light">
          Dive deep into our four purpose-built platforms covering the full spectrum of modern AI capabilities. 
          Each designed with uncompromising coding standards, avoiding generic solutions in favor of deterministic robust behavior.
        </p>
      </section>

      {/* Product List */}
      <section className="w-full max-w-6xl mx-auto px-6 lg:px-8 pb-40 space-y-16 relative z-10">
        {products.map((product, idx) => (
          <motion.div 
            key={product.id} 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 * idx }}
            className="sleek-card p-12 md:p-16 relative overflow-hidden flex flex-col items-center text-center"
          >
            
            <div className="flex flex-col gap-16 relative z-10 w-full items-center">
              
              {/* Top Column: Descriptions */}
              <div className="w-full max-w-3xl flex flex-col items-center">
                <div className={`mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 ${product.colorClass}`}>
                  <product.icon strokeWidth={1.5} className="w-6 h-6" />
                </div>
                
                <h2 className="text-4xl font-semibold text-white tracking-tight mb-3">{product.name}</h2>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">{product.tagline}</h3>
                
                <p className="text-gray-400 font-light leading-relaxed mb-10">
                  {product.description}
                </p>

                <Link
                  href={product.href}
                  className="mt-6 px-8 py-3.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  View Product Capabilities <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Bottom Column: Capabilities and Tech Stack */}
              <div className="w-full max-w-4xl flex flex-col gap-12 mt-8 pt-8 border-t border-white/5 items-center">
                
                {/* Core Capabilities */}
                <div className="flex flex-col w-full text-center items-center">
                  <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-8 pb-4">Extensive Core Capabilities</h4>
                  <ul className="flex flex-col gap-y-5 max-w-3xl items-center text-center">
                    {product.features.map(f => (
                      <li key={f} className="flex flex-col items-center gap-3 text-sm text-gray-400 font-light max-w-xl">
                        <CheckCircle2 className="w-5 h-5 text-gray-500 shrink-0" />
                        <span className="leading-relaxed text-balance">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Tech Stack */}
                <div className="flex flex-col w-full text-center items-center mt-6 border-t border-white/5 pt-10">
                  <h4 className="text-xs font-semibold text-white uppercase tracking-widest mb-8 pb-4">Architectural Tech Stack</h4>
                  <div className="flex flex-wrap justify-center gap-3 max-w-2xl">
                    {product.tech.map(t => (
                      <span key={t} className="px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs font-medium tracking-wide text-gray-300 shadow-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        ))}
      </section>

      <Footer />
    </main>
  );
}
