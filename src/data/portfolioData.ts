import { Project, TechItem, Testimonial, FeatureOption } from '../types/inquiry';

export const HERO_DATA = {
  name: "Yaya Victor | Emirate Devs",
  title: "Full-Stack Software Engineer & Mobile Specialist",
  headline: "I design, build, and scale world-class web & mobile applications.",
  subheadline: "Hi, I'm Yaya Victor — Full-Stack Software Engineer specializing in high-performance Web apps, React Native mobile solutions, scalable cloud APIs, and enterprise software architecture for ambitious teams worldwide.",
  availability: "🟢 Available for Q3/Q4 Projects & Technical Advisory",
  stats: [
    { label: "Years Experience", value: "10+" },
    { label: "Production Apps Deployed", value: "50+" },
    { label: "System Availability SLA", value: "99.99%" },
    { label: "Client Value Generated", value: "$25M+" }
  ],
  terminalSnippet: `// Yaya Victor - Emirate Devs Engineering Configuration
const yayaVictor = {
  engineer: "Yaya Victor",
  brand: "Emirate Devs",
  specialties: ["TypeScript", "Next.js", "React Native", "Node.js", "PostgreSQL", "Supabase", "Go"],
  architectureLevel: "Distributed & Edge Native",
  codeQuality: "Strict CI/CD, 95%+ Test Coverage, Zero-Downtime Deployments",
  status: "Accepting select high-impact client projects & technical advisory roles."
};

await yayaVictor.deployToProduction({ optimizeFor: "Performance & Conversion" });`
};

export const TECH_STACK: TechItem[] = [
  // FRONTEND LAYER
  {
    name: "Next.js 14+",
    layer: "frontend",
    badge: "App Router / SSR",
    iconName: "Globe",
    experienceYears: 6,
    description: "Production App Router, Server Actions, Edge Rendering, and streaming SSR for sub-second page loads.",
    highlights: ["Server Actions & PPR", "Static & Dynamic Caching", "SEO & Core Web Vitals Optimization"],
    projectsCount: 18,
    featured: true
  },
  {
    name: "React 19 & TypeScript",
    layer: "frontend",
    badge: "Core UI Engine",
    iconName: "Code2",
    experienceYears: 8,
    description: "Strict end-to-end type safety, custom state machines, reactive hooks, and component system design.",
    highlights: ["Strict Type Inference", "Zero runtime type leaks", "Complex UI state architecture"],
    projectsCount: 28,
    featured: true
  },
  {
    name: "React Native & Expo",
    layer: "frontend",
    badge: "Cross-Platform Mobile",
    iconName: "Smartphone",
    experienceYears: 5,
    description: "Cross-platform iOS and Android native apps built with Expo EAS, native reanimated graphics, and offline sync.",
    highlights: ["Native Reanimated 3 UI", "Offline-First SQLite Cache", "App Store & Play Store CI Pipelines"],
    projectsCount: 10,
    featured: true
  },
  {
    name: "Tailwind CSS & Motion",
    layer: "frontend",
    badge: "Design Systems",
    iconName: "Palette",
    experienceYears: 6,
    description: "Utility-first design tokens, dark mode systems, accessible Radix/Shadcn components, and Framer Motion micro-interactions.",
    highlights: ["Custom Design Tokens", "60fps Hardware Acceleration", "WCAG AA Accessibility Compliant"],
    projectsCount: 25,
    featured: true
  },

  // BACKEND & APIS LAYER
  {
    name: "Node.js & Express",
    layer: "backend",
    badge: "API Runtime",
    iconName: "Server",
    experienceYears: 8,
    description: "High-throughput asynchronous web servers, custom middleware, rate-limiting, and RESTful service architectures.",
    highlights: ["High Concurrency Event Loop", "JWT & OAuth2 Protocols", "Custom Express Middleware Frameworks"],
    projectsCount: 26,
    featured: true
  },
  {
    name: "Go (Golang) & gRPC",
    layer: "backend",
    badge: "Microservices",
    iconName: "Zap",
    experienceYears: 4,
    description: "Blazing fast microservices, concurrent goroutine worker pools, gRPC binary protocols, and low-latency message streaming.",
    highlights: ["Sub-millisecond API Latency", "Concurrent Worker Queues", "ProtoBuf Schema Enforcement"],
    projectsCount: 8,
    featured: true
  },
  {
    name: "Python & FastAPIs",
    layer: "backend",
    badge: "AI & Data Pipelines",
    iconName: "Cpu",
    experienceYears: 5,
    description: "Asynchronous Python web services, LLM integration pipelines (Gemini/OpenAI), vector indexing, and data processing.",
    highlights: ["Async Pydantic Schema Validation", "LangChain & Gemini SDKs", "Vector Embedding Search"],
    projectsCount: 12,
    featured: false
  },
  {
    name: "GraphQL & WebSockets",
    layer: "backend",
    badge: "Realtime Protocols",
    iconName: "Activity",
    experienceYears: 5,
    description: "Real-time subscriptions, state synchronization over WebSockets, and federated GraphQL schemas.",
    highlights: ["Sub-50ms WebSocket Broadcasts", "Apollo Server & Federation", "Real-time Multi-user Collaboration"],
    projectsCount: 14,
    featured: false
  },

  // DATABASES & CLOUD LAYER
  {
    name: "PostgreSQL & Prisma/Drizzle",
    layer: "database",
    badge: "Relational DB",
    iconName: "Database",
    experienceYears: 7,
    description: "Complex ACID relational databases, index optimization, JSONB document store query optimization, and Drizzle ORM.",
    highlights: ["Complex Join & Index Tuning", "Connection Pooling (PgBouncer)", "Automated Schema Migrations"],
    projectsCount: 22,
    featured: true
  },
  {
    name: "MongoDB & Redis",
    layer: "database",
    badge: "NoSQL & Caching",
    iconName: "Layers",
    experienceYears: 6,
    description: "High-velocity caching with Redis, pub/sub queues, rate limiters, and MongoDB flexible document schemas.",
    highlights: ["Sub-millisecond In-Memory Caching", "Rate-Limiting Queues", "Distributed Session Persistence"],
    projectsCount: 20,
    featured: true
  },
  {
    name: "Docker & Kubernetes",
    layer: "database",
    badge: "Containerization",
    iconName: "Box",
    experienceYears: 5,
    description: "Multi-stage Docker builds, docker-compose orchestration, and deployment setups.",
    highlights: ["Optimized Lightweight Images", "Environment Parity", "Zero-downtime Rollouts"],
    projectsCount: 16,
    featured: false
  },
  {
    name: "Vercel, AWS & Cloud Run",
    layer: "database",
    badge: "Cloud & DevOps",
    iconName: "Cloud",
    experienceYears: 7,
    description: "Edge network CDN deployments, Serverless Lambdas, AWS S3 asset delivery, and Cloud Run container scaling.",
    highlights: ["Automated GitHub Actions CI/CD", "Infrastructure as Code", "Global Anycast CDN Acceleration"],
    projectsCount: 30,
    featured: true
  }
];

export const PROJECTS: Project[] = [
  {
    id: "nexus-analytics",
    title: "NexusPulse - Real-time SaaS Telemetry Platform",
    subtitle: "Enterprise full-stack telemetry engine processing 5M+ daily events with sub-100ms dashboard refreshes.",
    category: "Full-Stack Web",
    image: "https://picsum.photos/seed/nexuspulse/800/500",
    demoUrl: "https://example.com/demo/nexuspulse",
    githubUrl: "https://github.com/example/nexuspulse-platform",
    tags: ["Next.js 14", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Tailwind CSS", "Recharts"],
    problem: "Existing analytics setup crashed under sudden traffic spikes and had a 12-second query lag during peak hours, losing critical conversion tracking.",
    solution: "Engineered a distributed event ingestion pipeline with Express/Redis queues and a Next.js App Router streaming dashboard using WebSockets and PostgreSQL JSONB indexes.",
    architecture: [
      "Next.js App Router with Server Components for static shell load",
      "Redis Stream Queue buffer handling 3,000 requests/sec peak",
      "PostgreSQL partitioned tables for timeseries event aggregation",
      "Tailwind CSS + Recharts hardware-accelerated charting canvas"
    ],
    results: [
      "Reduced dashboard latency from 12s to 85ms",
      "Scaled to 5,000,000+ daily events without data drop",
      "Saved client $4,200/month in cloud infrastructure costs"
    ],
    metrics: [
      { label: "Query Latency Reduction", value: "93%", trend: "down" },
      { label: "Daily Ingested Events", value: "5.2M+", trend: "up" },
      { label: "Uptime SLA", value: "99.99%", trend: "up" }
    ],
    featured: true,
    codeSnippet: {
      filename: "lib/telemetry/ingestQueue.ts",
      language: "typescript",
      code: `import Redis from 'ioredis';
import { db } from '../db';

const redis = new Redis(process.env.REDIS_URL!);

export async function ingestEventBatch(events: Array<{ userId: string; event: string; timestamp: number }>) {
  const pipeline = redis.pipeline();
  events.forEach(ev => pipeline.xadd('telemetry_stream', '*', 'data', JSON.stringify(ev)));
  
  await pipeline.exec();
  return { status: 'queued', count: events.length };
}`
    }
  },
  {
    id: "stride-fitness",
    title: "StrideSync - Cross-Platform Fitness & GPS Tracker",
    subtitle: "Native React Native & Expo mobile application with offline-first GPS route mapping and health sync.",
    category: "Mobile Apps",
    image: "https://picsum.photos/seed/stridesync/800/500",
    demoUrl: "https://example.com/demo/stridesync",
    githubUrl: "https://github.com/example/stridesync-mobile",
    tags: ["React Native", "Expo EAS", "TypeScript", "SQLite", "Node.js", "Google Maps API", "Apple HealthKit"],
    problem: "Runners lost route tracking data whenever moving through poor cell coverage zones, causing high user churn and negative store reviews.",
    solution: "Built a background GPS tracking engine using React Native Native Modules, local SQLite store, and automatic delta reconciliation once connectivity restores.",
    architecture: [
      "React Native Reanimated 3 for 60fps workout tracking UI",
      "SQLite local storage with vector route path geometry compression",
      "Google Maps Platform SDK with vector overlay routing",
      "Background Fetch API for passive step & heart-rate sync"
    ],
    results: [
      "Achieved 100% data preservation during offline workouts",
      "4.8 Stars on Apple App Store & Google Play across 25,000 downloads",
      "Reduced background battery consumption by 38%"
    ],
    metrics: [
      { label: "App Store Rating", value: "4.8 ★", trend: "up" },
      { label: "Offline Sync Reliability", value: "100%", trend: "up" },
      { label: "Active Mobile Users", value: "28,000+", trend: "up" }
    ],
    featured: true,
    codeSnippet: {
      filename: "services/locationTracker.native.ts",
      language: "typescript",
      code: `import * as Location from 'expo-location';
import { saveLocalWaypoint } from '../db/localSqlite';

export async function startBackgroundRouteTracking(workoutId: string) {
  await Location.startLocationUpdatesAsync('BACKGROUND_LOCATION_TASK', {
    accuracy: Location.Accuracy.Highest,
    distanceInterval: 5, // meters
    deferredUpdatesInterval: 3000,
    showsBackgroundLocationIndicator: true,
  });
}`
    }
  },
  {
    id: "vault-fintech-api",
    title: "VaultPay - High-Concurrency Financial API Gateway",
    subtitle: "Secure API gateway processing multi-currency payouts, webhooks, and PCI-DSS compliant tokenization.",
    category: "APIs & Backend",
    image: "https://picsum.photos/seed/vaultpay/800/500",
    demoUrl: "https://example.com/demo/vaultpay",
    githubUrl: "https://github.com/example/vaultpay-gateway",
    tags: ["Node.js", "Express", "Go", "PostgreSQL", "Redis", "Docker", "Stripe API", "Zod"],
    problem: "Client's monolithic payment handler suffered from race conditions under flash sales, leading to duplicate transaction charges.",
    solution: "Architected a dedicated Go microservice with Redis distributed locks (Redlock) and idempotency key verification headers on Express middleware.",
    architecture: [
      "Idempotent API Middleware verifying SHA-256 request signatures",
      "Redis Redlock algorithm preventing concurrent debit double-spending",
      "PostgreSQL row-level locking for atomic ledger balance updates",
      "Dockerized microservice deployment with automated automated unit & integration tests"
    ],
    results: [
      "Zero duplicate transaction bugs reported after deployment",
      "Processed over $4.5M in monthly transaction volume securely",
      "Passed third-party PCI-DSS Level 1 compliance audit on first pass"
    ],
    metrics: [
      { label: "Transaction Idempotency", value: "100%", trend: "up" },
      { label: "Monthly Volume Handled", value: "$4.5M+", trend: "up" },
      { label: "API Response Time", value: "42ms", trend: "down" }
    ],
    featured: true,
    codeSnippet: {
      filename: "middleware/idempotency.ts",
      language: "typescript",
      code: `import { Request, Response, NextFunction } from 'express';
import { redisClient } from '../config/redis';

export async function verifyIdempotency(req: Request, res: Response, next: NextFunction) {
  const idempotencyKey = req.headers['x-idempotency-key'] as string;
  if (!idempotencyKey) return next();

  const cachedResponse = await redisClient.get(\`idempotency:\${idempotencyKey}\`);
  if (cachedResponse) {
    return res.status(200).json(JSON.parse(cachedResponse));
  }
  next();
}`
    }
  },
  {
    id: "omni-ai-copilot",
    title: "OmniDoc AI - Multimodal Workspace & Document Intelligence",
    subtitle: "Full-stack AI workspace app that parses PDF contracts, extracts tabular data, and provides grounded Q&A.",
    category: "Full-Stack Web",
    image: "https://picsum.photos/seed/omnidoc/800/500",
    demoUrl: "https://example.com/demo/omnidoc",
    githubUrl: "https://github.com/example/omnidoc-ai",
    tags: ["Next.js 14", "Gemini API", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Vector DB"],
    problem: "Legal and operations teams wasted 15+ hours weekly manually extracting data points from 100+ page vendor contracts.",
    solution: "Designed a Next.js application leveraging Gemini API multimodal extraction with real-time streaming response UI and vector semantic search.",
    architecture: [
      "Gemini 2.5 Flash API integration via server-side API proxy routes",
      "Streaming server response chunks via ReadableStream to UI",
      "PostgreSQL pgvector extension for chunked document embeddings",
      "Shadcn UI + Motion clean dark interface with interactive PDF viewer"
    ],
    results: [
      "Reduced contract review time from 2.5 hours to under 3 minutes per document",
      "Adopted by 4 Enterprise law firms within first 60 days of launch",
      "99.2% accuracy on structured table extraction benchmarks"
    ],
    metrics: [
      { label: "Time Saved / Doc", value: "98%", trend: "up" },
      { label: "Extraction Accuracy", value: "99.2%", trend: "up" },
      { label: "Streaming TTFB", value: "120ms", trend: "down" }
    ],
    featured: false,
    codeSnippet: {
      filename: "api/ai/analyzeDocument.ts",
      language: "typescript",
      code: `import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeContract(pdfBuffer: Buffer, prompt: string) {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [
      { inlineData: { mimeType: 'application/pdf', data: pdfBuffer.toString('base64') } },
      { text: prompt }
    ]
  });
  return response.text;
}`
    }
  },
  {
    id: "fleet-mobile-app",
    title: "LogiRoute - Driver & Logistics Mobile Fleet App",
    subtitle: "Turn-by-turn route optimization app for logistics fleets with barcode scanning and proof-of-delivery.",
    category: "Mobile Apps",
    image: "https://picsum.photos/seed/logiroute/800/500",
    demoUrl: "https://example.com/demo/logiroute",
    githubUrl: "https://github.com/example/logiroute-mobile",
    tags: ["React Native", "Expo Camera", "TypeScript", "Node.js", "WebSockets", "Tailwind Nativewind"],
    problem: "Delivery drivers suffered from inefficient route order resulting in high fuel costs and missed delivery time windows.",
    solution: "Engineered a React Native mobile application with real-time route optimization, instant barcode scanning, and electronic signature capture.",
    architecture: [
      "Camera API integration with fast 60fps barcode decoding",
      "WebSocket connection streaming real-time driver GPS to dispatcher web dashboard",
      "Native canvas signature pad capturing digital proof-of-delivery",
      "Offline delivery queue auto-submitting on network reconnection"
    ],
    results: [
      "Reduced average delivery route fuel consumption by 22%",
      "Increased driver daily completion throughput by 3.5 deliveries/day",
      "Zero lost delivery signatures in 6 months of daily fleet operations"
    ],
    metrics: [
      { label: "Fuel Cost Savings", value: "22%", trend: "down" },
      { label: "Daily Route Yield", value: "+3.5 Stops", trend: "up" },
      { label: "Daily Driver Active App Use", value: "1,200+", trend: "up" }
    ],
    featured: false
  },
  {
    id: "edge-auth-microservice",
    title: "AuthSentinel - High-Speed OAuth2 & Session Microservice",
    subtitle: "Standalone authentication and session authorization service handling multi-tenant RBAC and token refresh.",
    category: "APIs & Backend",
    image: "https://picsum.photos/seed/authsentinel/800/500",
    demoUrl: "https://example.com/demo/authsentinel",
    githubUrl: "https://github.com/example/authsentinel-service",
    tags: ["Node.js", "Express", "TypeScript", "Redis", "JWT", "PostgreSQL", "Docker"],
    problem: "Centralized login bottlenecked microservice requests causing cascading 504 gateway timeouts during auth bursts.",
    solution: "Built a stateless JWT + Redis sliding session token service with asymmetric key rotation and distributed rate limiting.",
    architecture: [
      "RS256 JWT key-pair verification cached in memory for sub-1ms checks",
      "Redis sliding window rate-limiter guarding against brute-force credential stuffing",
      "Multi-tenant Role Based Access Control (RBAC) middleware",
      "Dockerized container image size reduced to under 45MB"
    ],
    results: [
      "Handled 15,000 authentication checks/second in benchmark load tests",
      "Cut auth processing CPU overhead by 70%",
      "Eliminated login cascading failure risks across 8 downstream services"
    ],
    metrics: [
      { label: "Auth Check Latency", value: "< 2ms", trend: "down" },
      { label: "Throughput Capacity", value: "15k req/s", trend: "up" },
      { label: "Docker Image Size", value: "42 MB", trend: "down" }
    ],
    featured: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Marcus Vance",
    role: "Co-Founder & CTO",
    company: "NexusPulse SaaS",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    content: "Yaya completely transformed our core telemetry platform. He stepped in when our database was buckling, refactored our architecture into Next.js and Redis, and reduced query latency by 93%. His grasp of full-stack engineering is exceptional.",
    metricsResult: "93% Latency Drop & $4.2k/mo Saved",
    rating: 5
  },
  {
    id: "t2",
    name: "Elena Rostova",
    role: "VP of Product",
    company: "Stride Health Tech",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200",
    content: "Yaya delivered our iOS & Android React Native app on time and under budget. The offline GPS tracking engine he engineered is rock solid—our users routinely compliment the app's performance in remote trail areas.",
    metricsResult: "4.8 ★ App Store Rating across 28k Users",
    rating: 5
  },
  {
    id: "t3",
    name: "David Chen",
    role: "Head of Engineering",
    company: "VaultPay Global",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    content: "When handling high-concurrency payment APIs, you can't afford race conditions or missed webhooks. Yaya's backend architecture for VaultPay handled over $4.5M in monthly transactions flawlessly.",
    metricsResult: "Zero Duplicate Charge Incidents in 12 Months",
    rating: 5
  }
];

export const ESTIMATOR_FEATURES: FeatureOption[] = [
  { id: "f-auth", name: "User Auth & Roles (OAuth, JWT, RBAC)", category: "auth", estimatedHours: 12, estimatedCost: 1500, description: "Secure multi-tenant authentication, social login, role permissions." },
  { id: "f-stripe", name: "Stripe Subscriptions & Checkout", category: "integration", estimatedHours: 16, estimatedCost: 2000, description: "Payment processing, recurring plans, customer portal, webhooks." },
  { id: "f-api", name: "Custom REST/GraphQL API Backend", category: "backend", estimatedHours: 24, estimatedCost: 3000, description: "Scalable Node.js / Express or Go service with PostgreSQL." },
  { id: "f-mobile", name: "Cross-Platform Mobile App (iOS + Android)", category: "platform", estimatedHours: 36, estimatedCost: 4500, description: "React Native / Expo app with native feel and device features." },
  { id: "f-ai", name: "Gemini / AI Feature Integration", category: "integration", estimatedHours: 20, estimatedCost: 2500, description: "Multimodal AI parsing, automated summary, streaming Q&A." },
  { id: "f-realtime", name: "Real-time WebSockets & Notifications", category: "backend", estimatedHours: 18, estimatedCost: 2200, description: "Live chat, collaborative state, push notifications." },
  { id: "f-admin", name: "Admin Dashboard & Analytics", category: "ui", estimatedHours: 20, estimatedCost: 2500, description: "Metric charts, user management, audit logs, data export." }
];

export const FAQ_ITEMS = [
  {
    q: "What is your typical project engagement structure?",
    a: "I offer full end-to-end development (fixed milestone or hourly retainer), technical architecture advisory, and code audits. Every project begins with a 15-minute alignment call, followed by a scoping document with clear milestones, architecture diagrams, and firm delivery dates."
  },
  {
    q: "Can you take an existing codebase and scale or refactor it?",
    a: "Yes! A significant portion of my work involves auditing, refactoring, and scaling existing Node.js, React, or Next.js codebases that suffer from technical debt, slow performance, or database bottlenecks."
  },
  {
    q: "How do you handle project communication and updates?",
    a: "Clear, transparent communication is key. I provide weekly video loom walk-throughs, continuous staging deployment links where you can test live progress, and direct Slack/Discord access during working hours."
  },
  {
    q: "Do you offer post-launch support and maintenance?",
    a: "Absoltely. All major projects include 30 days of post-launch bug warranty and monitoring setup. Ongoing maintenance retainers are also available for system updates, scaling, and feature expansions."
  }
];
