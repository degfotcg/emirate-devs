import React, { useState } from 'react';
import { ArrowRight, Layers, Sparkles, Terminal as TerminalIcon, ShieldCheck, Copy, Check, Calendar, Laptop, Smartphone, Server } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  onInquireClick: () => void;
  onViewProjectsClick: () => void;
  onOpenTerminal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onInquireClick,
  onViewProjectsClick,
  onOpenTerminal,
}) => {
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(HERO_DATA.terminalSnippet);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-slate-950 text-slate-100">
      
      {/* Background Tech Glow & Grid Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-gradient-to-tr from-blue-600/15 via-indigo-600/10 to-cyan-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Availability Badge */}
        <div className="flex justify-center md:justify-start mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-mono text-slate-300 shadow-xl backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-300">{HERO_DATA.availability}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Subheadline & Dual CTAs */}
          <div className="lg:col-span-7 text-center md:text-left space-y-6">
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-100 tracking-tight leading-[1.12]">
              I design, build, and deploy{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                full-stack web & mobile
              </span>{' '}
              applications.
            </h1>

            <p className="text-base sm:text-lg text-slate-400 font-normal leading-relaxed max-w-2xl mx-auto md:mx-0">
              {HERO_DATA.subheadline}
            </p>

            {/* Core Capability Pills */}
            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs font-mono">
              <span className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 flex items-center gap-1.5">
                <Laptop className="w-3.5 h-3.5 text-blue-400" />
                Next.js 14 App Router
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
                React Native iOS/Android
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5 text-indigo-400" />
                Node / Go / PostgreSQL
              </span>
            </div>

            {/* Dual CTAs & Secondary Action */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <button
                id="hero-primary-cta"
                onClick={onInquireClick}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-xl shadow-blue-500/25 transition-all flex items-center justify-center gap-2 group active:scale-95"
              >
                Inquire About a Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-secondary-cta"
                onClick={onViewProjectsClick}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700 font-medium text-sm transition-all flex items-center justify-center gap-2"
              >
                <Layers className="w-4 h-4 text-slate-400" />
                View Featured Apps
              </button>
            </div>

            {/* Security & Client Guarantee Notice */}
            <div className="pt-2 flex items-center justify-center md:justify-start gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Direct Senior Engineering
              </span>
              <span className="text-slate-700">•</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-blue-400" />
                Fast 24-hr Response SLA
              </span>
            </div>

          </div>

          {/* Right Column: Interactive Architecture Terminal Box */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800/90 shadow-2xl overflow-hidden backdrop-blur-xl">
              
              {/* Terminal Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-2 font-mono text-xs text-slate-400 flex items-center gap-1.5">
                    <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
                    yaya-victor-architect.config.ts
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyCode}
                    className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                    title="Copy Code"
                  >
                    {copiedSnippet ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={onOpenTerminal}
                    className="px-2 py-1 rounded bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 text-[11px] font-mono border border-blue-500/20 transition-colors"
                  >
                    Run Interactive CLI
                  </button>
                </div>
              </div>

              {/* Code Content */}
              <div className="p-5 font-mono text-xs leading-relaxed overflow-x-auto text-slate-300 space-y-2">
                <div className="text-slate-500">// Full-Stack & Mobile Architecture</div>
                <div>
                  <span className="text-purple-400">const</span> <span className="text-yellow-300">developer</span> = &#123;
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">name:</span> <span className="text-emerald-300">&quot;Yaya Victor&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">role:</span> <span className="text-emerald-300">&quot;Full-Stack Engineer & Founder&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">coreStack:</span> [
                  <span className="text-cyan-300">&quot;Next.js 14&quot;</span>, <span className="text-cyan-300">&quot;React Native&quot;</span>, <span className="text-cyan-300">&quot;Node.js&quot;</span>, <span className="text-cyan-300">&quot;PostgreSQL&quot;</span>
                  ],
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">specialty:</span> <span className="text-emerald-300">&quot;High-Converting Web & Mobile Systems&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">codeQuality:</span> <span className="text-emerald-300">&quot;Strict TypeScript, 95% Test Coverage, Zero Downtime&quot;</span>
                </div>
                <div>&#125;;</div>
                <div className="pt-2 text-cyan-400">
                  <span className="text-purple-400">await</span> developer.<span className="text-blue-300">deployProductionSystem</span>(&#123; <span className="text-amber-300">clientFocus</span>: <span className="text-emerald-300">&quot;Conversion & Scale&quot;</span> &#125;);
                </div>
                <div className="pt-2 text-emerald-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  ✔ Status: Ready to accept select high-impact client projects.
                </div>
              </div>

              {/* Quick Tech Highlights Footer */}
              <div className="px-4 py-3 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>⚡ Sub-100ms API SLA</span>
                <span>🔒 PCI / HIPAA Specs Compliant</span>
              </div>

            </div>
          </div>

        </div>

        {/* Live Metrics / Stats Counter Ribbon */}
        <div className="mt-16 pt-8 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {HERO_DATA.stats.map((stat, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/50 hover:border-slate-700/80 transition-all">
              <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 font-mono">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
