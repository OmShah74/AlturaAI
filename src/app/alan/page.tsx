"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, Code, Terminal, Wrench, FileCode2, LockKeyhole, GitMerge, Network, Cpu, ShieldCheck, Database } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const subagents = [
  {
    icon: Code,
    title: "1. Sandboxed Code Execution",
    description: "Operates an isolated capability dedicated solely to executing arbitrary code. It supports Python, C++, Node.js, and TypeScript. All logic runs inside a strictly guarded execution sandbox with capped memory and CPU, ensuring malicious payloads cannot escape the boundary.",
  },
  {
    icon: Terminal,
    title: "2. Command Terminal Execution",
    description: "Acts as the explicit system interface for raw command execution. It supports real-time streaming of stdout/stderr, strict timeout enforcements, and automated exit code capturing. It handles package installation commands and system-level operations transparently.",
  },
  {
    icon: FileCode2,
    title: "3. Direct File Operations",
    description: "Provides granular read/write control over designated workspace environments. It implements strict path validation, preventing unauthorized directory traversal. The File Operation agent operates its own mutex locking to ensure safe concurrent read/writes.",
  },
  {
    icon: Wrench,
    title: "4. Unified Tool Executor",
    description: "Interfaces seamlessly with authenticated third-party ecosystems. It natively supports a massive array of 30+ interconnected modules encompassing email protocols, VCS repositories, scheduling interfaces, and active communication suites without exposing raw API keys.",
  },
  {
    icon: LockKeyhole,
    title: "5. Tiered Local Executor",
    description: "Designed for localized desktop assistant behavior, this agent runs operations securely using strict tier-based guardrails. It prevents unintended system operations by mandating human-in-the-loop confirmations for destructive path execution, ensuring absolute safety.",
  }
];

const orchestrationLogics = [
  { 
    name: "Deterministic State Machine", 
    desc: "Alan does not hallucinate next steps. Every task generates a specific ID, tracking global state, current milestones, and execution payloads perfectly. Alan itself executes no code—it acts entirely as the Apex decision-maker across the isolation plane.",
    icon: Cpu 
  },
  { 
    name: "Recursive Planning Loop", 
    desc: "Instead of monolithic inference generation, the system generates a structured multi-step plan. After every subagent completes its task, Alan evaluates the output array, recalculates dependencies, and adjusts the remainder of the plan hierarchically.",
    icon: GitMerge 
  },
  { 
    name: "Zero-Conflict Capability Graph", 
    desc: "Parallel racing conditions are eliminated by design. Alan explicitly maps capability boundaries. The Code Executor cannot use Tools, and the Tool Executor cannot run Commands. This maintains a flawless global execution lock across tasks.",
    icon: Network 
  }
];

const backendInfrastructure = [
  {
    title: "Containerized Execution Plane",
    desc: "The architecture strictly separates the Orchestrator, Subagents, and Infrastructure planes. Code is executed inside highly restricted seccomp profiles with no root access, mitigating security escalation vulnerabilities.",
    icon: ShieldCheck
  },
  {
    title: "API Rotation & Mutex Locking",
    desc: "Handles immense logical throughput through a distributed database layer. Tasks are coordinated via persistent relational tracking and cached mutex locks, while language models are routed through a dynamic gateway preventing rate limits.",
    icon: Database
  }
];

export default function AlanPage() {
  return (
    <main className="relative min-h-screen noise-bg flex flex-col justify-between">
      <Navbar />

      {/* Hero Section */}
      <section className="w-full max-w-5xl mx-auto px-6 lg:px-8 pt-48 pb-24 flex flex-col items-center text-center relative z-10 w-full mb-10">
        <div className="mb-12">
          <Link href="/products" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /> Return to product suite
          </Link>
        </div>
        
        <h1 className="text-6xl md:text-7xl font-semibold text-white tracking-tight mb-6">
          Alan
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-light mb-12 tracking-wide uppercase border-b border-white/10 pb-6 w-full max-w-2xl">
          Hierarchical Multi-Agent Orchestrator
        </p>
        
        <p className="text-lg text-gray-400 leading-relaxed font-light mb-16 max-w-3xl">
          Alan is a deterministic, state-driven execution engine designed to manage complex multi-step objectives. 
          Rather than relying on a single monolithic LLM, Alan acts as the apex orchestrator, dividing user intent into a 
          rigidly defined capability graph and assigning tasks to 5 strictly isolated subagents. The result is zero overlap, zero execution conflicts, and unparalleled reliability.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="https://github.com/OmShah74/Agentic-Orchestrator"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
          >
            <Github className="w-4 h-4" /> Analyze Source Repository
          </a>
          <Link
            href="/docs"
            className="px-8 py-3.5 rounded-full border border-white/10 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            Infrastructure Details <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 5 Core Subagents Specs */}
      <div className="w-full border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-40">
          <div className="text-center mb-20 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl font-semibold text-white mb-6 border-b border-white/10 pb-6 w-full">The 5-Node Execution Plane</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Alan completely delegates its logic. By siloing capabilities into rigid architectural boundaries, the orchestration loop guarantees safety and predictability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 justify-center">
            {subagents.map((feature, i) => (
              <div key={i} className="flex flex-col items-center text-center sleek-card p-12">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 self-center">
                  <feature.icon className="w-6 h-6 text-gray-300" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-6 tracking-tight border-b border-white/5 pb-4 w-full">{feature.title}</h3>
                <p className="text-base text-gray-400 font-light leading-relaxed text-balance">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Orchestration Logics */}
      <div className="w-full border-t border-transparent relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/[0.02] to-white/[0.01]" />
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-40 relative z-10">
          <div className="text-center mb-20 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl font-semibold text-white mb-6 border-b border-white/10 pb-6 w-full">Apex Control Plane</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Replacing probabilistic prompting with a deterministic state-driven loop. The execution tree is continuously pruned and re-evaluated at runtime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {orchestrationLogics.map((algo, i) => (
              <div key={i} className="flex flex-col items-center text-center bg-black/40 border border-white/10 rounded-2xl p-8 hover:bg-white/[0.02] transition">
                <algo.icon className="w-10 h-10 text-white/50 mb-6" strokeWidth={1.3} />
                <h3 className="text-xl font-medium text-white tracking-tight mb-4 border-b border-white/10 pb-4 w-full">{algo.name}</h3>
                <p className="text-sm text-gray-400 font-light leading-relaxed text-balance">
                  {algo.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

       {/* Security & Infrastructure Layer */}
       <div className="w-full border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-40">
          <div className="text-center mb-20 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl font-semibold text-white mb-6 border-b border-white/10 pb-6 w-full">Infrastructure Architecture</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Designed from the ground up for strict security isolation, avoiding single-container collision vectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {backendInfrastructure.map((infra, i) => (
              <div key={i} className="flex flex-col items-center text-center border-l border-white/10 pl-8">
                 <infra.icon className="w-8 h-8 text-white mb-6" strokeWidth={1} />
                <h3 className="text-xl font-medium text-white mb-4 tracking-tight">{infra.title}</h3>
                <p className="text-base text-gray-400 font-light leading-relaxed text-balance">
                  {infra.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
