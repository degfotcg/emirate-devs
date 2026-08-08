import React, { useState } from 'react';
import { StackLayer, TechItem } from '../types/inquiry';
import { TECH_STACK } from '../data/portfolioData';
import { Globe, Server, Database, Code2, Smartphone, Palette, Zap, Cpu, Activity, Layers, Box, Cloud, CheckCircle2, ChevronRight } from 'lucide-react';

export const TechStackGrid: React.FC = () => {
  const [selectedLayer, setSelectedLayer] = useState<StackLayer | 'all'>('all');
  const [activeTechModal, setActiveTechModal] = useState<TechItem | null>(null);

  const filteredTech = selectedLayer === 'all'
    ? TECH_STACK
    : TECH_STACK.filter(item => item.layer === selectedLayer);

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-5 h-5 text-blue-400" />;
      case 'Code2': return <Code2 className="w-5 h-5 text-cyan-400" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-emerald-400" />;
      case 'Palette': return <Palette className="w-5 h-5 text-purple-400" />;
      case 'Server': return <Server className="w-5 h-5 text-indigo-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-teal-400" />;
      case 'Activity': return <Activity className="w-5 h-5 text-rose-400" />;
      case 'Database': return <Database className="w-5 h-5 text-blue-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-emerald-400" />;
      case 'Box': return <Box className="w-5 h-5 text-cyan-400" />;
      case 'Cloud': return <Cloud className="w-5 h-5 text-sky-400" />;
      default: return <Code2 className="w-5 h-5 text-blue-400" />;
    }
  };

  const getLayerTitle = (layer: StackLayer) => {
    switch (layer) {
      case 'frontend': return 'Frontend & Mobile';
      case 'backend': return 'Backend & APIs';
      case 'database': return 'Databases & Cloud';
    }
  };

  return (
    <section id="tech-stack" className="py-24 bg-slate-950 text-slate-100 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400 mb-4">
            <Server className="w-3.5 h-3.5" />
            Architecture & Tech Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Categorized Architecture Layers
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            Organized strictly by architectural tiers. Every tool is selected for type safety, sub-second latency, and production maintainability.
          </p>
        </div>

        {/* Architecture Layer Selector Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800/80 gap-1.5 max-w-full overflow-x-auto">
            <button
              onClick={() => setSelectedLayer('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                selectedLayer === 'all'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              All Architecture Layers ({TECH_STACK.length})
            </button>
            <button
              onClick={() => setSelectedLayer('frontend')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                selectedLayer === 'frontend'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              Frontend & Mobile
            </button>
            <button
              onClick={() => setSelectedLayer('backend')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                selectedLayer === 'backend'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Server className="w-3.5 h-3.5 text-indigo-400" />
              Backend & APIs
            </button>
            <button
              onClick={() => setSelectedLayer('database')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                selectedLayer === 'database'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              Databases & Cloud
            </button>
          </div>
        </div>

        {/* Tech Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTech.map((item, index) => (
            <div
              key={index}
              onClick={() => setActiveTechModal(item)}
              className="group relative p-6 rounded-2xl bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 hover:border-blue-500/40 transition-all duration-300 cursor-pointer shadow-xl flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 group-hover:border-blue-500/30 transition-colors">
                      {renderIcon(item.iconName)}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base group-hover:text-blue-400 transition-colors flex items-center gap-2">
                        {item.name}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400">
                        {getLayerTitle(item.layer)}
                      </span>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                    {item.badge}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Key Bullet Highlights */}
                <ul className="space-y-1.5 mb-5">
                  {item.highlights.map((hl, i) => (
                    <li key={i} className="text-xs text-slate-400 flex items-center gap-2 font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>{item.experienceYears}+ Yrs Experience</span>
                <span className="text-blue-400 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  {item.projectsCount} Apps Built
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Details Modal */}
        {activeTechModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    {renderIcon(activeTechModal.iconName)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{activeTechModal.name}</h3>
                    <p className="text-xs text-slate-400 font-mono">{activeTechModal.badge} &bull; {getLayerTitle(activeTechModal.layer)}</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTechModal(null)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white text-xs font-mono"
                >
                  Close
                </button>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">Architectural Role & Expertise</h4>
                <p className="text-sm text-slate-300 leading-relaxed">{activeTechModal.description}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">Key Production Implementation Highlights</h4>
                <div className="space-y-1.5">
                  {activeTechModal.highlights.map((hl, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 flex items-center gap-2 font-mono">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      {hl}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Production Track Record: <strong className="text-white">{activeTechModal.projectsCount} Deployed Applications</strong></span>
                <span>Experience: <strong className="text-blue-400">{activeTechModal.experienceYears}+ Years</strong></span>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
