'use client';

// =============================================================
// Testimonials section — auto-scrolling marquee rows
// =============================================================

import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/data';
import type { Testimonial } from '@/types';

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="card w-80 flex-shrink-0 mx-3 select-none">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
        ))}
      </div>

      {/* Quote */}
      <Quote className="w-6 h-6 text-brand-400/40 mb-3" />
      <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-5 line-clamp-4">
        {t.content}
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-[var(--border)]">
        <div className="w-9 h-9 rounded-full overflow-hidden bg-brand-500/20 flex-shrink-0 relative">
          <Image src={t.avatar} alt={t.name} fill className="object-cover" sizes="36px" />
        </div>
        <div>
          <p className="text-sm font-semibold text-[var(--fg)]">{t.name}</p>
          <p className="text-xs text-[var(--fg-muted)]">{t.role} · {t.company}</p>
        </div>
      </div>
    </div>
  );
}

// Duplicate array for seamless loop
const ROW_1 = [...TESTIMONIALS, ...TESTIMONIALS];
const ROW_2 = [...TESTIMONIALS, ...TESTIMONIALS].reverse();

export default function Testimonials() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section overflow-hidden">
      <div className="container-wide mb-12">
        <div ref={ref} className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-label mx-auto w-fit mb-3"
          >
            <Star className="w-3 h-3" />
            Testimonials
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="section-title mb-4"
          >
            Loved by builders &{' '}
            <span className="gradient-text">founders</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="section-subtitle mx-auto text-center"
          >
            Teams who needed a real full-stack partner — frontend, API, and database in one delivery.
          </motion.p>
        </div>
      </div>

      {/* Marquee rows */}
      <div className="relative space-y-4">
        {/* Left fade mask */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[var(--bg)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[var(--bg)] to-transparent z-10 pointer-events-none" />

        {/* Row 1 — left to right */}
        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: [0, '-50%'] }}
            transition={{ duration: 35, ease: 'linear', repeat: Infinity }}
            className="flex"
          >
            {ROW_1.map((t, i) => (
              <TestimonialCard key={`r1-${i}`} t={t} />
            ))}
          </motion.div>
        </div>

        {/* Row 2 — right to left */}
        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: ['-50%', 0] }}
            transition={{ duration: 35, ease: 'linear', repeat: Infinity }}
            className="flex"
          >
            {ROW_2.map((t, i) => (
              <TestimonialCard key={`r2-${i}`} t={t} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
