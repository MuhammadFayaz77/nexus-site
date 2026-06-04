'use client';

// =============================================================
// About Us page — mission, values, team
// =============================================================

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Target, Heart, Lightbulb, Globe, Twitter, Linkedin, Github } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Stats from '@/components/sections/Stats';
import CTASection from '@/components/sections/CTASection';
import { TEAM_MEMBERS } from '@/lib/data';

const VALUES = [
  { icon: Target, title: 'Outcome-Driven', desc: 'We measure success by your results — revenue, users, retention — not by lines of code.' },
  { icon: Heart, title: 'Product Love', desc: 'We only build things we\'d be proud to use ourselves. Craft and quality are non-negotiable.' },
  { icon: Lightbulb, title: 'Relentless Curiosity', desc: 'We\'re perpetual learners. We stay at the frontier because mediocrity is the real risk.' },
  { icon: Globe, title: 'Radical Transparency', desc: 'Open books, honest conversations, and clear commitments. No surprises, ever.' },
];

function TeamCard({ member, index }: { member: typeof TEAM_MEMBERS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="card-hover group text-center"
    >
      <div className="relative w-20 h-20 rounded-2xl overflow-hidden mx-auto mb-4 ring-2 ring-[var(--border)] group-hover:ring-brand-500/40 transition-all">
        <Image src={member.avatar} alt={member.name} fill className="object-cover" sizes="80px" />
      </div>
      <h3 className="font-display font-bold text-[var(--fg)] mb-0.5">{member.name}</h3>
      <p className="text-xs text-brand-400 font-medium mb-3">{member.role}</p>
      <p className="text-sm text-[var(--fg-muted)] leading-relaxed mb-4">{member.bio}</p>
      <div className="flex items-center justify-center gap-2">
        {member.social.twitter && <a href={member.social.twitter} className="p-1.5 rounded-lg hover:bg-brand-500/10 text-[var(--fg-muted)] hover:text-brand-400 transition-colors"><Twitter className="w-3.5 h-3.5" /></a>}
        {member.social.linkedin && <a href={member.social.linkedin} className="p-1.5 rounded-lg hover:bg-brand-500/10 text-[var(--fg-muted)] hover:text-brand-400 transition-colors"><Linkedin className="w-3.5 h-3.5" /></a>}
        {member.social.github && <a href={member.social.github} className="p-1.5 rounded-lg hover:bg-brand-500/10 text-[var(--fg-muted)] hover:text-brand-400 transition-colors"><Github className="w-3.5 h-3.5" /></a>}
      </div>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="section pt-32 overflow-hidden">
        <div className="glow-orb w-[500px] h-[500px] bg-brand-600 -top-24 left-1/2 -translate-x-1/2 opacity-20" />
        <div className="container-wide relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-label mx-auto w-fit mb-4">
            Our Story
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="section-title mb-6 max-w-3xl mx-auto">
            We ship <span className="gradient-text">full-stack</span> products
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-subtitle mx-auto mb-10">
            Nexus is led by senior full-stack engineers who own the entire lifecycle — React & Next.js UIs, Node.js APIs, MongoDB & PostgreSQL, auth, and production deployment. No silos, no handoffs.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Link href="/contact" className="btn-primary py-3.5 px-8 text-base">
              Work With Us <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Stats />

      {/* Mission */}
      <section className="section">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="section-label mb-4">Our Mission</div>
              <h2 className="section-title mb-5">Building tomorrow's products, <span className="gradient-text">today</span></h2>
              <p className="text-[var(--fg-muted)] leading-relaxed mb-6">
                We don't just write code — we build businesses. Every engagement starts with a deep understanding of your goals, your users, and the competitive landscape. We then craft strategies and systems that drive measurable outcomes.
              </p>
              <p className="text-[var(--fg-muted)] leading-relaxed mb-8">
                Our multidisciplinary team of designers, engineers, and strategists works as an integrated unit — no silos, no handoffs, no dropped balls. Just relentless focus on shipping excellent product.
              </p>
              <Link href="/services" className="btn-secondary py-3 px-6 text-sm">
                Explore Our Services <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Visual grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: 'Founded', value: '2012' },
                { label: 'Countries', value: '28' },
                { label: 'Awards', value: '47' },
                { label: 'Open Source', value: '12 repos' },
              ].map((item) => (
                <div key={item.label} className="card text-center py-8">
                  <div className="text-3xl font-display font-bold gradient-text mb-1">{item.value}</div>
                  <div className="text-xs text-[var(--fg-muted)]">{item.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-[var(--bg-secondary)]">
        <div className="container-wide">
          <SectionHeader
            label="Our Values"
            title={<>What we stand for</>}
            subtitle="Four principles that guide every decision, every line of code, and every client conversation."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center mb-4 group-hover:bg-brand-500/20 transition-colors">
                  <v.icon className="w-5 h-5 text-brand-400" />
                </div>
                <h3 className="font-display font-bold text-[var(--fg)] mb-2">{v.title}</h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container-wide">
          <SectionHeader
            label="Our Team"
            title={<>The people behind <span className="gradient-text">the magic</span></>}
            subtitle="A tight-knit crew of designers, engineers, and strategists who genuinely love what they build."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member, i) => (
              <TeamCard key={member.id} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to join the team?"
        subtitle="We're always looking for brilliant people who care deeply about craft and outcomes."
        primaryCta={{ label: 'View Open Roles', href: '#' }}
        secondaryCta={{ label: 'Contact Us', href: '/contact' }}
      />
    </>
  );
}
