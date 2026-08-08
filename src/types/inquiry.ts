import { z } from 'zod';

// Zod Validation Schema for Multi-Step Inquiry Form
export const inquirySchema = z.object({
  // Step 1: Contact Details
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  role: z.string().optional(),
  phone: z.string().optional(),

  // Step 2: Project Scope & Type
  projectType: z.enum([
    'Full-Stack Web App',
    'Mobile Application (iOS/Android)',
    'API Design & Microservices',
    'Technical Advisory & Architecture',
    'Full-Time Senior/Lead Role'
  ], {
    message: 'Please select a project type',
  }),
  projectTitle: z.string().optional(),

  // Step 3: Budget & Timeline
  budget: z.enum([
    '$5,000 - $15,000',
    '$15,000 - $30,000',
    '$30,000 - $60,000',
    '$60,000+',
    'Full-Time Compensation'
  ], {
    message: 'Please select an estimated budget range',
  }),
  timeline: z.enum([
    'Urgent (< 1 Month)',
    '1 - 2 Months',
    '3+ Months',
    'Flexible / Ongoing'
  ], {
    message: 'Please select a target timeline',
  }),

  // Step 4: Details & Specs
  description: z.string().min(15, 'Please provide a project description (at least 15 characters)'),
  preferredTech: z.array(z.string()).optional(),
  existingCodebase: z.enum(['No, starting from scratch', 'Yes, existing app needing refactor/scaling', 'Partial specs ready']).optional(),
});

export type InquiryFormData = z.infer<typeof inquirySchema>;

// Project Showcase Interfaces
export type ProjectCategory = 'All' | 'Full-Stack Web' | 'Mobile Apps' | 'APIs & Backend';

export interface ProjectMetric {
  label: string;
  value: string;
  trend?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Full-Stack Web' | 'Mobile Apps' | 'APIs & Backend';
  image: string;
  demoUrl: string;
  githubUrl: string;
  tags: string[];
  problem: string;
  solution: string;
  architecture: string[];
  results: string[];
  metrics: ProjectMetric[];
  featured?: boolean;
  architectureDiagramUrl?: string;
  codeSnippet?: {
    filename: string;
    language: string;
    code: string;
  };
}

// Tech Stack Categories
export type StackLayer = 'frontend' | 'backend' | 'database';

export interface TechItem {
  name: string;
  layer: StackLayer;
  badge: string;
  iconName: string;
  experienceYears: number;
  description: string;
  highlights: string[];
  projectsCount: number;
  featured?: boolean;
}

// Project Scope Estimator Types
export interface FeatureOption {
  id: string;
  name: string;
  category: 'auth' | 'backend' | 'ui' | 'integration' | 'platform';
  estimatedHours: number;
  estimatedCost: number;
  description: string;
}

// Booking Time Slot
export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  metricsResult: string;
  rating: number;
}
