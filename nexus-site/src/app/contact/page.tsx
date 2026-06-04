'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Clock, MessageSquare, Linkedin, Twitter, Github } from 'lucide-react';
import ContactForm from '@/components/sections/contact-form';

const CONTACT_INFO = [
  { icon: Mail,    label: 'Email',    value: 'fayazjutt50000@gmail.com',  href: 'fayazjutt50000@gmail.com' },
  { icon: Phone,   label: 'Phone',   value: '+923356271454',   href: 'tel:+923356271454' },
  { icon: MapPin,  label: 'Office',  value: 'Paragon City,Lahore',   href: '#' },
  { icon: Clock,   label: 'Hours',   value: 'Mon–Fri, 9am–6pm PT', href: '#' },
];

const SOCIALS = [
  { icon: Twitter,  href: '', label: 'Twitter' },
{ icon: Linkedin, href: 'https://www.linkedin.com/in/muhammad-fayaz-91b507326', label: 'LinkedIn' },
{ icon: Github, href: 'https://github.com/MuhammadFayaz77', label: 'GitHub' }
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="section pt-32 overflow-hidden">
        <div className="glow-orb w-[500px] h-[500px] bg-brand-600 -top-32 left-1/2 -translate-x-1/2 opacity-20" />
        <div className="container-wide relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="section-label mx-auto w-fit mb-4"
          >
            <MessageSquare className="w-3 h-3" /> Get In Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="section-title mb-5 max-w-2xl mx-auto"
          >
            Let's build something <span className="gradient-text">great together</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="section-subtitle mx-auto"
          >
            Have a project in mind? We'd love to hear about it. Fill out the form and we'll
            be in touch within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* Main grid */}
      <section className="section pt-0">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Left panel */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Info cards */}
              <div className="space-y-4">
                {CONTACT_INFO.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="card flex items-center gap-4 hover:border-brand-500/30 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500/20 transition-colors">
                      <item.icon className="w-4 h-4 text-brand-400" />
                    </div>
                    <div>
                      <p className="text-xs text-[var(--fg-muted)] mb-0.5">{item.label}</p>
                      <p className="text-sm font-medium text-[var(--fg)]">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social links */}
              <div className="card">
                <p className="text-sm font-semibold text-[var(--fg)] mb-4">Follow us</p>
                <div className="flex gap-3">
                  {SOCIALS.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-10 h-10 rounded-xl glass flex items-center justify-center text-[var(--fg-muted)] hover:text-brand-400 hover:border-brand-500/30 transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Response time badge */}
              <div className="card bg-brand-500/5 border-brand-500/20 text-center py-6">
                <div className="w-3 h-3 rounded-full bg-emerald-400 mx-auto mb-3 animate-pulse" />
                <p className="font-display font-bold text-[var(--fg)] mb-1">We're online</p>
                <p className="text-xs text-[var(--fg-muted)]">Average response time: <span className="text-brand-400 font-semibold">under 2 hours</span></p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-3"
            >
              <div className="card gradient-border">
                <h2 className="font-display font-bold text-xl text-[var(--fg)] mb-6">
                  Send us a message
                </h2>
                <ContactForm />
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
