'use client';

// =============================================================
// Call-to-action section
// =============================================================

import Link from 'next/link';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { ArrowRight, Rocket } from 'lucide-react';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export default function CTASection({
  title = "Ready to build something remarkable?",
  subtitle = "Let's turn your vision into a product that your users will love — and your competitors will fear.",
  primaryCta = { label: 'Start a Project', href: '/contact' },
  secondaryCta = { label: 'View Pricing', href: '/pricing' },
}: CTASectionProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className="section">
      <div className="container-wide">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl gradient-border"
          style={{
            background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.1) 50%, rgba(6,182,212,0.08) 100%)',
          }}
        >
          {/* Glow effect */}
          <div className="glow-orb w-64 h-64 bg-brand-600 -top-16 left-1/4 opacity-30" />
          <div className="glow-orb w-48 h-48 bg-violet-600 -bottom-12 right-1/4 opacity-20" />

          <div className="relative text-center px-6 py-16 md:py-24">
            {/* Icon */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center mx-auto mb-6 shadow-glow">
              <Rocket className="w-6 h-6 text-white" />
            </div>

            <h2 className="section-title mb-5 max-w-2xl mx-auto text-balance">
              {title}
            </h2>

            <p className="section-subtitle mx-auto text-center mb-10">
              {subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={primaryCta.href} className="btn-primary py-3.5 px-8 text-base shadow-glow">
                {primaryCta.label}
                <ArrowRight className="w-4 h-4" />
              </Link>
              {secondaryCta && (
                <Link href={secondaryCta.href} className="btn-secondary py-3.5 px-8 text-base">
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
