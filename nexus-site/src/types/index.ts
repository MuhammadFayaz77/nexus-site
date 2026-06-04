// =============================================================
// Global TypeScript interfaces and types for Nexus website
// =============================================================

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  color: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
  href?: string;
  stats?: {
    label: string;
    value: string;
  }[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: {
    monthly: number;
    annually: number;
  };
  description: string;
  features: {
    label: string;
    included: boolean;
  }[];
  highlighted?: boolean;
  badge?: string;
  cta: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  category: string;
  tags: string[];
  publishedAt: string;
  readingTime: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface Stat {
  label: string;
  value: string;
  prefix?: string;
  suffix?: string;
  description?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  social: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  budget?: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  color?: string;
}

export type Theme = 'light' | 'dark' | 'system';
export type PricingInterval = 'monthly' | 'annually';
export type ProjectCategory = 'all' | 'web' | 'mobile' | 'design' | 'ai';
