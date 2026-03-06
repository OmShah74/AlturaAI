"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, Github, Code2, MonitorPlay, Zap, ServerCog, Sparkles, Binary } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const timeline = [
  {
    product: "DS-Forge",
    version: "Production v1.1 - The Foundation",
    icon: BackendIcon,
    description: "Conceived from the frustration of writing redundant Pandas profiling scripts. The architecture was designed vertically scaling a 6-phase pipeline covering ingestion, imputation, robust scaling, model grid-search, qualitative LLM-powered evaluation reporting, and automatic generation of a localized REST API. Built on a strict Scikit-Learn backend.",
  },
  {
    product: "Agflow",
    version: "Beta Deployment - The Logic Engine",
    icon: NodeIcon,
    description: "Developed to bridge the gap between hard-coded LangChain scripts and rigid generic visual builders. A totally customized React Flow UI maps directly to Pydantic definitions on a FastAPI backend, resulting in a strictly typed execution DAG. Features Monaco editor hooks allowing native Python injection mid-workflow, utilizing exact Kahn’s Topological Sort algorithms to prevent cycle errors.",
  },
  {
    product: "Albot",
    version: "Production v2.0 - The Cognitive Interface",
    icon: BrainIcon,
    description: "Built to shatter token limits and semantic blindness in standard RAG architectures. Employs a complex multi-metric ranking equation fusing ArangoDB graph centrality (Personalized PageRank) with PyTorch dense embeddings. It implements autonomous memory scaling mimicking a biological decay curve for long-term retention.",
  },
];

const engineeringPrinciples = [
  {
    title: "1. Deterministic Over Probabilistic",
    desc: "AI is inherently probabilistic, but software infrastructure should never be. Every endpoint in the Altura ecosystem enforces strict Pydantic typed parsing. If an LLM hallucinates an integer where a string is expected, our boundaries catch it before the execution graph evaluates it.",
    icon: Binary
  },
  {
    title: "2. Stateless Horizonal Computation",
    desc: "The entire FastAPI Python array is strictly stateless. State is either pushed natively to the React Client (via Zustand) or explicitly persisted to PostgreSQL/Supabase. This allows instant horizontal scaling of node workers across Kubernetes clusters without race-conditions.",
    icon: ServerCog
  },
  {
    title: "3. Complete API Contract Serialization",
    desc: "Any action performed inside a GUI (like dragging a workflow node or tuning an AutML dial) maps flawlessly to a CLI-accessible JSON object. There is zero lock-in: you can manipulate exactly the same internal states via raw headless HTTP requests as you can via the graphical user interface.",
    icon: Sparkles
  }
];

const techExpertise = [
  "Next.js App Router (v14/v15)", "React Server Components", "TypeScript 5.x Strict Mode", "Tailwind CSS v4 Engine", 
  "Framer Motion Springs", "React Flow Graph Navigation", "FastAPI Asynchronous Architecture", "Python 3.11+", 
  "Pydantic V2 Validation schemas", "Docker Compose Containerization", "PostgreSQL Relational DB", 
  "Supabase pgvector (1536 dim)", "ArangoDB Native Graphs (AQL)", "Scikit-Learn Standard Implementations", "Pandas Dataframes & Vectorization", "NetworkX Directed Graphs", 
  "OpenAI Whisper / CLIP Embeddings", "Anthropic Claude 3.5 Sonnet / Groq Lightning Inference"
];

function BackendIcon() { return <MonitorPlay className="w-5 h-5 text-gray-400" strokeWidth={1.5} />; }
function NodeIcon() { return <Zap className="w-5 h-5 text-gray-400" strokeWidth={1.5} />; }
function BrainIcon() { return <Code2 className="w-5 h-5 text-gray-400" strokeWidth={1.5} />; }

export default function AboutPage() {
  return (
    <main className="relative min-h-screen noise-bg flex flex-col justify-between">
      <Navbar />

      {/* Hero */}
      <section className="w-full max-w-5xl mx-auto px-6 lg:px-8 pt-48 pb-24 text-center">
        <h1 className="text-5xl md:text-6xl font-semibold text-white tracking-tight mb-8">
          The Engineering Vision Behind <span className="text-gradient">Altura</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
          Altura AI is an open-source product ecosystem erected from a solitary engineering mandate: 
          to provide comprehensive, production-grade AI infrastructure that abstracts away the boilerplate 
          while surrendering absolute deterministic control back to the developer.
        </p>
      </section>

      {/* Creator & Story */}
      <section className="w-full max-w-5xl mx-auto px-6 lg:px-8 pb-32">
        <div className="flex flex-col gap-20 items-center text-center">
          
          {/* Profile Column */}
          <div className="w-full flex flex-col items-center">
            <div className="sleek-card p-12 flex flex-col items-center text-center w-full max-w-md">
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#1a1a1a] to-black mb-8 flex items-center justify-center border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                <span className="text-3xl font-semibold text-white tracking-tight">OS</span>
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2 tracking-tight">Om Shah</h3>
              <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold mb-10 pb-4 border-b border-white/10 w-full text-center">Founder & Architect</p>
              
              <div className="flex flex-col gap-4 w-full">
                <a
                  href="https://om-shah-portfolio.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-6 py-3.5 rounded-xl bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                >
                  View Matrix Portfolio <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com/OmShah74"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-6 py-3.5 rounded-xl bg-transparent border border-white/10 text-white text-sm font-medium hover:bg-white/[0.04] transition-colors flex items-center justify-center gap-2"
                >
                  <Github className="w-4 h-4" /> GitHub Profiles
                </a>
              </div>
            </div>
          </div>

          {/* Deep Narrative Column */}
          <div className="w-full space-y-16 flex flex-col items-center text-center max-w-4xl">
            <div className="max-w-4xl">
              <h2 className="text-4xl font-semibold text-white mb-10 tracking-tight border-b border-white/10 pb-4 inline-block">The Origin Sequence</h2>
              <div className="space-y-8 text-gray-400 font-light leading-relaxed text-lg text-balance">
                <p>
                  Building reliable AI applications has historically demanded stitching together immense amounts of fragile glue code. Integrating Vector DBs, handling concurrent LLM streaming protocols via WebSockets, maintaining strict schema validations against stochastic inference engines, and orchestrating analytical data processing all required thousands of lines of repeating boilerplate.
                </p>
                <p>
                  The solution was radical ecosystem unification. <strong className="text-white font-medium">DS-Forge</strong> was built first to automate the rigorous statistical matrix math required for Machine Learning pipelines. From there, <strong className="text-white font-medium">Agflow</strong> was developed to visually orchestrate and debug entire intelligent agent clusters executing complex reasoning loops. Finally, <strong className="text-white font-medium">Albot</strong> was designed to push the edge of conversational generation using a proprietary Tri-Layer Cognitive Graph mapping entity relationships semantically.
                </p>
              </div>
            </div>

            {/* Core Philosophies List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 w-full text-left">
              {engineeringPrinciples.map((principle, idx) => (
                <div key={idx} className="p-8 border border-white/5 bg-white/[0.02] rounded-2xl flex flex-col hover:bg-white/[0.04] transition">
                  <principle.icon className="w-8 h-8 text-white/60 mb-6" />
                  <h4 className="text-lg font-medium text-white tracking-tight mb-4">{principle.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">{principle.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-16 border-t border-white/10 w-full max-w-4xl flex flex-col items-center">
              <h3 className="text-base font-semibold text-white tracking-widest mb-10 uppercase">Technical Stack Architecture Map</h3>
              <div className="flex flex-wrap justify-center gap-3 text-xs md:text-sm text-gray-400 font-light max-w-3xl">
                {techExpertise.map((tech) => (
                  <span key={tech} className="px-5 py-2.5 border border-white/5 rounded-lg bg-white/[0.02] shadow-sm tracking-wide">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Product Journey Roadmap */}
      <section className="w-full border-t border-transparent relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/[0.02] to-white/[0.01]" />
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-40 relative z-10">
           <div className="text-center mb-24 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl font-semibold text-white mb-6 border-b border-white/10 pb-6 w-full tracking-tight">Ecosystem Deployment Roadmap</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Tracking the evolution of Altura's core infrastructure nodes from conceptualization into production readiness.
            </p>
          </div>
          
          <div className="space-y-12 flex flex-col items-center">
            {timeline.map((item, idx) => (
              <div key={item.product} className={`sleek-card p-12 flex flex-col lg:flex-row items-center text-center lg:text-left max-w-5xl w-full gap-10`}>
                <div className="flex flex-col items-center lg:items-start lg:w-1/3 border-b lg:border-b-0 lg:border-r border-white/10 pb-8 lg:pb-0 lg:pr-8">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                    <item.icon />
                  </div>
                  <h4 className="text-3xl font-medium text-white tracking-tight">{item.product}</h4>
                  <div className="text-xs text-gray-500 font-mono tracking-widest uppercase mt-4 bg-white/[0.04] px-3 py-1.5 rounded-lg border border-white/10">{item.version}</div>
                </div>
                <div className="lg:w-2/3">
                  <p className="text-base text-gray-400 font-light leading-relaxed text-balance lg:text-left">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
