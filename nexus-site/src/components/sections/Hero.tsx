'use client';

// =============================================================
// Hero section with animated gradient, floating cards, CTA
// =============================================================

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Play, Code2, Database, Server, Zap } from 'lucide-react';
import { TECH_STACK } from '@/lib/data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

// Floating badge cards shown around hero
const FLOAT_CARDS = [
  {
    id: 1,
    icon: Code2,
    label: 'Stack',
    value: 'Next.js + Node',
    color: 'from-brand-500 to-violet-600',
    position: 'left-[2%] top-[30%] md:left-[5%]',
    delay: 0,
  },
  {
    id: 2,
    icon: Server,
    label: 'REST APIs',
    value: '120+ live',
    color: 'from-cyan-500 to-blue-600',
    position: 'right-[2%] top-[25%] md:right-[5%]',
    delay: 0.15,
  },
  {
    id: 3,
    icon: Database,
    label: 'Databases',
    value: 'Mongo + Postgres',
    color: 'from-emerald-500 to-teal-600',
    position: 'left-[3%] bottom-[15%] md:left-[8%]',
    delay: 0.3,
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* ── Background elements ── */}
      <div className="absolute inset-0 bg-gradient-mesh-dark dark:opacity-100 opacity-30 pointer-events-none" />

      {/* Radial glow orbs */}
      <div className="glow-orb w-[600px] h-[600px] bg-brand-600 -top-32 left-1/2 -translate-x-1/2 opacity-20" />
      <div className="glow-orb w-[400px] h-[400px] bg-violet-600 top-1/3 -left-32 opacity-15" />
      <div className="glow-orb w-[300px] h-[300px] bg-cyan-500 bottom-0 right-0 opacity-10" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(var(--fg) 1px, transparent 1px), linear-gradient(90deg, var(--fg) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Floating cards — hidden on small screens */}
      {FLOAT_CARDS.map((card) => (
        <motion.div
          key={card.id}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: card.delay + 1, duration: 0.5 }}
          className={`absolute hidden lg:flex items-center gap-3 glass px-4 py-3 rounded-2xl shadow-glass border border-[var(--border)] z-10 ${card.position}`}
          style={{ animation: `float ${5 + card.id}s ease-in-out infinite ${card.delay}s` }}
        >
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center flex-shrink-0`}>
            <card.icon className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-[10px] text-[var(--fg-muted)] font-medium">{card.label}</p>
            <p className="text-sm font-display font-bold text-[var(--fg)]">{card.value}</p>
          </div>
        </motion.div>
      ))}

      {/* ── Content ── */}
      <div className="container-wide relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Label pill */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="inline-flex items-center gap-2 badge-brand mb-6"
          >
            <Zap className="w-3 h-3" />
            <span>Senior full-stack — frontend to database to deploy</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={0.15}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.05] mb-6 text-balance"
          >
            
            Full-stack apps{' '}
            <span className="gradient-text">built to ship</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            custom={0.3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-lg sm:text-xl text-[var(--fg-muted)] mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Next.js, React, Node.js, Express, REST APIs, MongoDB & PostgreSQL —
            production-ready products from UI through auth, APIs, and deployment.
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={0.45}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link href="/contact" className="btn-primary py-3.5 px-8 text-base shadow-glow">
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/portfolio" className="btn-secondary py-3.5 px-8 text-base group">
              <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center group-hover:bg-brand-500/30 transition-colors">
                <Play className="w-3 h-3 text-brand-400 ml-0.5" fill="currentColor" />
              </div>
              See Our Work
            </Link>
          </motion.div>

          {/* Trust logos */}
          <motion.div
            custom={0.6}
            initial="hidden"
            animate="show"
            variants={fadeUp}
          >
            <p className="text-xs font-medium text-[var(--fg-muted)] uppercase tracking-widest mb-5">
              Core technologies we ship with
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 opacity-50 hover:opacity-70 transition-opacity">
              {TECH_STACK.map((name) => (
                <span key={name} className="font-display font-semibold text-sm sm:text-base text-[var(--fg)]">
                  {name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 rounded-full border border-[var(--border)] flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-brand-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
