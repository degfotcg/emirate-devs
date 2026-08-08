import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { inquirySchema, InquiryFormData } from '../types/inquiry';
import { sendInquiryAction, ActionResponse } from '../actions/send-inquiry';
import { CheckCircle2, AlertCircle, ArrowRight, ArrowLeft, Send, Sparkles, User, Mail, Building, Laptop, Smartphone, Server, Cpu, DollarSign, Clock, ShieldCheck, Check, Copy } from 'lucide-react';

interface InquiryFormProps {
  prefilledScope?: {
    estimatedCost: number;
    estimatedHours: number;
    selectedFeatureNames: string[];
  } | null;
  onOpenSupabaseModal?: () => void;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({ prefilledScope, onOpenSupabaseModal }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<ActionResponse | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      company: '',
      role: '',
      phone: '',
      projectType: 'Full-Stack Web App',
      budget: '$15,000 - $30,000',
      timeline: '1 - 2 Months',
      description: prefilledScope ? `Inquiry generated with estimated features: ${prefilledScope.selectedFeatureNames.join(', ')}. Est Budget: ~$${prefilledScope.estimatedCost}.` : '',
      preferredTech: ['Next.js 14', 'TypeScript', 'Node.js', 'PostgreSQL'],
    },
  });

  const watchProjectType = watch('projectType');
  const watchBudget = watch('budget');
  const watchTimeline = watch('timeline');
  const watchTech = watch('preferredTech') || [];

  // Step Validation Trigger
  const validateStep = async (step: number) => {
    let isValid = false;
    if (step === 1) {
      isValid = await trigger(['name', 'email', 'company', 'role', 'phone']);
    } else if (step === 2) {
      isValid = await trigger(['projectType']);
    } else if (step === 3) {
      isValid = await trigger(['budget', 'timeline']);
    } else if (step === 4) {
      isValid = await trigger(['description']);
    }
    return isValid;
  };

  const handleNext = async () => {
    const isStepValid = await validateStep(currentStep);
    if (isStepValid && currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const onSubmit = async (data: InquiryFormData) => {
    setIsSubmitting(true);
    try {
      // 1. Send via backend action / API endpoint
      const result = await sendInquiryAction(data);
      setSubmissionResult(result);
    } catch (err) {
      console.error('Error submitting form:', err);
      setSubmissionResult({
        success: false,
        message: 'An unexpected error occurred while submitting your inquiry. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = () => {
    if (!submissionResult?.data) return;
    const text = `Inquiry Reference: ${submissionResult.submissionId}\nName: ${submissionResult.data.name}\nEmail: ${submissionResult.data.email}\nProject Type: ${submissionResult.data.projectType}\nBudget: ${submissionResult.data.budget}\nTimeline: ${submissionResult.data.timeline}\nDetails: ${submissionResult.data.description}`;
    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const toggleTech = (techName: string) => {
    const current = watchTech;
    if (current.includes(techName)) {
      setValue('preferredTech', current.filter(t => t !== techName));
    } else {
      setValue('preferredTech', [...current, techName]);
    }
  };

  const techOptions = [
    'Next.js 14', 'React Native (Mobile)', 'TypeScript', 'Node.js / Express',
    'PostgreSQL', 'Redis', 'Python / AI', 'Docker & AWS', 'GraphQL', 'Stripe Integration'
  ];

  return (
    <section id="inquiry-form" className="py-24 bg-slate-950 text-slate-100 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-400 mb-3">
            <Send className="w-3.5 h-3.5" />
            Project & Hiring Inquiries
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Start Your Project Inquiry
          </h2>
          <p className="mt-2 text-slate-400 text-sm">
            Fill out the 4-step scope questionnaire below for a guaranteed 24-hour response with a technical proposal & project estimate.
          </p>
        </div>

        {/* Card Container */}
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-xl">
          
          {/* Step Progress Bar Header */}
          {!submissionResult?.success && (
            <div className="bg-slate-950/80 border-b border-slate-800 p-6">
              <div className="flex items-center justify-between mb-4 text-xs font-mono">
                <span className="text-blue-400 font-semibold">
                  Step {currentStep} of 4: {
                    currentStep === 1 ? 'Contact Details' :
                    currentStep === 2 ? 'Project Type' :
                    currentStep === 3 ? 'Budget & Timeline' : 'Scope & Details'
                  }
                </span>
                <span className="text-slate-400">{currentStep * 25}% Completed</span>
              </div>

              {/* Progress Line */}
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 transition-all duration-300"
                  style={{ width: `${currentStep * 25}%` }}
                />
              </div>

              {/* Step Pills */}
              <div className="grid grid-cols-4 gap-2 mt-4 text-center">
                {[1, 2, 3, 4].map(stepNum => (
                  <button
                    key={stepNum}
                    type="button"
                    onClick={() => {
                      if (stepNum < currentStep) setCurrentStep(stepNum);
                    }}
                    className={`py-1.5 rounded-lg text-[11px] font-mono transition-colors ${
                      stepNum === currentStep
                        ? 'bg-blue-600/20 border border-blue-500/30 text-blue-400 font-bold'
                        : stepNum < currentStep
                        ? 'bg-slate-900 border border-slate-800 text-emerald-400 cursor-pointer'
                        : 'bg-slate-950/40 border border-slate-900 text-slate-400'
                    }`}
                  >
                    {stepNum < currentStep ? `✓ Step ${stepNum}` : `Step ${stepNum}`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Form Content */}
          <div className="p-6 sm:p-10">
            
            {submissionResult?.success ? (
              /* Success Confirmation Screen */
              <div className="text-center space-y-6 py-6 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-xs font-semibold border border-emerald-500/20">
                      Ref #: {submissionResult.submissionId}
                    </span>
                    {submissionResult.savedToSupabase ? (
                      <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 font-mono text-xs font-semibold border border-blue-500/20 flex items-center gap-1">
                        <Check className="w-3 h-3" /> Supabase DB Synced
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 font-mono text-xs font-semibold border border-amber-500/20">
                        Saved to Local Storage
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-white">Inquiry Successfully Received!</h3>
                  <p className="text-slate-300 text-sm max-w-lg mx-auto leading-relaxed">
                    {submissionResult.message}
                  </p>
                </div>

                {/* Supabase Notice Box if not saved to Cloud DB directly */}
                {!submissionResult.savedToSupabase && (
                  <div className="max-w-md mx-auto p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-left font-mono text-xs space-y-2 text-amber-200">
                    <div className="flex items-center gap-2 font-bold text-amber-400">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>Notice: Saved to Local Storage Backup</span>
                    </div>
                    <p className="text-slate-300 text-[11px] leading-relaxed">
                      This submission was saved locally because Supabase returned: <code className="bg-slate-950 px-1 py-0.5 rounded text-amber-300">{submissionResult.supabaseError || 'Permission denied or invalid key'}</code>
                    </p>
                    {onOpenSupabaseModal && (
                      <button
                        type="button"
                        onClick={onOpenSupabaseModal}
                        className="mt-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] font-sans transition-colors flex items-center gap-1.5"
                      >
                        <Server className="w-3.5 h-3.5" />
                        Fix Connection & Sync to Supabase
                      </button>
                    )}
                  </div>
                )}

                {/* Submitted Summary Box */}
                {submissionResult.data && (
                  <div className="max-w-md mx-auto p-5 rounded-2xl bg-slate-950 border border-slate-800 text-left font-mono text-xs space-y-2 text-slate-300">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                      <span className="text-slate-400 font-bold">Submission Copy</span>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="text-blue-400 hover:text-white flex items-center gap-1"
                      >
                        {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        Copy
                      </button>
                    </div>
                    <div><span className="text-slate-500">Name:</span> {submissionResult.data.name}</div>
                    <div><span className="text-slate-500">Email:</span> {submissionResult.data.email}</div>
                    <div><span className="text-slate-500">Type:</span> {submissionResult.data.projectType}</div>
                    <div><span className="text-slate-500">Budget:</span> <strong className="text-emerald-400">{submissionResult.data.budget}</strong></div>
                    <div><span className="text-slate-500">Timeline:</span> {submissionResult.data.timeline}</div>
                  </div>
                )}

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmissionResult(null);
                      setCurrentStep(1);
                    }}
                    className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                  <a
                    href="#booking"
                    className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors shadow-lg shadow-blue-500/20"
                  >
                    Schedule 15-Min Alignment Call
                  </a>
                </div>
              </div>
            ) : (
              /* Active Form Steps */
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                
                {/* STEP 1: CONTACT DETAILS */}
                {currentStep === 1 && (
                  <div className="space-y-6 animate-in fade-in duration-200">
                    <div className="border-b border-slate-800 pb-3">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <User className="w-5 h-5 text-blue-400" />
                        Step 1: Contact & Organization Details
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">Please provide your contact info so Yaya Victor can reply directly with specs and timeline.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Name */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-300 font-semibold block">
                          Full Name <span className="text-rose-400">*</span>
                        </label>
                        <div className="relative">
                          <input
                            {...register('name')}
                            type="text"
                            placeholder="e.g. Sarah Jenkins"
                            className={`w-full px-4 py-3 rounded-xl bg-slate-950 border ${
                              errors.name ? 'border-rose-500 text-rose-200' : 'border-slate-800 focus:border-blue-500'
                            } text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-colors`}
                          />
                        </div>
                        {errors.name && (
                          <p className="text-xs text-rose-400 flex items-center gap-1 font-mono">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-300 font-semibold block">
                          Email Address <span className="text-rose-400">*</span>
                        </label>
                        <input
                          {...register('email')}
                          type="email"
                          placeholder="e.g. sarah@company.com"
                          className={`w-full px-4 py-3 rounded-xl bg-slate-950 border ${
                            errors.email ? 'border-rose-500 text-rose-200' : 'border-slate-800 focus:border-blue-500'
                          } text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-colors`}
                        />
                        {errors.email && (
                          <p className="text-xs text-rose-400 flex items-center gap-1 font-mono">
                            <AlertCircle className="w-3.5 h-3.5" />
                            {errors.email.message}
                          </p>
                        )}
                      </div>

                      {/* Company */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-300 font-semibold block">
                          Company / Organization
                        </label>
                        <input
                          {...register('company')}
                          type="text"
                          placeholder="e.g. Acme Tech Inc."
                          className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-colors"
                        />
                      </div>

                      {/* Role */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-slate-300 font-semibold block">
                          Your Role / Title
                        </label>
                        <input
                          {...register('role')}
                          type="text"
                          placeholder="e.g. Founder, CTO, Recruiter"
                          className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-blue-500 text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-colors"
                        />
                      </div>

                    </div>
                  </div>
                )}

                {/* STEP 2: PROJECT TYPE */}
                {currentStep === 2 && (
                  <div className="space-y-6 animate-in fade-in duration-200">
                    <div className="border-b border-slate-800 pb-3">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Laptop className="w-5 h-5 text-blue-400" />
                        Step 2: What type of project or role are you hiring for?
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">Select the primary scope for this engagement.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        {
                          type: 'Full-Stack Web App',
                          icon: Laptop,
                          desc: 'SaaS products, web applications, Next.js 14 dashboards, or complete web portals.'
                        },
                        {
                          type: 'Mobile Application (iOS/Android)',
                          icon: Smartphone,
                          desc: 'Cross-platform native iOS & Android apps built with React Native & Expo EAS.'
                        },
                        {
                          type: 'API Design & Microservices',
                          icon: Server,
                          desc: 'High-concurrency Node/Go backends, PostgreSQL databases, and microservices.'
                        },
                        {
                          type: 'Technical Advisory & Architecture',
                          icon: Cpu,
                          desc: 'Code audits, database query refactoring, performance scaling, and tech leadership.'
                        },
                        {
                          type: 'Full-Time Senior/Lead Role',
                          icon: Building,
                          desc: 'Direct hiring inquiry for Principal / Staff / Senior Full-Stack role.'
                        }
                      ].map((item) => {
                        const Icon = item.icon;
                        const isSelected = watchProjectType === item.type;
                        return (
                          <div
                            key={item.type}
                            onClick={() => setValue('projectType', item.type as any)}
                            className={`p-5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                              isSelected
                                ? 'bg-blue-600/15 border-blue-500 text-white shadow-lg shadow-blue-500/10'
                                : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <div className={`p-2.5 rounded-xl ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400'}`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              {isSelected && <CheckCircle2 className="w-5 h-5 text-blue-400" />}
                            </div>
                            <h4 className="font-bold text-sm text-white">{item.type}</h4>
                            <p className="text-xs text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 3: BUDGET & TIMELINE */}
                {currentStep === 3 && (
                  <div className="space-y-8 animate-in fade-in duration-200">
                    
                    {/* Budget Selection */}
                    <div className="space-y-4">
                      <div className="border-b border-slate-800 pb-2">
                        <h3 className="text-base font-bold text-white flex items-center gap-2">
                          <DollarSign className="w-5 h-5 text-emerald-400" />
                          Estimated Budget Range
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">Helps scope the technical roadmap and feature capacity.</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          '$5,000 - $15,000',
                          '$15,000 - $30,000',
                          '$30,000 - $60,000',
                          '$60,000+',
                          'Full-Time Compensation'
                        ].map((b) => {
                          const isSelected = watchBudget === b;
                          return (
                            <div
                              key={b}
                              onClick={() => setValue('budget', b as any)}
                              className={`p-4 rounded-xl border text-center cursor-pointer transition-all ${
                                isSelected
                                  ? 'bg-emerald-500/15 border-emerald-500 text-white shadow-lg shadow-emerald-500/10 font-bold'
                                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                              }`}
                            >
                              <div className="text-xs font-mono">{b}</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Timeline Selection */}
                    <div className="space-y-4">
                      <div className="border-b border-slate-800 pb-2">
                        <h3 className="text-base font-bold text-white flex items-center gap-2">
                          <Clock className="w-5 h-5 text-cyan-400" />
                          Target Completion Timeline
                        </h3>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          'Urgent (< 1 Month)',
                          '1 - 2 Months',
                          '3+ Months',
                          'Flexible / Ongoing'
                        ].map((t) => {
                          const isSelected = watchTimeline === t;
                          return (
                            <div
                              key={t}
                              onClick={() => setValue('timeline', t as any)}
                              className={`p-4 rounded-xl border text-center cursor-pointer transition-all ${
                                isSelected
                                  ? 'bg-cyan-500/15 border-cyan-500 text-white shadow-lg shadow-cyan-500/10 font-bold'
                                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                              }`}
                            >
                              <div className="text-xs font-mono">{t}</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                )}

                {/* STEP 4: PROJECT DETAILS & TECH STACK PREFERENCES */}
                {currentStep === 4 && (
                  <div className="space-y-6 animate-in fade-in duration-200">
                    <div className="border-b border-slate-800 pb-3">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-indigo-400" />
                        Step 4: Project Scope & Specific Requirements
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">Describe the core problem, expected deliverables, or technical specs.</p>
                    </div>

                    {/* Description Textarea */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-slate-300 font-semibold block">
                        Project Description & Goals <span className="text-rose-400">*</span>
                      </label>
                      <textarea
                        {...register('description')}
                        rows={5}
                        placeholder="Detail your project requirements, goals, target audience, or existing tech stack..."
                        className={`w-full p-4 rounded-xl bg-slate-950 border ${
                          errors.description ? 'border-rose-500 text-rose-200' : 'border-slate-800 focus:border-blue-500'
                        } text-sm text-slate-100 placeholder-slate-600 focus:outline-none transition-colors leading-relaxed`}
                      />
                      {errors.description && (
                        <p className="text-xs text-rose-400 flex items-center gap-1 font-mono">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.description.message}
                        </p>
                      )}
                    </div>

                    {/* Tech Preferences Selector */}
                    <div className="space-y-2 pt-2">
                      <label className="text-xs font-mono text-slate-400 font-semibold block">
                        Preferred Technologies (Optional)
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {techOptions.map((tech) => {
                          const isSelected = watchTech.includes(tech);
                          return (
                            <button
                              key={tech}
                              type="button"
                              onClick={() => toggleTech(tech)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                                isSelected
                                  ? 'bg-blue-600/20 border-blue-500 text-blue-300'
                                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                              }`}
                            >
                              {isSelected ? `✓ ${tech}` : `+ ${tech}`}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                )}

                {/* Form Control Buttons Footer */}
                <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-colors flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Previous Step
                    </button>
                  ) : <div />}

                  {currentStep < 4 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2"
                    >
                      Continue to Step {currentStep + 1}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold text-xs shadow-xl shadow-blue-500/25 transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                          Dispatching Inquiry...
                        </>
                      ) : (
                        <>
                          Submit Project Inquiry
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>

              </form>
            )}

          </div>

          {/* Card Footer SLA Note */}
          <div className="bg-slate-950/80 border-t border-slate-800 px-6 py-3 text-center text-xs text-slate-400 font-mono flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Guaranteed 24-Hour Technical Proposal & Scope Feedback</span>
          </div>

        </div>

      </div>
    </section>
  );
};
