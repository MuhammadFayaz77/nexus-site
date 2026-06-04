'use client';

// =============================================================
// Portfolio / Projects page with category filter
// =============================================================

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import CTASection from '@/components/sections/CTASection';
import { PROJECTS } from '@/lib/data';
import type { Project, ProjectCategory } from '@/types';

const CATEGORIES: { value: ProjectCategory; label: string }[] = [
  { value: 'all', label: 'All Work' },
  { value: 'web', label: 'Web Apps' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'design', label: 'Design' },
  { value: 'ai', label: 'AI / ML' },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="card-hover group overflow-hidden rounded-2xl relative"
    >
      {project.href && (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-10 rounded-2xl"
          aria-label={`Open ${project.title} live project`}
        />
      )}

      <div className="relative h-52 overflow-hidden rounded-xl mb-5 bg-[var(--bg-secondary)]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <div className="flex gap-2">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-medium text-white/80 bg-white/10 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        {project.href && (
          <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <ExternalLink className="w-3.5 h-3.5 text-white" />
          </div>
        )}
      </div>

      <h3 className="font-display font-bold text-[var(--fg)] group-hover:text-brand-400 transition-colors mb-2">
        {project.title}
      </h3>
      <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-4 line-clamp-2">
        {project.description}
      </p>

      {project.stats && (
        <div className="flex gap-4 pt-4 border-t border-[var(--border)]">
          {project.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-sm font-display font-bold gradient-text">{stat.value}</p>
              <p className="text-[10px] text-[var(--fg-muted)]">{stat.label}</p>
            </div>
          ))}
        </div>
      )}

      {project.href && (
        <p className="mt-3 text-xs font-medium text-brand-400 flex items-center gap-1">
          View live project
          <ExternalLink className="w-3 h-3" />
        </p>
      )}
    </motion.article>
  );
}

export default function PortfolioPage() {
  const [active, setActive] = useState<ProjectCategory>('all');

  const filtered = active === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === active);

  return (
    <>
      <section className="section pt-32">
        <div className="glow-orb w-[400px] h-[400px] bg-cyan-600 top-0 left-0 opacity-10" />
        <div className="container-wide relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-label mx-auto w-fit mb-4">
            Our Work
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section-title mb-5 max-w-3xl mx-auto">
            Projects that <span className="gradient-text">move the needle</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-subtitle mx-auto">
            End-to-end builds — each project spans UI, REST API, database, and production deployment.
          </motion.p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-wide">
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActive(cat.value)}
                className={cn(
                  'px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                  active === cat.value
                    ? 'bg-brand-600 text-white shadow-glow-sm'
                    : 'glass border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTASection
        title="Want to be our next success story?"
        subtitle="Let's talk about what you're building and how we can help."
        primaryCta={{ label: 'Start a Conversation', href: '/contact' }}
      />
    </>
  );
}
