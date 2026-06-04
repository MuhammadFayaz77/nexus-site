import type { Metadata } from 'next';
import { Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Nexus collects, uses, and protects your personal information.',
};

const SECTIONS = [
  {
    id: 'information-we-collect',
    title: '1. Information We Collect',
    content: `We collect information you provide directly to us, such as when you create an account, submit a contact form, subscribe to our newsletter, or communicate with us. This may include:

- **Account information:** name, email address, password, company name, and job title.
- **Payment information:** billing address and payment card details (processed securely by our payment provider; we do not store card numbers).
- **Communications:** any messages you send to us via email, chat, or our contact form.
- **Usage data:** pages visited, features used, time spent, and clicks within our platform.
- **Device & technical data:** IP address, browser type, operating system, and referral URLs, collected automatically via cookies and similar technologies.`,
  },
  {
    id: 'how-we-use',
    title: '2. How We Use Your Information',
    content: `We use the information we collect to:

- Provide, operate, and improve our services.
- Process transactions and send related information (receipts, invoices, and support messages).
- Send promotional communications — only with your consent, and you can opt out at any time.
- Monitor and analyse usage trends to improve user experience.
- Detect, investigate, and prevent fraudulent or illegal activities.
- Comply with legal obligations and enforce our Terms of Service.`,
  },
  {
    id: 'sharing',
    title: '3. Sharing of Information',
    content: `We do not sell, trade, or rent your personal information to third parties. We may share your information with:

- **Service providers:** trusted vendors who assist with hosting, analytics, payment processing, and customer support — bound by confidentiality agreements.
- **Business transfers:** in connection with a merger, acquisition, or sale of all or a portion of our assets, with prior notice to you.
- **Legal requirements:** when required by law, court order, or governmental authority, or to protect the rights and safety of Nexus and its users.`,
  },
  {
    id: 'cookies',
    title: '4. Cookies & Tracking Technologies',
    content: `We use cookies and similar tracking technologies to collect usage data and enhance your experience. Types of cookies we use:

- **Essential cookies:** required for the platform to function (authentication, security).
- **Analytics cookies:** help us understand how users interact with our platform (e.g. Google Analytics).
- **Preference cookies:** remember your settings such as theme and language preferences.

You can control cookies through your browser settings. Disabling certain cookies may affect platform functionality.`,
  },
  {
    id: 'data-retention',
    title: '5. Data Retention',
    content: `We retain your personal information for as long as your account is active or as needed to provide you services. You may request deletion of your account and associated data at any time by contacting us at privacy@nexus.studio. We will respond within 30 days. Note that we may retain certain information as required by law or for legitimate business purposes.`,
  },
  {
    id: 'security',
    title: '6. Security',
    content: `We implement industry-standard security measures to protect your personal information, including:

- AES-256 encryption at rest for all stored data.
- TLS 1.3 encryption for all data in transit.
- Regular third-party penetration testing and security audits.
- SOC 2 Type II certification.
- Role-based access controls and multi-factor authentication for all internal systems.

No method of transmission over the internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.`,
  },
  {
    id: 'your-rights',
    title: '7. Your Rights',
    content: `Depending on your location, you may have the following rights regarding your personal data:

- **Access:** request a copy of the personal data we hold about you.
- **Rectification:** request correction of inaccurate or incomplete data.
- **Erasure:** request deletion of your personal data ("right to be forgotten").
- **Portability:** receive your data in a structured, machine-readable format.
- **Objection:** object to processing of your data for direct marketing purposes.
- **Restriction:** request that we restrict processing of your data in certain circumstances.

To exercise any of these rights, contact us at privacy@nexus.studio.`,
  },
  {
    id: 'children',
    title: '8. Children\'s Privacy',
    content: `Our services are not directed to individuals under the age of 16. We do not knowingly collect personal information from children under 16. If you believe we have inadvertently collected such information, please contact us immediately at privacy@nexus.studio and we will delete it promptly.`,
  },
  {
    id: 'changes',
    title: '9. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date below. For significant changes, we will also send an email notification to registered users. Your continued use of our services after any changes constitutes your acceptance of the updated policy.`,
  },
  {
    id: 'contact',
    title: '10. Contact Us',
    content: `If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our Data Protection team:

- **Email:** privacy@nexus.studio
- **Address:** Nexus Studio, Inc., 548 Market Street, Suite 91234, San Francisco, CA 94104
- **Response time:** We aim to respond to all privacy inquiries within 5 business days.`,
  },
];

// Simple markdown-like renderer for bold
function renderContent(text: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    if (line.startsWith('- ')) {
      const content = line.slice(2).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      return <li key={i} className="mb-1" dangerouslySetInnerHTML={{ __html: content }} />;
    }
    if (line === '') return <br key={i} />;
    const html = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    return <p key={i} className="mb-3" dangerouslySetInnerHTML={{ __html: html }} />;
  });
}

export default function PrivacyPage() {
  return (
    <>
      {/* Hero */}
      <section className="section pt-32">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center mx-auto mb-5">
              <Shield className="w-7 h-7 text-brand-400" />
            </div>
            <h1 className="section-title mb-4">Privacy Policy</h1>
            <p className="text-[var(--fg-muted)] text-sm">
              Last updated: <strong className="text-[var(--fg)]">May 15, 2024</strong>
            </p>
            <p className="section-subtitle mx-auto mt-4">
              At Nexus, your privacy is a priority, not an afterthought. This policy explains
              exactly what data we collect, how we use it, and the controls you have over it.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section pt-0">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 max-w-6xl mx-auto">

            {/* Sticky sidebar TOC */}
            <aside className="hidden lg:block lg:col-span-1">
              <div className="sticky top-24 card py-5 px-4">
                <p className="text-xs font-semibold text-[var(--fg-muted)] uppercase tracking-widest mb-4">
                  Contents
                </p>
                <nav className="space-y-1">
                  {SECTIONS.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="block text-xs text-[var(--fg-muted)] hover:text-brand-400 py-1 transition-colors leading-snug"
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Body */}
            <div className="lg:col-span-3 space-y-10">
              {SECTIONS.map((section) => (
                <div key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-display font-bold text-xl text-[var(--fg)] mb-4 pb-3 border-b border-[var(--border)]">
                    {section.title}
                  </h2>
                  <div className="text-sm text-[var(--fg-muted)] leading-relaxed">
                    <ul className="list-none space-y-0.5 [&_li]:flex [&_li]:gap-2 [&_li]:before:content-['—'] [&_li]:before:text-brand-400 [&_li]:before:flex-shrink-0">
                      {renderContent(section.content)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
