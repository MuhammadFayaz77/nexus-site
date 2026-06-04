'use client';

// =============================================================
// FAQ Accordion using Radix UI + Framer Motion
// =============================================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FAQItem } from '@/types';

interface FAQAccordionProps {
  items: FAQItem[];
  className?: string;
}

function AccordionItem({ item, isOpen, onToggle }: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={cn(
      'border border-[var(--border)] rounded-xl overflow-hidden transition-all duration-200',
      isOpen ? 'border-brand-500/30 shadow-glow-sm bg-brand-500/[0.03]' : 'hover:border-brand-500/20'
    )}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left gap-4"
        aria-expanded={isOpen}
      >
        <span className={cn(
          'font-display font-semibold text-base transition-colors',
          isOpen ? 'text-brand-400' : 'text-[var(--fg)]'
        )}>
          {item.question}
        </span>
        <div className={cn(
          'w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200',
          isOpen
            ? 'bg-brand-500 text-white rotate-0'
            : 'bg-[var(--bg-secondary)] text-[var(--fg-muted)]'
        )}>
          {isOpen
            ? <Minus className="w-3.5 h-3.5" strokeWidth={3} />
            : <Plus className="w-3.5 h-3.5" strokeWidth={3} />
          }
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <div className="px-5 pb-5">
              <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQAccordion({ items, className }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => setOpenId(openId === id ? null : id);

  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={() => toggle(item.id)}
        />
      ))}
    </div>
  );
}
