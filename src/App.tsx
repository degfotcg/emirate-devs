import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TechStackGrid } from './components/TechStackGrid';
import { ProjectGallery } from './components/ProjectGallery';
import { ScopeEstimator } from './components/ScopeEstimator';
import { InquiryForm } from './components/InquiryForm';
import { BookingSection } from './components/BookingSection';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { TerminalModal } from './components/TerminalModal';
import { ArchitectureRefDoc } from './components/ArchitectureRefDoc';
import { SupabaseModal } from './components/SupabaseModal';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  const [viewMode, setViewMode] = useState<'site' | 'admin'>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('admin') === 'true' || window.location.hash === '#admin') {
        return 'admin';
      }
    }
    return 'site';
  });

  const [terminalOpen, setTerminalOpen] = useState(false);
  const [archDocOpen, setArchDocOpen] = useState(false);
  const [supabaseOpen, setSupabaseOpen] = useState(false);
  const [appliedScope, setAppliedScope] = useState<{
    estimatedCost: number;
    estimatedHours: number;
    selectedFeatureNames: string[];
  } | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setViewMode('admin');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const scrollToSection = (id: string) => {
    if (viewMode !== 'site') {
      setViewMode('site');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyScope = (scope: {
    estimatedCost: number;
    estimatedHours: number;
    selectedFeatureNames: string[];
  }) => {
    setAppliedScope(scope);
    scrollToSection('inquiry-form');
  };

  if (viewMode === 'admin') {
    return (
      <>
        <AdminDashboard
          onBackToSite={() => {
            setViewMode('site');
            if (window.location.hash === '#admin') {
              window.history.pushState('', document.title, window.location.pathname);
            }
          }}
          onOpenSupabaseModal={() => setSupabaseOpen(true)}
        />
        <SupabaseModal
          isOpen={supabaseOpen}
          onClose={() => setSupabaseOpen(false)}
        />
        <Analytics />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500 selection:text-white">
      
      {/* Fixed Navigation Header */}
      <Header
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenArchDoc={() => setArchDocOpen(true)}
        onOpenSupabase={() => setSupabaseOpen(true)}
        onOpenAdmin={() => setViewMode('admin')}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <HeroSection
          onInquireClick={() => scrollToSection('inquiry-form')}
          onViewProjectsClick={() => scrollToSection('projects')}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        {/* 2. Categorized Tech Stack Grid */}
        <TechStackGrid />

        {/* 3. Interactive Project & App Showcase */}
        <ProjectGallery />

        {/* 4. Interactive Project Scope & Cost Estimator */}
        <ScopeEstimator onApplyScopeToInquiry={handleApplyScope} />

        {/* 5. Multi-Step Client & Recruiter Inquiry Form */}
        <InquiryForm 
          prefilledScope={appliedScope} 
          onOpenSupabaseModal={() => setSupabaseOpen(true)} 
        />

        {/* 6. Call Scheduling Embed Section */}
        <BookingSection />

        {/* 7. Testimonials & Client Proof */}
        <Testimonials />
      </main>

      {/* Footer */}
      <Footer
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenArchDoc={() => setArchDocOpen(true)}
        onOpenSupabase={() => setSupabaseOpen(true)}
        onOpenAdmin={() => setViewMode('admin')}
      />

      {/* Interactive Modals */}
      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onNavigateToInquiry={() => scrollToSection('inquiry-form')}
      />

      <ArchitectureRefDoc
        isOpen={archDocOpen}
        onClose={() => setArchDocOpen(false)}
      />

      <SupabaseModal
        isOpen={supabaseOpen}
        onClose={() => setSupabaseOpen(false)}
      />

      <Analytics />
    </div>
  );
}

