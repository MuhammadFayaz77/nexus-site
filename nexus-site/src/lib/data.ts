// =============================================================
// Site content — positioned as senior full-stack engineering
// =============================================================

import type {
  NavItem, Testimonial, Service, Project,
  PricingPlan, BlogPost, FAQItem, Stat, TeamMember, Feature,
} from '@/types';

/** Core stack shown in hero & trust sections */
export const TECH_STACK = [
  'Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Tailwind CSS',
] as const;

// ─── Navigation ───────────────────────────────────────────────
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

// ─── Stats ────────────────────────────────────────────────────
export const STATS: Stat[] = [
  { label: 'Full-Stack Apps Shipped', value: '85', suffix: '+' },
  { label: 'REST APIs in Production', value: '120', suffix: '+' },
  { label: 'Core Web Vitals Pass Rate', value: '98', suffix: '%' },
  { label: 'Years Building End-to-End', value: '8', suffix: '+' },
];

// ─── Features ─────────────────────────────────────────────────
export const FEATURES: Feature[] = [
  {
    id: 'f1',
    icon: 'Layers',
    title: 'End-to-End Architecture',
    description: 'React/Next.js frontends wired to Node.js APIs, databases, and auth — one cohesive system, not disconnected pieces.',
    color: 'from-brand-500 to-violet-600',
  },
  {
    id: 'f2',
    icon: 'Database',
    title: 'Production Data Layer',
    description: 'MongoDB & PostgreSQL schemas, indexing, migrations, and query patterns built for real traffic and long-term scale.',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'f3',
    icon: 'Shield',
    title: 'Auth & Security',
    description: 'JWT, sessions, OAuth, RBAC, rate limiting, and OWASP-minded APIs — secure by design, not bolted on later.',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'f4',
    icon: 'Zap',
    title: 'Performance & SEO',
    description: 'SSR/ISR, image optimization, Core Web Vitals, structured metadata — fast pages that rank and convert.',
    color: 'from-amber-500 to-orange-500  ',
  },
  {
    id: 'f5',
    icon: 'Cloud',
    title: 'Deploy & DevOps',
    description: 'Vercel, Docker, CI/CD, env-based config, and observability so releases are repeatable and rollback-safe.',
    color: 'from-rose-500 to-pink-600',
  },
  {
    id: 'f6',
    icon: 'Code2',
    title: 'Clean, Typed Codebases',
    description: 'TypeScript across the stack, REST contracts, validation, and documentation your team can extend confidently.',
    color: 'from-violet-500 to-purple-700',
  },
];

// ─── Services ─────────────────────────────────────────────────
export const SERVICES: Service[] = [
  {
    id: 's1',
    icon: 'Monitor',
    title: 'Frontend Engineering',
    description: 'Production React & Next.js apps with App Router, Server Components, Tailwind, and accessibility built in.',
    features: ['Next.js 14+', 'React 18', 'TypeScript', 'Tailwind CSS', 'Responsive & a11y'],
    color: 'from-brand-500 to-violet-600',
  },
  {
    id: 's2',
    icon: 'Server',
    title: 'Backend & REST APIs',
    description: 'Scalable Node.js & Express services — validation, error handling, versioning, and API design you can trust.',
    features: ['Node.js / Express', 'REST APIs', 'Webhooks', 'Rate limiting', 'OpenAPI docs'],
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 's3',
    icon: 'Database',
    title: 'Database Design',
    description: 'Data models and queries for MongoDB and PostgreSQL — indexes, relations, and performance under load.',
    features: ['MongoDB', 'PostgreSQL', 'Mongoose / Prisma', 'Migrations', 'Query optimization'],
    color: 'from-emerald-500 to-green-600',
  },
  {
    id: 's4',
    icon: 'Lock',
    title: 'Authentication Systems',
    description: 'Login flows, protected routes, role-based access, and secure sessions — from MVP to enterprise SSO.',
    features: ['JWT / Sessions', 'OAuth 2.0', 'NextAuth', 'RBAC', 'CSRF & cookie security'],
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 's5',
    icon: 'Cloud',
    title: 'Deployment & Scale',
    description: 'Ship to Vercel or cloud VMs with CI/CD, caching, and monitoring — built to handle growth without rewrites.',
    features: ['Vercel / AWS', 'Docker', 'GitHub Actions', 'Redis caching', 'Logging & alerts'],
    color: 'from-rose-500 to-pink-600',
  },
  {
    id: 's6',
    icon: 'Package',
    title: 'Full-Stack Applications',
    description: 'Complete products from UI to database to deployment — one engineer, one architecture, zero handoff gaps.',
    features: ['MVP → Production', 'SaaS dashboards', 'Admin panels', 'E-commerce', 'Real-time features'],
    color: 'from-purple-500 to-indigo-600',
  },
];

// ─── Projects ─────────────────────────────────────────────────
export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Orion Finance Platform',
    description: 'Full-stack analytics SaaS: Next.js dashboard, Express REST API, PostgreSQL ledger, and JWT auth serving institutional clients.',
    category: 'web',
    tags: ['Next.js', 'Express', 'PostgreSQL', 'JWT'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    stats: [{ label: 'API Endpoints', value: '48' }, { label: 'Uptime', value: '99.99%' }],
    href: 'https://cgp-project-7p9u.vercel.app/',
  },
  {
    id: 'p2',
    title: 'Pulse Health Portal',
    description: 'HIPAA-aware patient portal with React Native app, Node API, MongoDB records, and role-based provider access.',
    category: 'mobile',
    tags: ['React Native', 'Node.js', 'MongoDB', 'RBAC'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    stats: [{ label: 'Active Users', value: '1.2M' }, { label: 'API Latency', value: '<80ms' }],
    href:'https://smart-housing-roan.vercel.app/',
   
  },
  {
    id: 'p3',
    title: 'Nexus Admin Dashboard',
    description: 'Internal ops tool: Next.js UI, REST API, PostgreSQL analytics, and real-time notifications via WebSockets.',
    category: 'web',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'WebSockets'],
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80',
    stats: [{ label: 'Dashboards', value: '12' }, { label: 'Data Sources', value: '6' }],
  },
  {
    id: 'p4',
    title: 'Atlas AI API Gateway',
    description: 'Backend platform exposing LLM workflows via Express, rate-limited REST routes, Redis queues, and React admin UI.',
    category: 'ai',
    tags: ['Express', 'Redis', 'LangChain', 'React'],
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
    stats: [{ label: 'Requests / day', value: '2M+' }, { label: 'p99 Latency', value: '120ms' }],
  },
  {
    id: 'p5',
    title: 'Verdant E-Commerce',
    description: 'Headless storefront on Next.js with Stripe, inventory API, MongoDB catalog, and SEO-optimized product pages.',
    category: 'web',
    tags: ['Next.js', 'MongoDB', 'Stripe', 'SSR'],
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    stats: [{ label: 'GMV (Year 1)', value: '$12M' }, { label: 'Lighthouse', value: '96' }],
  },
  {
    id: 'p6',
    title: 'Flare Social API',
    description: 'Social analytics backend with NLP pipelines, Express micro-routes, MongoDB aggregations, and React visualization layer.',
    category: 'ai',
    tags: ['Node.js', 'MongoDB', 'NLP', 'D3.js'],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
    stats: [{ label: 'Posts / day', value: '5M+' }, { label: 'API Version', value: 'v3' }],
  },
];

// ─── Pricing (engagement tiers) ───────────────────────────────
export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'mvp',
    name: 'MVP Build',
    price: { monthly: 3500, annually: 2800 },
    description: 'Launch a production-ready full-stack MVP in weeks — frontend, API, and database included.',
    cta: 'Book Discovery Call',
    features: [
      { label: 'Next.js + React frontend', included: true },
      { label: 'Express REST API', included: true },
      { label: 'MongoDB or PostgreSQL setup', included: true },
      { label: 'Basic auth (email/password)', included: true },
      { label: 'Vercel deployment', included: true },
      { label: 'OAuth / SSO', included: false },
      { label: 'Advanced RBAC', included: false },
      { label: 'CI/CD pipeline', included: false },
      { label: 'Dedicated support SLA', included: false },
      { label: 'Multi-tenant architecture', included: false },
    ],
  },
  {
    id: 'production',
    name: 'Production App',
    price: { monthly: 7500, annually: 6000 },
    description: 'Scale-up tier for teams shipping serious SaaS — auth, performance, and ops done right.',
    cta: 'Start Project',
    highlighted: true,
    badge: 'Most Popular',
    features: [
      { label: 'Everything in MVP Build', included: true },
      { label: 'OAuth 2.0 + session security', included: true },
      { label: 'Role-based access control', included: true },
      { label: 'API versioning & validation', included: true },
      { label: 'Redis caching layer', included: true },
      { label: 'GitHub Actions CI/CD', included: true },
      { label: 'Core Web Vitals optimization', included: true },
      { label: 'Technical SEO setup', included: true },
      { label: 'SSO / SAML', included: false },
      { label: '99.99% SLA', included: false },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Platform',
    price: { monthly: 15000, annually: 12000 },
    description: 'High-scale systems, compliance, and dedicated engineering for mission-critical products.',
    cta: 'Talk to Engineering',
    features: [
      { label: 'Everything in Production App', included: true },
      { label: 'SSO / SAML integration', included: true },
      { label: 'Multi-tenant data isolation', included: true },
      { label: 'Audit logs & compliance hooks', included: true },
      { label: 'Load testing & observability', included: true },
      { label: 'Dedicated full-stack engineer', included: true },
      { label: 'Architecture reviews', included: true },
      { label: '99.99% uptime SLA', included: true },
      { label: 'Postgres + MongoDB hybrid', included: true },
      { label: '24/7 incident response', included: true },
    ],
  },
];

// ─── Blog Posts ───────────────────────────────────────────────
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    slug: 'nextjs-app-router-production-patterns',
    title: 'Next.js App Router: Production Patterns That Scale',
    excerpt: 'Server Components, route handlers, caching, and data fetching strategies we use on every client deployment.',
    category: 'Frontend',
    tags: ['Next.js', 'React', 'SSR'],
    author: { name: 'Marcus Webb', avatar: 'https://i.pravatar.cc/150?img=52', role: 'Senior Full-Stack Engineer' },
    publishedAt: '2025-05-10',
    readingTime: '11 min read',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
  },
  {
    id: 'b2',
    slug: 'designing-rest-apis-node-express',
    title: 'Designing REST APIs with Node.js & Express',
    excerpt: 'Versioning, validation, error contracts, and security middleware — a blueprint for APIs other teams enjoy consuming.',
    category: 'Backend',
    tags: ['Node.js', 'Express', 'REST'],
    author: { name: 'Priya Patel', avatar: 'https://i.pravatar.cc/150?img=49', role: 'Backend Lead' },
    publishedAt: '2025-05-03',
    readingTime: '9 min read',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
  },
  {
    id: 'b3',
    slug: 'mongodb-vs-postgresql-when-to-use',
    title: 'MongoDB vs PostgreSQL: When to Use Which',
    excerpt: 'Schema flexibility vs relational integrity — how we pick the right database for SaaS, marketplaces, and internal tools.',
    category: 'Database',
    tags: ['MongoDB', 'PostgreSQL', 'Architecture'],
    author: { name: 'James Okonkwo', avatar: 'https://i.pravatar.cc/150?img=68', role: 'Full-Stack Architect' },
    publishedAt: '2025-04-25',
    readingTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80',
  },
  {
    id: 'b4',
    slug: 'jwt-sessions-auth-nextjs',
    title: 'JWT vs Sessions: Auth in Next.js Apps',
    excerpt: 'Cookies, httpOnly tokens, refresh flows, and middleware — practical auth patterns for modern full-stack apps.',
    category: 'Security',
    tags: ['Auth', 'JWT', 'Next.js'],
    author: { name: 'Aria Chen', avatar: 'https://i.pravatar.cc/150?img=47', role: 'Full-Stack Developer' },
    publishedAt: '2025-04-18',
    readingTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1563986768608-019da871f9e0?w=800&q=80',
  },
  {
    id: 'b5',
    slug: 'deploying-fullstack-vercel-docker',
    title: 'Deploying Full-Stack Apps: Vercel, Docker & CI/CD',
    excerpt: 'From local dev to production — env secrets, preview deploys, and pipelines that keep frontend and API in sync.',
    category: 'DevOps',
    tags: ['Deployment', 'Docker', 'CI/CD'],
    author: { name: 'Priya Patel', avatar: 'https://i.pravatar.cc/150?img=49', role: 'Platform Engineer' },
    publishedAt: '2025-04-10',
    readingTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
  },
  {
    id: 'b6',
    slug: 'core-web-vitals-fullstack-checklist',
    title: 'Core Web Vitals: A Full-Stack Performance Checklist',
    excerpt: 'What to fix on the server, in the API, and in React — a joint frontend/backend guide to passing CWV audits.',
    category: 'Performance',
    tags: ['Performance', 'SEO', 'Next.js'],
    author: { name: 'Sofia Reyes', avatar: 'https://i.pravatar.cc/150?img=44', role: 'Frontend Engineer' },
    publishedAt: '2025-04-02',
    readingTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  },
];

// ─── Testimonials ─────────────────────────────────────────────
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Mitchell',
    role: 'CTO',
    company: 'Streamline AI',
    avatar: 'https://i.pravatar.cc/150?img=47',
    rating: 5,
    content: 'They shipped our entire stack — Next.js frontend, Express API, and PostgreSQL — in one sprint cycle. Clean TypeScript, solid REST design, and zero drama at launch.',
  },
  {
    id: 't2',
    name: 'David Park',
    role: 'Founder & CEO',
    company: 'Verdant',
    avatar: 'https://i.pravatar.cc/150?img=52',
    rating: 5,
    content: 'Finally a team that speaks both product and infrastructure. Auth, payments, MongoDB catalog, and deployment were all handled end-to-end. We scaled to $12M GMV without a rewrite.',
  },
  {
    id: 't3',
    name: 'Priya Sharma',
    role: 'VP of Engineering',
    company: 'Orion Finance',
    avatar: 'https://i.pravatar.cc/150?img=44',
    rating: 5,
    content: 'Our transaction API handles billions daily. They designed indexes, rate limits, and observability from day one — textbook full-stack engineering.',
  },
  {
    id: 't4',
    name: 'Alex Torres',
    role: 'Product Lead',
    company: 'Pulse Health',
    avatar: 'https://i.pravatar.cc/150?img=68',
    rating: 5,
    content: 'HIPAA-compliant full-stack delivery: secure APIs, encrypted data at rest, and a React Native client users love. They know backend security as well as UI polish.',
  },
];

// ─── Team ─────────────────────────────────────────────────────
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'm1',
    name: 'Aria Chen',
    role: 'Lead Full-Stack Developer',
    bio: 'Next.js, React, Node.js & Express. Ships production SaaS from database schema to deployed UI.',
    avatar: 'https://i.pravatar.cc/300?img=47',
    social: { twitter: '#', linkedin: '#', github: '#' },
  },
  {
    id: 'm2',
    name: 'Marcus Webb',
    role: 'Senior Full-Stack Engineer',
    bio: 'Specializes in scalable REST APIs, PostgreSQL, and Next.js performance. Ex-fintech platform engineer.',
    avatar: 'https://i.pravatar.cc/300?img=52',
    social: { twitter: '#', linkedin: '#', github: '#' },
  },
  {
    id: 'm3',
    name: 'Sofia Reyes',
    role: 'Frontend & UI Engineer',
    bio: 'React, TypeScript, Tailwind CSS, and accessibility. Turns complex dashboards into fast, intuitive interfaces.',
    avatar: 'https://i.pravatar.cc/300?img=44',
    social: { twitter: '#', linkedin: '#' },
  },
  {
    id: 'm4',
    name: 'James Okonkwo',
    role: 'Backend & Database Architect',
    bio: 'MongoDB, PostgreSQL, Redis, and Express. Designs data layers that stay fast as your user base grows.',
    avatar: 'https://i.pravatar.cc/300?img=68',
    social: { linkedin: '#', github: '#' },
  },
];

// ─── FAQ ──────────────────────────────────────────────────────
export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'What tech stack do you work with?',
    answer: 'Our core stack is Next.js, React, TypeScript, Tailwind CSS, Node.js, Express.js, REST APIs, MongoDB, and PostgreSQL — plus auth (JWT/OAuth), Redis, and deployment on Vercel or cloud. We pick tools based on your product, not trends.',
    category: 'general',
  },
  {
    id: 'faq2',
    question: 'Do you build both frontend and backend?',
    answer: 'Yes — that is our specialty. One team owns the UI, API, database, authentication, and deployment so nothing falls through the cracks between "design handoff" and "backend later."',
    category: 'general',
  },
  {
    id: 'faq3',
    question: 'How long does a typical full-stack project take?',
    answer: 'An MVP (frontend + API + DB + basic auth) is often 6–10 weeks. Production apps with OAuth, RBAC, CI/CD, and performance work run 12–20 weeks. We scope honestly after a discovery call.',
    category: 'process',
  },
  {
    id: 'faq4',
    question: 'Can you work with our existing codebase?',
    answer: 'Absolutely. We audit React/Next.js frontends, Node APIs, and database schemas, then extend or refactor with minimal disruption. We document APIs and follow your conventions where they make sense.',
    category: 'process',
  },
  {
    id: 'faq5',
    question: 'How do you handle authentication and security?',
    answer: 'We implement industry-standard patterns: httpOnly cookies or JWT with refresh, bcrypt/argon2 hashing, CORS, rate limiting, input validation, and RBAC. Enterprise engagements add SSO/SAML and audit logging.',
    category: 'security',
  },
  {
    id: 'faq6',
    question: 'What is included in the Production App tier?',
    answer: 'Full-stack delivery with OAuth, RBAC, API versioning, Redis caching, GitHub Actions CI/CD, and Core Web Vitals / SEO optimization — everything needed to run a serious SaaS in production.',
    category: 'pricing',
  },
  {
    id: 'faq7',
    question: 'Do you provide post-launch support?',
    answer: 'Every project includes 30 days of post-launch fixes. Ongoing retainers cover feature work, dependency updates, monitoring, and scaling support for your API and database.',
    category: 'support',
  },
  {
    id: 'faq8',
    question: 'Who owns the code and IP?',
    answer: 'You own 100% of frontend, backend, database migrations, and deployment configs upon final payment. We sign NDAs and can align with enterprise IP requirements.',
    category: 'legal',
  },
];
