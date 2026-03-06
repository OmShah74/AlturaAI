"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, Code, LayoutDashboard, Server, Database, BrainCircuit, Activity, Workflow, ShieldAlert, Cpu, Network, Lock, Braces, TerminalSquare, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const coreCapabilities = [
  {
    icon: LayoutDashboard,
    title: "Visual Agent Orchestration via React Flow",
    description: "At the heart of Agflow lies a highly customized React Flow canvas. Instead of writing complex boilerplate loops, users can drag and drop LLM nodes, System Prompt nodes, Tool Execution nodes, and Output sinks. The canvas state is managed immutably, permitting infinite undo/redo, real-time positional updates, and immediate visual debugging. Nodes automatically map their input handles based on underlying Python typing structures.",
  },
  {
    icon: BrainCircuit,
    title: "Native Multi-Model API Abstraction",
    description: "Agflow is strictly model-agnostic. Out of the box, it connects seamlessly with the Groq API (enabling lightning-fast Llama 3 70B and Mixtral 8x7b inference) as well as OpenAI's GPT-4o. The platform handles the intricate task of normalizing prompt structures, tool-calling schemas, and JSON outputs across these massively different model APIs. Developers simply switch a dropdown to benchmark the same logical flow across different intelligence providers.",
  },
  {
    icon: Code,
    title: "Deep Code-First Extensibility (Monaco Engine)",
    description: "Visual builders are known to restrict developers when bespoke logic is required. Agflow defeats this paradigm by embedding the Monaco Code Editor natively into nodes. Need a complex regex parser or an API request to a proprietary system? Simply write raw Python code in the browser. The FastAPI backend securely parses this code via AST (Abstract Syntax Tree), inspects function arguments, dynamically generates input node handles, and executes the logic during pipeline runtime.",
  },
  {
    icon: Database,
    title: "Automated Vector Knowledge Base via pgvector",
    description: "Implementing Retrieval-Augmented Generation (RAG) is notoriously complex. Agflow abstracts this away with a dedicated Knowledge Base architecture. Users upload PDF documents directly via the UI; the pipeline automatically chunks the text using semantic boundary detection, embeds it via high-dimensional embedding models, and securely stores the vector representations inside Supabase pgvector.",
  },
  {
    icon: Server,
    title: "Headless External API Generation",
    description: "A workflow is useless if it cannot perform production tasks. Once a visual pipeline is tested and deployed on Agflow, the system auto-generates a secure RESTful POST endpoint. Code snippets in Python and Node.js are provided in the dashboard, allowing developers to trigger the visual flow from completely external platforms, passing dynamic arguments and awaiting the final structured JSON response.",
  },
  {
    icon: Activity,
    title: "Robust Execution & Step Debugging",
    description: "Under the hood, Agflow utilizes a bespoke graph compilation engine. Visual nodes are translated into a strictly ordered Directed Acyclic Graph (DAG) on the FastAPI backend. It evaluates topological sorting to resolve node dependencies. If an execution step fails (e.g., an LLM hallucination or network timeout), the node is flagged red, and a traceback stack is exposed into the console.",
  },
  {
    icon: Workflow,
    title: "Topological Sort & Execution Sequencing",
    description: "Every visual connection made on the frontend canvas is mapped to a strict directional edge. The Python engine applies Kahn's algorithm for topological sorting, ensuring that every node executes precisely when all of its prerequisites have resolved. This guarantees deterministic behavior even in highly complex, deeply nested agentic chains.",
  },
  {
    icon: ShieldAlert,
    title: "Resilient Error Catching & Fallbacks",
    description: "Agentic systems are inherently probabilistic. Agflow mitigates LLM hallucinations and API rate limits via built-in retry mechanisms and Pydantic validation boundaries. If an LLM returns a malformed JSON array, Agflow catches the validation error and automatically triggers a correction prompt before bubbling the error up to the user.",
  }
];

const technicalArchitecture = [
  { 
    name: "Interactive Frontend Studio", 
    tech: "Next.js 14, React Server Components, Zustand", 
    desc: "The entire interface relies on Next.js App Router for rapid data fetching, while complex canvas states (nodes, edges, node-data synchronization) are managed globally via Zustand. Tailwind CSS is mapped to a strict design system." 
  },
  { 
    name: "Graph Execution Engine", 
    tech: "FastAPI, Python 3.11, Pydantic", 
    desc: "A highly asynchronous Python backend utilizing FastAPI. Requests are validated via strict Pydantic models. The engine intercepts the JSON representation of the React Flow canvas, parses node hierarchies, and recursively evaluates nodes, utilizing async functions for concurrent LLM API calls." 
  },
  { 
    name: "Storage & Relational Database", 
    tech: "PostgreSQL, Supabase Auth", 
    desc: "All persistent state—including user profiles, saved flow logic, and API key management—is handled by Supabase. Strict RLS (Row Level Security) prevents cross-tenant data access, ensuring production-level security for organizational use." 
  },
  {
    name: "Dynamic Code Sandbox",
    tech: "Restricted AST Compilation",
    desc: "When users write custom Python inside the Monaco nodes, the backend compiles this string via Python's Abstract Syntax Tree (AST). It inspects for dangerous system calls (like `os.system` or `subprocess`) and executes the sanitized logic within a restricted context dictionary."
  },
  {
    name: "Vector Search Infrastructure",
    tech: "pgvector, OpenAI Ada-002",
    desc: "The Retrieval Augmented Generation pipeline is powered by PostgreSQL's pgvector extension. Documents are ingested, vectorized via OpenAI's `text-embedding-ada-002` (or open-source alternatives), and stored as 1536-dimensional float arrays indexed using HNSW (Hierarchical Navigable Small World) graphs for sub-millisecond cosine similarity search."
  }
];

const nodeJSONPayload = `{
  "id": "node_7f8a9b2",
  "type": "llm_execution",
  "position": { "x": 450, "y": 200 },
  "data": {
    "model_provider": "groq",
    "model_id": "llama3-70b-8192",
    "temperature": 0.2,
    "system_prompt": "You are a senior data analyst.",
    "input_variables": ["user_query", "database_schema"],
    "expected_output_schema": {
      "type": "object",
      "properties": {
        "sql_query": { "type": "string" },
        "explanation": { "type": "string" }
      },
      "required": ["sql_query"]
    }
  }
}`;

const advancedConcepts = [
  {
    icon: Network,
    title: "Graph State Machine Mapping",
    description: "Unlike sequential scripts, Agflow represents your program as a State Machine. Each node's output explicitly defines the state transition to the next node. This allows for conditional routing: an LLM node can output a 'classification' string, and router nodes can diverge the execution path entirely based on that exact classification value."
  },
  {
    icon: Lock,
    title: "Secure Tenant Isolation",
    description: "In a production deployment, multiple teams might use Agflow simultaneously. To prevent cross-contamination of proprietary Prompts or Vector Data, every Database mutation requires an authenticated JWT explicitly matched against Supabase Row Level Security (RLS) policies. Your data is invisible to anyone outside your organizational UUID."
  },
  {
    icon: Cpu,
    title: "Concurrency Model",
    description: "FastAPI's asynchronous event loop is utilized heavily. If a visual graph splits into three parallel LLM execution nodes, the backend does not wait sequentially. It fires all three API requests concurrently using `asyncio.gather()`, drastically reducing total pipeline latency for massive fan-out operations."
  }
];

export default function AgflowPage() {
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
          Agflow
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-light mb-12 tracking-wide uppercase border-b border-white/10 pb-6 w-full max-w-2xl">
          Visual AI Agent Orchestration
        </p>
        
        <p className="text-lg text-gray-400 leading-relaxed font-light mb-16 max-w-3xl">
          Agflow exists at the exact intersection of developer intuition and engineering power. 
          By transcribing visual logic into robust, executable Directed Acyclic Graphs executing on a Python engine, 
          it enables the creation of highly complex agentic systems without the maintenance burden of traditional codebase architectures.
          Every visual node maps directly to a strict Pydantic model for zero runtime ambiguity.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="https://github.com/OmShah74/Agflow-AgenticAI"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
          >
            <Github className="w-4 h-4" /> Analyze Source Repository
          </a>
          <Link
            href="/docs#agflow-setup"
            className="px-8 py-3.5 rounded-full border border-white/10 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            Read System Documentation <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Extensive Capabilities Section */}
      <div className="w-full border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-40">
          <div className="text-center mb-24 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl font-semibold text-white mb-6 tracking-tight">System Capabilities</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Every feature within Agflow has been engineered to solve concrete bottlenecks encountered when building agentic LLM systems in standard environments.
              We abstracted the API boilerplate so you can focus exclusively on cognitive logic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {coreCapabilities.map((feature, i) => (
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

      {/* Payload Architecture Section */}
      <div className="w-full border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/[0.02]" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-40 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <div className="lg:w-1/2 flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.02] text-xs font-medium text-gray-300 mb-8 tracking-widest uppercase">
                <Braces className="w-4 h-4" /> Graph Serialization
              </div>
              <h2 className="text-4xl font-semibold text-white tracking-tight mb-8">
                Strict Typing via Payload Compilation
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed font-light mb-8 text-balance">
                When you click "Deploy" on the Agflow frontend, the entire visual layout is serialized into an exhaustive Node and Edge JSON payload. 
              </p>
              <p className="text-lg text-gray-400 leading-relaxed font-light text-balance">
                This payload contains everything the execution engine needs: model weights, system paths, edge routing, and tool schemas. The FastAPI backend receives this via a POST request, intercepts it, and instantaneously validates it against predefined strict Pydantic schemas. If a graphical node is missing a required connection, the backend rejects compilation with a descriptive error before a single LLM token is ever wasted.
              </p>
            </div>

            <div className="lg:w-1/2 w-full flex justify-center">
              <div className="sleek-card p-8 w-full max-w-xl text-left border border-white/10 bg-black/50">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <TerminalSquare className="w-4 h-4 text-gray-400" />
                    <span className="text-xs text-gray-400 font-mono tracking-widest uppercase">Node_Evaluation.json</span>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  </div>
                </div>
                <pre className="text-sm font-mono text-gray-300 leading-relaxed overflow-x-auto">
                  {nodeJSONPayload}
                </pre>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Advanced Engineering Concepts */}
      <div className="w-full border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-40">
          <div className="text-center mb-24 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl font-semibold text-white mb-6 tracking-tight">Advanced Engineering Concepts</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Agflow is not merely a wrapper around prompts; it is a full-fledged orchestration engine designed for high-availability enterprise environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {advancedConcepts.map((concept, i) => (
              <div key={i} className="flex flex-col items-center text-center p-8 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.04] transition-all">
                <concept.icon className="w-8 h-8 text-white/80 mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-medium text-white mb-4 tracking-tight">{concept.title}</h3>
                <p className="text-sm text-gray-400 font-light leading-relaxed text-balance">
                  {concept.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Architectural Deep Dive */}
      <div className="w-full border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-40">
          <div className="text-center mb-20 max-w-3xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-white/5 border border-white/10 mb-8">
              <Layers className="w-6 h-6 text-white text-center" />
            </div>
            <h2 className="text-4xl font-semibold text-white mb-6 border-b border-white/10 pb-6 w-full">Underlying Architecture Layering</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Decoupling the visual representation from the compute engine guarantees absolute stability during long-running generative tasks.
            </p>
          </div>

          <div className="space-y-8 flex flex-col items-center">
            {technicalArchitecture.map((layer, i) => (
              <div key={i} className="sleek-card p-10 flex flex-col items-center text-center w-full max-w-4xl relative overflow-hidden group">
                <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="flex flex-col items-center gap-4 mb-6 border-b border-white/10 pb-6 w-full">
                  <h3 className="text-2xl font-medium text-white tracking-tight">{layer.name}</h3>
                  <code className="text-xs text-gray-300 font-mono bg-white/[0.04] px-4 py-2 rounded-xl border border-white/10 shadow-sm">
                    {layer.tech}
                  </code>
                </div>
                <p className="text-base text-gray-400 font-light leading-relaxed w-full text-balance">
                  {layer.desc}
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
