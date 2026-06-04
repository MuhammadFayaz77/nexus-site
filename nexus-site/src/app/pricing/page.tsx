'use client';

// =============================================================
// Pricing page
// =============================================================

import { motion } from 'framer-motion';
import { ShieldCheck, Headphones, RefreshCw } from 'lucide-react';
import PricingCards from '@/components/sections/PricingCards';
import SectionHeader from '@/components/ui/SectionHeader';
import FAQAccordion from '@/components/sections/FAQAccordion';
import CTASection from '@/components/sections/CTASection';
import { FAQ_ITEMS } from '@/lib/data';

const GUARANTEES = [
  { icon: ShieldCheck, title: '14-day free trial', desc: 'Try any plan free for 14 days. No credit card required.' },
  { icon: RefreshCw, title: 'Cancel any time', desc: 'No lock-in contracts. Cancel your plan whenever you like.' },
  { icon: Headphones, title: 'Dedicated support', desc: 'Every plan includes real human support. We\'re here for you.' },
];

const pricingFaqs = FAQ_ITEMS.filter((f) => ['pricing', 'general', 'support'].includes(f.category ?? ''));

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="section pt-32">
        <div className="glow-orb w-[500px] h-[500px] bg-brand-600 -top-24 left-1/2 -translate-x-1/2 opacity-15" />
        <div className="container-wide relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-label mx-auto w-fit mb-4">
            Pricing
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section-title mb-5 max-w-3xl mx-auto">
            Simple, transparent <span className="gradient-text">pricing</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-subtitle mx-auto">
            Transparent engagement tiers for MVP, production, and enterprise full-stack builds.
          </motion.p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="section pt-0">
        <div className="container-wide">
          <PricingCards />
        </div>
      </section>

      {/* Guarantees */}
      <section className="section pt-0">
        <div className="container-wide">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {GUARANTEES.map((g, i) => (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center mx-auto mb-3">
                  <g.icon className="w-5 h-5 text-brand-400" />
                </div>
                <h3 className="font-display font-bold text-[var(--fg)] mb-1">{g.title}</h3>
                <p className="text-sm text-[var(--fg-muted)]">{g.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-[var(--bg-secondary)]">
        <div className="container-wide max-w-3xl">
          <SectionHeader label="FAQ" title={<>Pricing <span className="gradient-text">questions</span></>} subtitle="Quick answers to our most common pricing questions." />
          <FAQAccordion items={pricingFaqs} />
        </div>
      </section>

      <CTASection
        title="Need a custom plan?"
        subtitle="Have unique requirements? Let's talk and build a plan that fits perfectly."
        primaryCta={{ label: 'Contact Sales', href: '/contact' }}
      />
    </>
  );
}
