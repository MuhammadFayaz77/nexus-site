'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ContactFormData } from '@/types';
import { submitContactForm } from '@/lib/submit-contact';

const BUDGET_OPTIONS = [
  'Under $1K',
  '$5K – $10K',
  '$10K – $15K',
  '$15K – $20K',
  '$20K – $25K',
  '$50K+',
];

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setStatus('loading');
    try {
      const ok = await submitContactForm(data);
      if (!ok) throw new Error('send failed');
      setStatus('success');
      reset();
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card text-center py-16"
      >
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-8 h-8 text-emerald-400" />
        </div>
        <h3 className="font-display font-bold text-xl text-[var(--fg)] mb-2">Message sent!</h3>
        <p className="text-[var(--fg-muted)] text-sm">
          Thanks for reaching out. We will get back to you within 24 hours.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="text-sm font-medium text-[var(--fg)] mb-1.5 block">
            Full Name <span className="text-rose-400">*</span>
          </label>
          <input
            {...register('name', { required: 'Name is required' })}
            placeholder="Alex Johnson"
            className={cn('input', errors.name && 'border-rose-500/50 focus:ring-rose-500/30')}
          />
          {errors.name && (
            <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label className="text-sm font-medium text-[var(--fg)] mb-1.5 block">
            Email <span className="text-rose-400">*</span>
          </label>
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email address' },
            })}
            type="email"
            placeholder="you@company.com"
            className={cn('input', errors.email && 'border-rose-500/50 focus:ring-rose-500/30')}
          />
          {errors.email && (
            <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-[var(--fg)] mb-1.5 block">Company</label>
        <input {...register('company')} placeholder="Your company name" className="input" />
      </div>

      <div>
        <label className="text-sm font-medium text-[var(--fg)] mb-1.5 block">
          Subject <span className="text-rose-400">*</span>
        </label>
        <input
          {...register('subject', { required: 'Subject is required' })}
          placeholder="How can we help?"
          className={cn('input', errors.subject && 'border-rose-500/50')}
        />
        {errors.subject && (
          <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {errors.subject.message}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium text-[var(--fg)] mb-1.5 block">Project Budget</label>
        <select {...register('budget')} className="input">
          <option value="">Select a range…</option>
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-[var(--fg)] mb-1.5 block">
          Message <span className="text-rose-400">*</span>
        </label>
        <textarea
          {...register('message', { required: 'Please describe your project', minLength: { value: 20, message: 'Please provide more detail (at least 20 characters)' } })}
          rows={5}
          placeholder="Tell us about your project, goals, and timeline…"
          className={cn('input resize-none', errors.message && 'border-rose-500/50')}
        />
        {errors.message && (
          <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {errors.message.message}
          </p>
        )}
      </div>

      {status === 'error' && (
        <div className="flex items-center gap-2 text-sm text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          Could not send your message. Please try again or email us directly.
        </div>
      )}

      <button type="submit" disabled={status === 'loading'} className="btn-primary w-full justify-center py-4 text-base">
        {status === 'loading' ? (
          <>
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Sending…
          </>
        ) : (
          <>
            Send Message
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
