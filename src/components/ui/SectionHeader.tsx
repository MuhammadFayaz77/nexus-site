'use client';

// =============================================================
// Reusable section header component
// =============================================================

import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  label?: string;
  labelIcon?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({
  label,
  labelIcon,
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeaderProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={cn(
        'mb-14',
        centered && 'text-center',
        className
      )}
    >
      {label && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className={cn('section-label mb-3', centered && 'mx-auto w-fit')}
        >
          {labelIcon}
          {label}
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: label ? 0.1 : 0 }}
        className={cn('section-title mb-4', centered && 'max-w-3xl mx-auto text-balance')}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={cn('section-subtitle', centered && 'mx-auto')}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
