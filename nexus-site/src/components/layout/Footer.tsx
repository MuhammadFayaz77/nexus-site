'use client';

// =============================================================
// Footer with social links, nav columns, newsletter signup
// =============================================================

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap, Twitter, Github, Linkedin, Youtube, ArrowRight, Mail } from 'lucide-react';

const FOOTER_LINKS = {
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '#' },
  ],
  Product: [
    { label: 'Pricing', href: '/pricing' },
    { label: 'Documentation', href: '#' },
    { label: 'Changelog', href: '#' },
    { label: 'Status', href: '#' },
    { label: 'Roadmap', href: '#' },
  ],
  Support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
};

const SOCIALS = [
  { icon: Github, href: 'https://github.com/MuhammadFayaz77', label: 'GitHub' },
  { icon: Twitter, href: '#', label: 'Twitter' },
 { icon: Linkedin, href: 'https://www.linkedin.com/in/muhammad-fayaz-91b507326', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 bg-gradient-mesh-dark opacity-40 pointer-events-none" />

      <div className="container-wide relative">
        {/* Main footer grid */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 flex items-center justify-center shadow-glow-sm">
                <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">nexus</span>
            </Link>

            <p className="text-[var(--fg-muted)] text-sm leading-relaxed mb-6 max-w-sm">
              Senior full-stack developer — Next.js, Node.js, REST APIs, MongoDB & PostgreSQL, shipped to production.
              From vision to launch — and beyond.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-[var(--fg-muted)] hover:text-brand-400 hover:border-brand-500/30 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-sm text-[var(--fg)] mb-4 uppercase tracking-widest">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter strip */}
        <div className="py-8 border-t border-[var(--border)]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex items-center gap-3 text-sm text-[var(--fg-muted)]">
              <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center">
                <Mail className="w-4 h-4 text-brand-400" />
              </div>
              <span>Subscribe to our newsletter for product updates & insights</span>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="fayazjutt50000@gmail.com"
                className="input flex-1 sm:w-56 text-sm py-2.5"
              />
              <button className="btn-primary py-2.5 px-4 text-sm">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--fg-muted)]">
          <p>© {new Date().getFullYear()} Nexus Studio, Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-[var(--fg)] transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-[var(--fg)] transition-colors">Terms</Link>
            <Link href="#" className="hover:text-[var(--fg)] transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
