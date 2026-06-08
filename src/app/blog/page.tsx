'use client';

// =============================================================
// Blog listing page
// =============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import BlogCard from '@/components/ui/BlogCard';
import CTASection from '@/components/sections/CTASection';
import { BLOG_POSTS } from '@/lib/data';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Database', 'Security', 'DevOps', 'Performance'];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = BLOG_POSTS.filter((p) => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
                        p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      {/* Hero */}
      <section className="section pt-32">
        <div className="glow-orb w-[400px] h-[400px] bg-violet-600 -top-16 right-0 opacity-10" />
        <div className="container-wide relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-label mx-auto w-fit mb-4">
            Blog & Insights
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section-title mb-5 max-w-2xl mx-auto">
            Thinking out loud about <span className="gradient-text">product & craft</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-subtitle mx-auto">
            Full-stack engineering notes — Next.js, APIs, databases, auth, and deployment.
          </motion.p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-wide">
          {/* Filter bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--fg-muted)]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search posts…"
                className="input pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'px-4 py-2 rounded-xl text-sm font-medium transition-all',
                    activeCategory === cat
                      ? 'bg-brand-600 text-white'
                      : 'glass border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Posts grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post, i) => (
                <BlogCard key={post.id} post={post} index={i} featured={i === 0 && activeCategory === 'All' && !search} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-[var(--fg-muted)]">
              <p className="text-lg font-medium mb-2">No posts found</p>
              <p className="text-sm">Try a different search term or category.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Want more insights delivered to you?"
        subtitle="Subscribe to our newsletter. One email, every two weeks. No spam."
        primaryCta={{ label: 'Subscribe', href: '#' }}
      />
    </>
  );
}
