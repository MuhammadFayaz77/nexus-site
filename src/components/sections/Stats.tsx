'use client';

// =============================================================
// Animated statistics section
// =============================================================

import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { STATS } from '@/lib/data';

export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background gradient strip */}
      <div className="absolute inset-0 bg-gradient-to-r via-brand-900 dark:from-brand-950 dark:via-brand-900 dark:to-violet-950 from-brand-50 to-violet-100 opacity-80" />
      <div className="glow-orb w-96 h-96 bg-brand-500 left-1/4 top-0 -translate-y-1/2 opacity-20" />

      <div className="container-wide relative">
        <div
          ref={ref}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        >
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                {stat.prefix}
                {inView ? (
                  <CountUp
                    end={parseInt(stat.value)}
                    duration={2}
                    delay={index * 0.2}
                  />
                ) : (
                  '0'
                )}
                {stat.suffix}
              </div>
              <p className="text-sm text-white/60 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
