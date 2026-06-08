'use client';

// =============================================================
// Features grid section with animated cards
// =============================================================

import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FEATURES } from '@/lib/data';
import type { Feature } from '@/types';

function resolveLucideIcon(name: string): LucideIcon {
  const map = Icons as unknown as Record<string, LucideIcon | undefined>;
  return map[name] ?? Icons.Zap;
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const Icon = resolveLucideIcon(feature.icon);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className="card-hover gradient-border group"
    >
      {/* Icon */}
      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 shadow-glow-sm group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-5 h-5 text-white" strokeWidth={2} />
      </div>

      <h3 className="font-display font-bold text-lg text-[var(--fg)] mb-3">
        {feature.title}
      </h3>
      <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
        {feature.description}
      </p>
    </motion.div>
  );
}

export default function Features() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section className="section">
      <div className="container-wide">
        {/* Section header */}
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-label mx-auto w-fit"
          >
            <Icons.Sparkles className="w-3 h-3" />
            Full-Stack Expertise
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-title mt-3 mb-4"
          >
            One developer,{' '}
            <span className="gradient-text">entire stack</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="section-subtitle mx-auto text-center"
          >
            From React UI to Express APIs, databases, auth, and production deploy —
            built with the patterns senior full-stack engineers use every day.
          </motion.p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
