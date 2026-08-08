import React from 'react';
import { Github, Linkedin, Twitter, Mail, ArrowUp, Code2 } from 'lucide-react';

interface FooterProps {
  onOpenTerminal: () => void;
  onOpenArchDoc: () => void;
  onOpenSupabase: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
          {/* Brand & Mission */}
          <div className="md:col-span-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-[1px]">
                <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-blue-400" />
                </div>
              </div>
              <span className="font-bold text-slate-100 text-lg tracking-tight">Emirate Devs</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              Full-Stack Software Engineering & App Development Agency. Architecting scalable Next.js web apps, React Native mobile solutions, and resilient cloud API microservices.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://github.com/example"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/example"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/example"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800 transition-colors"
                title="Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@emiratedevs.com"
                className="p-2.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800 transition-colors"
                title="Direct Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-4 space-y-3 font-mono text-xs">
            <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#projects" className="hover:text-white transition-colors">Projects & Showcase</a></li>
              <li><a href="#tech-stack" className="hover:text-white transition-colors">Architecture & Stack</a></li>
              <li><a href="#estimator" className="hover:text-white transition-colors">Scope & Cost Estimator</a></li>
              <li><a href="#booking" className="hover:text-white transition-colors">15-Min Intro Booking</a></li>
              <li><a href="#inquiry-form" className="hover:text-white transition-colors text-blue-400 font-semibold">Start Project Inquiry</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-2 text-slate-500">
            <span>© {new Date().getFullYear()} Emirate Devs. Built with React & Tailwind CSS.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              All Systems Operational
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

