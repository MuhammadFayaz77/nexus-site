// =============================================================
// Home page — assembles all hero/feature/cta sections
// =============================================================

import React from 'react';
import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import Stats from '@/components/sections/Stats';
import Testimonials from '@/components/sections/Testimonials';
import CTASection from '@/components/sections/CTASection';


export const metadata: Metadata = {
  title: 'Nexus-site',
  description: 'Next.js, React, Node.js, Express, MongoDB, PostgreSQL — end-to-end apps built for production.',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Stats />
      <Testimonials />
      <CTASection />
    </>
  );
}
