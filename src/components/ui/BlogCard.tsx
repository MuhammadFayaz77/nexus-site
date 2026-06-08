'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import type { BlogPost } from '@/types';

interface BlogCardProps {
  post: BlogPost;
  index?: number;
  featured?: boolean;
}

export default function BlogCard({ post, index = 0, featured = false }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className={featured ? 'card-hover md:col-span-2' : 'card-hover'}
    >
      <Link href={`/blog/${post.slug}`} className="block group h-full">
        {/* Thumbnail */}
        <div className={`relative overflow-hidden rounded-xl mb-5 bg-[var(--bg-secondary)] ${featured ? 'h-64' : 'h-44'}`}>
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes={featured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
          />
          <div className="absolute top-3 left-3">
            <span className="badge bg-black/60 text-white backdrop-blur-sm border border-white/10 text-[10px]">
              {post.category}
            </span>
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-3 text-[10px] text-[var(--fg-muted)] mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {formatDate(post.publishedAt)}
          </span>
          <span className="w-0.5 h-0.5 rounded-full bg-[var(--fg-muted)]" />
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {post.readingTime}
          </span>
        </div>

        <h3 className={`font-display font-bold text-[var(--fg)] group-hover:text-brand-400 transition-colors mb-2 ${featured ? 'text-xl' : 'text-base'}`}>
          {post.title}
        </h3>

        <p className="text-sm text-[var(--fg-muted)] line-clamp-2 leading-relaxed mb-4">
          {post.excerpt}
        </p>

        {/* Author + read more */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full overflow-hidden relative bg-brand-500/20 flex-shrink-0">
              <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" sizes="28px" />
            </div>
            <div>
              <p className="text-xs font-medium text-[var(--fg)]">{post.author.name}</p>
              <p className="text-[10px] text-[var(--fg-muted)]">{post.author.role}</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-brand-400 opacity-0 group-hover:opacity-100 transition-all translate-x-0 group-hover:translate-x-1 duration-200" />
        </div>
      </Link>
    </motion.article>
  );
}
