'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import FAQAccordion from '@/components/sections/FAQAccordion';
import CTASection from '@/components/sections/CTASection';
import { FAQ_ITEMS } from '@/lib/data';

const CATEGORIES = [
  { value: 'all',      label: 'All Questions' },
  { value: 'general',  label: 'General' },
  { value: 'process',  label: 'Process' },
  { value: 'pricing',  label: 'Pricing' },
  { value: 'support',  label: 'Support' },
  { value: 'security', label: 'Security' },
  { value: 'legal',    label: 'Legal' },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = FAQ_ITEMS.filter((item) => {
    const matchCat  = activeCategory === 'all' || item.category === activeCategory;
    const matchSearch = !search ||
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      {/* Hero */}
      <section className="section pt-32 overflow-hidden">
        <div className="glow-orb w-[400px] h-[400px] bg-violet-600 -top-24 right-0 opacity-15" />
        <div className="container-wide relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="section-label mx-auto w-fit mb-4"
          >
            <HelpCircle className="w-3 h-3" /> FAQ
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="section-title mb-5 max-w-2xl mx-auto"
          >
            Frequently asked <span className="gradient-text">questions</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="section-subtitle mx-auto"
          >
            Everything you need to know about working with Nexus.
            Can't find your answer? <a href="/contact" className="text-brand-400 hover:underline">Drop us a message.</a>
          </motion.p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-wide max-w-4xl">

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative mb-8"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--fg-muted)]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions…"
              className="input pl-12 py-4 text-base"
            />
          </motion.div>

          {/* Category pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-medium transition-all',
                  activeCategory === cat.value
                    ? 'bg-brand-600 text-white shadow-glow-sm'
                    : 'glass border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                )}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>

          {/* Accordion */}
          {filtered.length > 0 ? (
            <FAQAccordion items={filtered} />
          ) : (
            <div className="text-center py-20 text-[var(--fg-muted)]">
              <HelpCircle className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="font-medium mb-1">No results found</p>
              <p className="text-sm">Try a different search term.</p>
            </div>
          )}

          {/* Count */}
          <p className="text-xs text-[var(--fg-muted)] mt-8 text-center">
            Showing {filtered.length} of {FAQ_ITEMS.length} questions
          </p>
        </div>
      </section>

      <CTASection
        title="Still have questions?"
        subtitle="Our team is happy to answer anything that's not covered here."
        primaryCta={{ label: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
