"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full mt-auto border-t border-white/10 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 flex flex-col items-center justify-center text-center">
        
        {/* Brand & Mission - Center Aligned */}
        <div className="mb-10 max-w-2xl flex flex-col items-center">
          <Link href="/" className="inline-block mb-4">
            <span className="text-2xl font-semibold tracking-tight text-white">
              Altura<span className="text-gray-400 font-light">AI</span>
            </span>
          </Link>
          <p className="text-sm text-gray-500 leading-relaxed font-light">
            Building the next generation of AI-powered tools. From visual agentic workflows 
            to automated data science pipelines and intelligent multimodal conversational systems.
            A unified ecosystem designed for production engineering.
          </p>
        </div>

        {/* Links Navigation - Center Aligned */}
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 mb-12">
          <div className="flex flex-col items-center">
            <h4 className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-4">Products</h4>
            <div className="flex gap-6">
              <Link href="/agflow" className="text-sm text-gray-300 hover:text-white transition-colors">Agflow</Link>
              <Link href="/dsforge" className="text-sm text-gray-300 hover:text-white transition-colors">DS-Forge</Link>
              <Link href="/albot" className="text-sm text-gray-300 hover:text-white transition-colors">Albot</Link>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <h4 className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-4">Resources</h4>
            <div className="flex gap-6">
              <Link href="/docs" className="text-sm text-gray-300 hover:text-white transition-colors">Documentation</Link>
              <Link href="/about" className="text-sm text-gray-300 hover:text-white transition-colors">About Us</Link>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <h4 className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-4">Connect</h4>
            <div className="flex gap-6">
              <a href="https://om-shah-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-white transition-colors flex items-center gap-1">
                Om Shah Matrix <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://github.com/OmShah74" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-white transition-colors flex items-center gap-1">
                GitHub Repo <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright - Center Aligned */}
        <div className="w-full pt-8 border-t border-white/5 flex flex-col items-center justify-center">
          <p className="text-xs text-gray-500 font-light mb-2">
            &copy; {new Date().getFullYear()} Altura AI Ecosystem. Engineered by Om Shah. All rights reserved.
          </p>
          <div className="text-[10px] text-gray-600 font-mono tracking-widest uppercase">
            Agflow | DS-Forge | Albot
          </div>
        </div>

      </div>
    </footer>
  );
}
