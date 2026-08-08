import React, { useState } from 'react';
import { X, Copy, Check, FileCode, Server, Terminal, Layers } from 'lucide-react';

interface ArchitectureRefDocProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureRefDoc: React.FC<ArchitectureRefDocProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'tree' | 'schema' | 'action'>('tree');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const appRouterTree = `
my-portfolio-app/
├── app/
│   ├── layout.tsx                # Root Layout with Font Optimization & Metadata
│   ├── page.tsx                  # Home Page (Hero, TechStack, ProjectGallery, InquiryForm)
│   ├── api/
│   │   └── inquiry/
│   │       └── route.ts          # API Proxy route for Server Action fallback
│   ├── projects/
│   │   └── [id]/
│   │       └── page.tsx          # Dynamic Project Deep Dive Page
│   └── globals.css               # Tailwind CSS v4 directives
├── actions/
│   └── send-inquiry.ts           # Next.js Server Action with Resend Email Dispatch
├── components/
│   ├── Header.tsx                # Navigation Header with Live Status
│   ├── HeroSection.tsx           # Dual CTA & Code Preview Hero
│   ├── TechStackGrid.tsx         # Layer-categorized Architecture Grid
│   ├── ProjectGallery.tsx        # Filterable Showcase & Modal System Design
│   ├── InquiryForm.tsx           # Multi-step Zod Form
│   ├── BookingSection.tsx        # Cal.com Embed Call Scheduler
│   └── ScopeEstimator.tsx        # Interactive Scope & Budget Calculator
├── lib/
│   ├── resend.ts                 # Resend SDK Client Lazy Instantiation
│   └── utils.ts                  # Tailwind merge utilities
├── types/
│   └── inquiry.ts                # TypeScript Interfaces & Zod Validation Schemas
└── package.json                  # Next.js 14+, React 19, Zod, Resend, Motion
`;

  const zodSchemaCode = `import { z } from 'zod';

export const inquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  role: z.string().optional(),
  phone: z.string().optional(),
  projectType: z.enum([
    'Full-Stack Web App',
    'Mobile Application (iOS/Android)',
    'API Design & Microservices',
    'Technical Advisory & Architecture',
    'Full-Time Senior/Lead Role'
  ]),
  budget: z.enum([
    '$5,000 - $15,000',
    '$15,000 - $30,000',
    '$30,000 - $60,000',
    '$60,000+',
    'Full-Time Compensation'
  ]),
  timeline: z.enum([
    'Urgent (< 1 Month)',
    '1 - 2 Months',
    '3+ Months',
    'Flexible / Ongoing'
  ]),
  description: z.string().min(15, 'Description must be at least 15 characters'),
  preferredTech: z.array(z.string()).optional(),
});

export type InquiryFormData = z.infer<typeof inquirySchema>;`;

  const serverActionCode = `'use server';

import { inquirySchema, InquiryFormData } from '@/types/inquiry';
import { Resend } from 'resend';

export async function sendInquiryAction(rawData: InquiryFormData) {
  try {
    // 1. Zod Server-side Validation
    const validatedData = inquirySchema.parse(rawData);

    // 2. Lazy Resend Client Initialization
    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      console.log('Simulated email dispatch (RESEND_API_KEY missing):', validatedData);
      return { success: true, message: 'Inquiry logged in simulation mode.' };
    }

    const resend = new Resend(resendKey);
    const { data, error } = await resend.emails.send({
      from: 'Yaya Victor Portfolio <onboarding@resend.dev>',
      to: [process.env.RECIPIENT_EMAIL || 'contact@emiratedevs.com'],
      reply_to: validatedData.email,
      subject: \`[Project Inquiry] \${validatedData.projectType} from \${validatedData.name}\`,
      html: \`<p>Inquiry Details from <strong>\${validatedData.name}</strong> (\${validatedData.email})</p>\`,
    });

    if (error) throw new Error(error.message);

    return {
      success: true,
      submissionId: \`INQ-\${Date.now().toString(36).toUpperCase()}\`,
      message: 'Inquiry dispatched successfully via Resend!',
    };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}`;

  const currentContent = activeTab === 'tree' ? appRouterTree : activeTab === 'schema' ? zodSchemaCode : serverActionCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="w-full max-w-4xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Next.js App Router & Server Action Deliverables</h3>
              <p className="text-xs text-slate-400 font-mono">Technical Architecture Reference Specs</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="px-6 py-3 bg-slate-950/60 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('tree')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                activeTab === 'tree' ? 'bg-blue-600 text-white font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              1. App Router Directory Structure
            </button>
            <button
              onClick={() => setActiveTab('schema')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                activeTab === 'schema' ? 'bg-blue-600 text-white font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              2. Zod Form Validation Schema
            </button>
            <button
              onClick={() => setActiveTab('action')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                activeTab === 'action' ? 'bg-blue-600 text-white font-bold' : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              3. Next.js Server Action (actions/send-inquiry.ts)
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            Copy Code
          </button>
        </div>

        {/* Code Content Area */}
        <div className="p-6 bg-slate-950 overflow-y-auto flex-1 font-mono text-xs text-slate-300 leading-relaxed">
          <pre>
            <code>{currentContent}</code>
          </pre>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-mono font-semibold hover:bg-slate-700"
          >
            Close Spec View
          </button>
        </div>

      </div>
    </div>
  );
};
