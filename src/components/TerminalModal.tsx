import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Copy, Check, Sparkles } from 'lucide-react';
import { HERO_DATA, TECH_STACK, PROJECTS } from '../data/portfolioData';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToInquiry: () => void;
}

interface CommandLog {
  command: string;
  output: React.ReactNode;
}

export const TerminalModal: React.FC<TerminalModalProps> = ({
  isOpen,
  onClose,
  onNavigateToInquiry,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      command: 'init',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-emerald-400 font-bold">✔ Yaya Victor Engineering CLI v2.4.0 Initialized.</p>
          <p className="text-slate-400">Type <span className="text-cyan-400 font-bold">help</span> to list available CLI commands.</p>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  if (!isOpen) return null;

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    let outputNode: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        outputNode = (
          <div className="space-y-1 text-xs text-slate-300">
            <p className="text-cyan-400 font-bold">Available Commands:</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">whoami</span> - Developer profile & experience overview</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">stack</span> - Categorized tech stack layers</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">projects</span> - Deployed production application list</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">contact</span> - Jump directly to client inquiry form</p>
            <p><span className="text-amber-300 font-mono w-28 inline-block">clear</span> - Clear terminal logs</p>
          </div>
        );
        break;

      case 'whoami':
        outputNode = (
          <div className="space-y-1 text-xs text-slate-300">
            <p className="text-yellow-400 font-bold">{HERO_DATA.name} &bull; {HERO_DATA.title}</p>
            <p className="text-slate-300">{HERO_DATA.subheadline}</p>
            <p className="text-emerald-400 font-mono">{HERO_DATA.availability}</p>
          </div>
        );
        break;

      case 'stack':
        outputNode = (
          <div className="space-y-2 text-xs text-slate-300">
            <p className="text-blue-400 font-bold">Core Stack Layers:</p>
            {TECH_STACK.filter(t => t.featured).map((t, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-cyan-300 font-mono w-32">{t.name}</span>
                <span className="text-slate-400">[{t.layer}]</span>
                <span className="text-emerald-400">{t.experienceYears}+ yrs</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="space-y-2 text-xs text-slate-300">
            <p className="text-purple-400 font-bold">Featured Production Apps:</p>
            {PROJECTS.map((p, i) => (
              <div key={i} className="space-y-0.5 border-l-2 border-blue-500/50 pl-2">
                <div className="text-white font-bold">{p.title}</div>
                <div className="text-slate-400">{p.subtitle}</div>
                <div className="text-emerald-400 text-[11px]">{p.metrics[0]?.label}: {p.metrics[0]?.value}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
      case 'inquire':
        onClose();
        onNavigateToInquiry();
        return;

      case 'clear':
        setLogs([]);
        setInputVal('');
        return;

      default:
        outputNode = (
          <p className="text-rose-400 text-xs font-mono">
            Command not recognized: &quot;{cmd}&quot;. Type <span className="text-cyan-400 font-bold">help</span> for available commands.
          </p>
        );
    }

    setLogs(prev => [...prev, { command: inputVal, output: outputNode }]);
    setInputVal('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-3xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500 cursor-pointer" onClick={onClose} />
            <div className="w-3 h-3 rounded-full bg-amber-500" />
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="ml-2 font-mono text-xs text-slate-400 flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
              alex-rivera-cli (zsh)
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal Output Area */}
        <div className="p-6 font-mono text-xs max-h-[420px] overflow-y-auto space-y-4 bg-slate-950/90 text-slate-200">
          {logs.map((log, index) => (
            <div key={index} className="space-y-1">
              <div className="flex items-center gap-2 text-cyan-400">
                <span>alex@architect-macbook ~ %</span>
                <span className="text-white">{log.command}</span>
              </div>
              <div className="pl-4">{log.output}</div>
            </div>
          ))}

          {/* Active Command Line */}
          <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 pt-2">
            <span className="text-cyan-400 shrink-0">alex@architect-macbook ~ %</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="type 'help', 'stack', 'projects', 'contact'..."
              className="w-full bg-transparent text-white focus:outline-none font-mono text-xs placeholder-slate-600"
            />
          </form>
          <div ref={bottomRef} />
        </div>

        {/* Terminal Footer Navigation */}
        <div className="px-4 py-2.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Commands: whoami | stack | projects | contact | clear</span>
          <button
            onClick={() => { onClose(); onNavigateToInquiry(); }}
            className="text-blue-400 hover:text-cyan-300 font-bold"
          >
            Open Inquiry Form &rarr;
          </button>
        </div>

      </div>
    </div>
  );
};
