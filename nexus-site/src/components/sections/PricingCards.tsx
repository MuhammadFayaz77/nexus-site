'use client';

// =============================================================
// Pricing cards with monthly/annual toggle
// =============================================================

import { useState } from 'react';
import Link from 'next/link';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { Check, X, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PRICING_PLANS } from '@/lib/data';
import type { PricingInterval } from '@/types';

export default function PricingCards() {
  const [interval, setInterval] = useState<PricingInterval>('monthly');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const savings = Math.round((1 - 6000 / 7500) * 100); // % off for Production App annual

  return (
    <div ref={ref}>
      {/* Billing toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="flex items-center justify-center gap-3 mb-12"
      >
        <span className={cn('text-sm font-medium', interval === 'monthly' ? 'text-[var(--fg)]' : 'text-[var(--fg-muted)]')}>
          Monthly
        </span>
        <button
          onClick={() => setInterval(interval === 'monthly' ? 'annually' : 'monthly')}
          className={cn(
            'relative w-12 h-6 rounded-full transition-colors duration-200',
            interval === 'annually' ? 'bg-brand-600' : 'bg-[var(--bg-secondary)] border border-[var(--border)]'
          )}
          aria-label="Toggle billing interval"
        >
          <motion.span
            layout
            className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
            animate={{ left: interval === 'annually' ? '1.5rem' : '0.25rem' }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </button>
        <span className={cn('text-sm font-medium', interval === 'annually' ? 'text-[var(--fg)]' : 'text-[var(--fg-muted)]')}>
          Annual
        </span>
        <span className="badge-brand text-xs">Save {savings}%</span>
      </motion.div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {PRICING_PLANS.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={cn(
              'relative rounded-2xl p-7 flex flex-col',
              plan.highlighted
                ? 'bg-gradient-to-b from-brand-600 to-brand-700 text-white shadow-glow'
                : 'card'
            )}
          >
            {/* Badge */}
            {plan.badge && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1 bg-white text-brand-600 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  <Sparkles className="w-2.5 h-2.5" />
                  {plan.badge}
                </span>
              </div>
            )}

            {/* Plan name */}
            <div className="mb-5">
              <h3 className={cn(
                'font-display font-bold text-xl mb-1',
                plan.highlighted ? 'text-white' : 'text-[var(--fg)]'
              )}>
                {plan.name}
              </h3>
              <p className={cn('text-sm', plan.highlighted ? 'text-white/70' : 'text-[var(--fg-muted)]')}>
                {plan.description}
              </p>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-end gap-1">
                <span className={cn('text-5xl font-display font-bold', plan.highlighted ? 'text-white' : 'text-[var(--fg)]')}>
                  ${interval === 'annually' ? plan.price.annually : plan.price.monthly}
                </span>
                <span className={cn('text-sm mb-2', plan.highlighted ? 'text-white/60' : 'text-[var(--fg-muted)]')}>
                  /mo
                </span>
              </div>
              {interval === 'annually' && (
                <p className={cn('text-xs mt-1', plan.highlighted ? 'text-white/60' : 'text-[var(--fg-muted)]')}>
                  Billed annually (${plan.price.annually * 12}/yr)
                </p>
              )}
            </div>

            {/* CTA */}
            <Link
              href={plan.id === 'enterprise' ? '/contact' : '/contact'}
              className={cn(
                'w-full text-center font-semibold rounded-xl py-3 text-sm transition-all duration-200 mb-7',
                plan.highlighted
                  ? 'bg-white text-brand-600 hover:bg-white/90'
                  : 'btn-primary justify-center'
              )}
            >
              {plan.cta}
            </Link>

            {/* Features list */}
            <ul className="space-y-3 flex-1">
              {plan.features.map((feature) => (
                <li key={feature.label} className="flex items-start gap-2.5">
                  <div className={cn(
                    'w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                    feature.included
                      ? plan.highlighted ? 'bg-white/20' : 'bg-brand-500/10'
                      : 'opacity-40'
                  )}>
                    {feature.included
                      ? <Check className={cn('w-2.5 h-2.5', plan.highlighted ? 'text-white' : 'text-brand-400')} strokeWidth={3} />
                      : <X className="w-2.5 h-2.5 text-[var(--fg-muted)]" strokeWidth={3} />
                    }
                  </div>
                  <span className={cn(
                    'text-sm',
                    feature.included
                      ? plan.highlighted ? 'text-white/90' : 'text-[var(--fg)]'
                      : plan.highlighted ? 'text-white/40' : 'text-[var(--fg-muted)] line-through opacity-50'
                  )}>
                    {feature.label}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
