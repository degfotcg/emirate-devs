import React, { useState, useEffect } from 'react';
import { Code2, ArrowUpRight, Menu, X, CheckCircle2, Sparkles } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

interface HeaderProps {
  onOpenTerminal: () => void;
  onOpenArchDoc: () => void;
  onOpenSupabase: () => void;
  onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 shadow-2xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-[1px] shadow-lg shadow-blue-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                <Code2 className="w-5 h-5 text-blue-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-100 text-lg tracking-tight">Emirate Devs</span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Available
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono hidden sm:block">Full-Stack Engineering & App Agency</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80 backdrop-blur-md">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-4 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
            >
              Projects & Apps
            </button>
            <button
              onClick={() => scrollToSection('tech-stack')}
              className="px-4 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
            >
              Architecture & Stack
            </button>
            <button
              onClick={() => scrollToSection('estimator')}
              className="px-4 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3 text-cyan-400" />
              Estimator
            </button>
            <button
              onClick={() => scrollToSection('booking')}
              className="px-4 py-2 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
            >
              Book Intro Call
            </button>
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => scrollToSection('inquiry-form')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/25 transition-all flex items-center gap-1.5 active:scale-95"
            >
              Start Inquiry
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-slate-800 px-4 py-6 backdrop-blur-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <span className="text-xs text-emerald-400 font-mono flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {HERO_DATA.availability}
              </span>
            </div>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              Projects & App Showcase
            </button>
            <button
              onClick={() => scrollToSection('tech-stack')}
              className="text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              Tech Stack Architecture
            </button>
            <button
              onClick={() => scrollToSection('estimator')}
              className="text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              Scope & Cost Estimator
            </button>
            <button
              onClick={() => scrollToSection('booking')}
              className="text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-900"
            >
              15-Min Intro Call Schedule
            </button>
            <button
              onClick={() => scrollToSection('inquiry-form')}
              className="text-left px-3 py-2 rounded-lg text-sm font-medium text-blue-400 hover:bg-slate-900"
            >
              Submit Project Inquiry
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

