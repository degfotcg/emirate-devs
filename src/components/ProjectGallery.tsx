import React, { useState } from 'react';
import { Project, ProjectCategory } from '../types/inquiry';
import { PROJECTS } from '../data/portfolioData';
import { ExternalLink, Github, Code2, ArrowUpRight, CheckCircle2, Cpu, BarChart3, X, Terminal, Check, Copy, Sparkles, Layers } from 'lucide-react';

const isValidExternalUrl = (url?: string): boolean => {
  if (!url || !url.trim()) return false;
  if (url.includes('example.com') || url.includes('example.org') || url === '#') return false;
  return url.startsWith('http://') || url.startsWith('https://');
};

export const ProjectGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const categories: ProjectCategory[] = ['All', 'Full-Stack Web', 'Mobile Apps', 'APIs & Backend'];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(project => project.category === activeCategory);

  const handleCopySnippet = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="projects" className="py-24 bg-slate-950 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-400 mb-3">
              <Layers className="w-3.5 h-3.5" />
              Production App Showcase
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Featured Web & Mobile Applications
            </h2>
            <p className="mt-2 text-slate-400 text-sm max-w-xl">
              Production systems built with focus on system resilience, high conversion rates, and sub-100ms response SLAs.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-900 border border-slate-800/80 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-2xl bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 hover:border-blue-500/40 transition-all duration-300 shadow-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                
                {/* Project Image Banner & Links Overlay */}
                <div className="relative aspect-[16/9] w-full bg-slate-950 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-950/80 backdrop-blur-md text-cyan-400 border border-slate-800">
                      {project.category}
                    </span>
                  </div>

                  {/* Top Links Buttons */}
                  <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                    {isValidExternalUrl(project.githubUrl) && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-slate-300 hover:text-white border border-slate-800 backdrop-blur-md transition-colors"
                        title="View GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}

                    {isValidExternalUrl(project.demoUrl) ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 rounded-xl bg-blue-600/90 hover:bg-blue-600 text-white text-xs font-semibold backdrop-blur-md transition-colors flex items-center gap-1.5 shadow-lg shadow-blue-500/20"
                      >
                        Live Demo
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="px-3 py-2 rounded-xl bg-blue-600/90 hover:bg-blue-600 text-white text-xs font-semibold backdrop-blur-md transition-colors flex items-center gap-1.5 shadow-lg shadow-blue-500/20"
                        title="View Project Specs & Architecture"
                      >
                        Live Demo
                        <Cpu className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Metrics Badge Banner */}
                  <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center gap-3 overflow-x-auto">
                    {project.metrics.map((metric, i) => (
                      <div key={i} className="px-2.5 py-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-800/80 text-[11px] font-mono text-slate-200 shrink-0">
                        <span className="text-slate-400">{metric.label}: </span>
                        <strong className="text-emerald-400">{metric.value}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-md bg-slate-950 text-slate-300 border border-slate-800 text-[11px] font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Problem & Solution Bullet Breakdown */}
                  <div className="space-y-2 pt-2 border-t border-slate-800/60 text-xs">
                    <div>
                      <span className="font-mono text-amber-400 font-semibold uppercase text-[10px] tracking-wider block">Problem Solved</span>
                      <p className="text-slate-300 mt-0.5">{project.problem}</p>
                    </div>
                    <div>
                      <span className="font-mono text-cyan-400 font-semibold uppercase text-[10px] tracking-wider block">Architecture Choice</span>
                      <p className="text-slate-300 mt-0.5">{project.solution}</p>
                    </div>
                  </div>

                  {/* Measurable Results */}
                  <div className="pt-2">
                    <span className="font-mono text-emerald-400 font-semibold uppercase text-[10px] tracking-wider block mb-1.5">Measurable Results</span>
                    <div className="space-y-1">
                      {project.results.map((res, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{res}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>

              {/* Card Footer: System Architecture Deep Dive Button */}
              <div className="px-6 py-4 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-blue-400 hover:text-white border border-slate-800 hover:border-blue-500/30 text-xs font-mono font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  View System Architecture & Code Specs
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* System Architecture Deep Dive Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
            <div className="w-full max-w-3xl rounded-2xl bg-slate-900 border border-slate-800 p-6 md:p-8 shadow-2xl my-8 space-y-6 text-slate-100 animate-in fade-in zoom-in-95 duration-200">
              
              {/* Modal Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono border border-blue-500/20">
                      {selectedProject.category}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">System Design Blueprint</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* System Architecture Pillars */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  Architecture & Engineering Choices
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {selectedProject.architecture.map((arch, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono flex items-start gap-2">
                      <span className="text-blue-400 font-bold">0{idx + 1}.</span>
                      <span>{arch}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Code Snippet Preview (if available) */}
              {selectedProject.codeSnippet && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold flex items-center gap-2">
                      <Terminal className="w-4 h-4" />
                      Core Code Pattern ({selectedProject.codeSnippet.filename})
                    </h4>
                    <button
                      onClick={() => handleCopySnippet(selectedProject.codeSnippet!.code)}
                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono flex items-center gap-1.5"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      Copy Code
                    </button>
                  </div>
                  <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed">
                    <code>{selectedProject.codeSnippet.code}</code>
                  </pre>
                </div>
              )}

              {/* Performance Metrics */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Verified Performance Benchmarks
                </h4>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {selectedProject.metrics.map((m, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <div className="text-lg font-bold text-emerald-400 font-mono">{m.value}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-end gap-3">
                {isValidExternalUrl(selectedProject.githubUrl) && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <Github className="w-4 h-4" />
                    Source Code Repository
                  </a>
                )}

                {isValidExternalUrl(selectedProject.demoUrl) ? (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25"
                  >
                    Launch Live Demo Application
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 text-xs font-mono flex items-center justify-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Live Demo Access Available Upon Request</span>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
