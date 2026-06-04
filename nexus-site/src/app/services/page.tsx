'use client';

// =============================================================
// Services page
// =============================================================

import Link from 'next/link';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Check, ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import CTASection from '@/components/sections/CTASection';
import { SERVICES } from '@/lib/data';

const PROCESS_STEPS = [
  { num: '01', title: 'Discovery', desc: 'We dig deep into your business, users, and competitive landscape. No assumptions, only insights.' },
  { num: '02', title: 'Strategy', desc: 'We define the product vision, technical architecture, and roadmap that will get you there.' },
  { num: '03', title: 'Design', desc: 'Beautiful, research-backed interfaces that users love from the first click.' },
  { num: '04', title: 'Build', desc: 'Clean, tested, scalable code shipped in agile sprints with full transparency.' },
  { num: '05', title: 'Launch', desc: 'Rigorous QA, performance tuning, and a smooth go-to-market execution.' },
  { num: '06', title: 'Grow', desc: 'Ongoing product iteration, analytics, and growth experimentation post-launch.' },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="section pt-32 overflow-hidden">
        <div className="glow-orb w-[500px] h-[500px] bg-violet-600 -top-24 right-0 opacity-15" />
        <div className="container-wide relative">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-label mb-4">
              What We Do
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section-title mb-5">
              Full-stack <span className="gradient-text">development services</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-subtitle">
              Frontend, backend, database, authentication, and deployment — every layer of your product, done right.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="section">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => {
              const Icon = (Icons as unknown as Record<string, React.ComponentType<any>>)[service.icon] || Icons.Zap;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="card-hover gradient-border group flex flex-col"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 shadow-glow-sm group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[var(--fg)] mb-3">{service.title}</h3>
                  <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-5 flex-1">{service.description}</p>
                  <ul className="space-y-2 pt-4 border-t border-[var(--border)]">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-[var(--fg-muted)]">
                        <Check className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" strokeWidth={3} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-[var(--bg-secondary)]">
        <div className="container-wide">
          <SectionHeader
            label="Our Process"
            title={<>How we turn ideas into <span className="gradient-text">reality</span></>}
            subtitle="A proven, repeatable process honed over 500+ projects and 12 years of building."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card group"
              >
                <div className="text-4xl font-display font-bold gradient-text mb-3 opacity-40 group-hover:opacity-100 transition-opacity">
                  {step.num}
                </div>
                <h3 className="font-display font-bold text-[var(--fg)] mb-2">{step.title}</h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to start your project?"
        subtitle="Book a free 30-minute strategy call. No sales pitch — just honest advice."
        primaryCta={{ label: 'Book a Free Call', href: '/contact' }}
        secondaryCta={{ label: 'View Portfolio', href: '/portfolio' }}
      />
    </>
  );
}
