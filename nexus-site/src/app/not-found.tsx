'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search, Zap } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home',      href: '/' },
  { label: 'Services',  href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing',   href: '/pricing' },
  { label: 'Blog',      href: '/blog' },
  { label: 'Contact',   href: '/contact' },
];

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Ambient orbs */}
      <div className="glow-orb w-96 h-96 bg-brand-600 top-0 left-1/4 opacity-20" />
      <div className="glow-orb w-64 h-64 bg-violet-600 bottom-0 right-1/4 opacity-15" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(var(--fg) 1px, transparent 1px), linear-gradient(90deg, var(--fg) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="container-wide relative z-10 text-center py-20">

        {/* Animated 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
          className="relative inline-block mb-8"
        >
          {/* Big number */}
          <span
            className="text-[160px] sm:text-[220px] font-display font-bold leading-none select-none"
            style={{
              background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.08) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
            }}
          >
            404
          </span>

          {/* Floating icon in the middle */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center shadow-glow">
              <Search className="w-9 h-9 text-white" strokeWidth={1.5} />
            </div>
          </motion.div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="section-label mx-auto w-fit mb-4">
            <Zap className="w-3 h-3" /> Page Not Found
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-[var(--fg)] mb-4">
            Oops! This page took a wrong turn.
          </h1>
          <p className="text-[var(--fg-muted)] max-w-md mx-auto mb-10 leading-relaxed">
            The page you're looking for doesn't exist, was moved, or was abducted by aliens.
            Let's get you back on track.
          </p>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <Link href="/" className="btn-primary py-3.5 px-8">
            <Home className="w-4 h-4" /> Go Home
          </Link>
          <button onClick={() => history.back()} className="btn-secondary py-3.5 px-8">
            <ArrowLeft className="w-4 h-4" /> Go Back
          </button>
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-xs text-[var(--fg-muted)] uppercase tracking-widest mb-5 font-medium">
            Or explore these pages
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-xl glass border border-[var(--border)] text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-brand-500/30 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
