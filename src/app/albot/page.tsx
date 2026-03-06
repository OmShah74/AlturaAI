"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github, MessageSquareText, FileAudio2, Image as ImageIcon, Video, BookOpen, Clock, BrainCog, Cpu, ShieldCheck, Network, Database } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const albotCapabilities = [
  {
    icon: MessageSquareText,
    title: "1. Deterministic Text Parsing",
    description: "Albot natively leverages Meta Llama 3 for structured natural language processing. Unlike basic wrappers that pass raw `user_input` strings, the system injects a hidden meta-prompt instructing the LLM to format its reply strictly within designated JSON bounding boxes. This prevents token runaway and guarantees programmatic control over the generated output.",
  },
  {
    icon: ImageIcon,
    title: "2. Visual Embedding Pipeline",
    description: "When an image is uploaded, Albot does not merely view it; it vectorizes it. Using zero-shot contrastive learning models (CLIP), the image is encoded into a 512-dimensional vector space. The chatbot simultaneously extracts spatial text via advanced OCR architectures (Tesseract), appending the optical string directly into the contextual context window for unparalleled visual understanding.",
  },
  {
    icon: FileAudio2,
    title: "3. Whisper Deep-Audio Transcription",
    description: "Audio inputs bypass traditional lossy speech-to-text algorithms. Albot pushes raw `.wav` and `.mp3` bytes through OpenAI's robust Whisper-large-v3 model. Whisper's encoder-decoder transformer processes multi-lingual audio under heavy background noise, returning perfectly punctuated text that is seamlessly fed into the LLM logic router.",
  },
  {
    icon: Video,
    title: "4. Temporal Video Slicing",
    description: "Understanding video requires temporal comprehension. Albot algorithmically slices `.mp4` uploads by extracting exactly one frame per second using FFmpeg bindings. These frames are batched through a visual language model (VLM) like LLaVA, generating sequential textual descriptions which are then summarized to provide the chatbot full context of moving timelines.",
  },
  {
    icon: BookOpen,
    title: "5. Massive Document Ingestion (RAG)",
    description: "Multi-thousand-page PDFs crash standard context windows. Albot employs semantic chunking via recursive character splitting. It isolates paragraphs without breaking mid-sentence, embeds them mathematically into Supabase pgvector, and dynamically injects only the Top-K (K=5) mathematically relevant chunks into the active LLM prompt via cosine similarity retrieval.",
  },
  {
    icon: Clock,
    title: "6. Infinite Memory Graph",
    description: "Standard chat UI systems forget earlier conversations due to rolling context displacement. Albot utilizes an intelligent Memory Graph architecture. Every user interaction is persisted to a PostgreSQL relational table. Before generating a new response, it queries this historical table, dynamically recalling exact facts the user mentioned days or even months prior."
  }
];

const algorithms = [
  { 
    name: "Hybrid Vector + Keyword Search", 
    desc: "Retrieval relies on two distinct mathematical vectors: Dense embeddings via `text-embedding-3-small` for semantic meaning, fused with BM25 sparse keyword scoring. A reciprocal rank fusion (RRF) algorithm normalizes the scores to guarantee precise document retrieval.",
    icon: Network 
  },
  { 
    name: "Recursive Context Compaction", 
    desc: "To avoid `max_tokens` limits during extreme conversations, Albot asynchronously triggers a background LLM process that summarizes previous turns. When the token limit approaches ~90%, the oldest 20 messages are compressed into a dense 100-word payload, maintaining context without bloating sequence lengths.",
    icon: BrainCog 
  },
  { 
    name: "Function Calling Router", 
    desc: "Albot uses its intelligence to decide when *not* to guess. It has access to distinct tool schemas (e.g., `calculate_math()`, `search_web()`). The model infers intent entirely autonomously and maps JSON parameters to these functions when it requires deterministic data rather than probabilistic guessing.",
    icon: Cpu 
  }
];

const backendInfrastructure = [
  {
    title: "Supabase & PostgreSQL pgvector",
    desc: "Provides military-grade isolation leveraging Row Level Security (RLS) policies. Your conversational data is encrypted at rest and mathematically restricted via JWT.",
    icon: ShieldCheck
  },
  {
    title: "Vercel SDK Gen UI",
    desc: "Albot Streams interface state instantaneously back to the client using React Server Actions and the `ai` SDK. This replaces traditional HTTP latency with hyper-fast WebSocket streaming.",
    icon: Database
  }
];

export default function AlbotPage() {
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
          Albot
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-light mb-12 tracking-wide uppercase border-b border-white/10 pb-6 w-full max-w-2xl">
          Multimodal Reasoning Interface
        </p>
        
        <p className="text-lg text-gray-400 leading-relaxed font-light mb-16 max-w-3xl">
          Albot is fundamentally more than a chat application. It is a highly specialized Multimodal Assistant 
          engineered to seamlessly unify Image, Audio, Document, Video, and Text processing workflows. 
          Backed by Hybrid Vector Retrieval algorithms and Infinite Memory Graphing, it serves as an enterprise-grade extension of human knowledge.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="https://github.com/OmShah74/Albot-Multimodal-Specialized-Chatbot"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
          >
            <Github className="w-4 h-4" /> Analyze Source Repository
          </a>
          <Link
            href="/docs#albot-setup"
            className="px-8 py-3.5 rounded-full border border-white/10 bg-white/5 text-white text-sm font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            Infrastructure Details <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Extreme Multimodality Specs */}
      <div className="w-full border-t border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-40">
          <div className="text-center mb-20 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl font-semibold text-white mb-6 border-b border-white/10 pb-6 w-full">Omni-Channel Sensory Ingestion</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Every data format ingested by Albot utilizes specifically engineered pipelines designed to map high-dimentional byte data into strict low-dimensional text arrays for the LLM core.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {albotCapabilities.map((feature, i) => (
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

      {/* Advanced AI Algorithms */}
      <div className="w-full border-t border-transparent relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/[0.02] to-white/[0.01]" />
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-40 relative z-10">
          <div className="text-center mb-20 max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl font-semibold text-white mb-6 border-b border-white/10 pb-6 w-full">Mathematical Core Integrity</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              We eliminated hallucination through explicit mathematical bounding. Albot employs highly specialized algorithms to parse truth from probability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {algorithms.map((algo, i) => (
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
            <h2 className="text-4xl font-semibold text-white mb-6 border-b border-white/10 pb-6 w-full">Enterprise Infrastructure Backend</h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Designed from the ground up for strict security isolation.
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
