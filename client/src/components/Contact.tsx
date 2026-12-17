
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Github,
  Linkedin
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo, socialLinks } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: ''
  });

  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');

  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Anti-spam honeypot check
    if (formData.honeypot) {
      return;
    }

    // Required field validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    // Email validation
    if (!validateEmail(formData.email)) {
      setStatus('error');
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const rawBackendUrl = import.meta.env.VITE_BACKEND_URL?.trim();
      const API_URL = rawBackendUrl
        ? rawBackendUrl.endsWith('/api/contact')
          ? rawBackendUrl
          : `${rawBackendUrl.replace(/\/+$/, '')}/api/contact`
        : import.meta.env.PROD
        ? 'https://kubra-portfolio-6glj.vercel.app/api/contact'
        : 'http://localhost:5000/api/contact';

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim()
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Message submission failed.'
        );
      }

      // Successful submission
      setStatus('success');

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        honeypot: ''
      });

    } catch (err) {
      console.error('Contact form submission failed:', err);

      setStatus('error');
      setErrorMessage(
        'Unable to send your message. Please try again later.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 relative z-10"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight"
          >
            Let's Turn Your{' '}
            <span className="text-gradient-purple-cyan">
              Idea Into Reality
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400"
          >
            Whether you want to explore Agentic AI, automate a
            business pipeline, discuss Ledger, or build a modern
            web application, I'd love to connect.
          </motion.p>
        </div>

        {/* Contact Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Column: Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">

              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                Contact Information
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                Reach out directly via email, phone, or connect
                through LinkedIn and GitHub. Every message is
                received directly at{' '}
                <strong className="text-purple-600 dark:text-purple-300 font-mono">
                  {personalInfo.email}
                </strong>.
              </p>

              <div className="space-y-3.5 pt-2">

                {/* Email */}
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-100 hover:bg-purple-50 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/5 text-slate-800 dark:text-slate-200 hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>

                  <div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      Direct Email
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {personalInfo.email}
                    </div>
                  </div>
                </a>

                {/* Phone */}
                {personalInfo.phone && (
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-100 hover:bg-purple-50 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-200 dark:border-white/5 text-slate-800 dark:text-slate-200 hover:text-purple-600 dark:hover:text-purple-300 transition-colors"
                  >
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>

                    <div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        Direct Phone / WhatsApp
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {personalInfo.phone}
                      </div>
                    </div>
                  </a>
                )}

                {/* Location */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 text-slate-800 dark:text-slate-200">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>

                  <div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      Location
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {personalInfo.location}
                    </div>
                  </div>
                </div>

              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/10">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Verified Social Channels
                </div>

                <div className="flex items-center gap-3">

                  {/* GitHub */}
                  <a
                    href={
                      socialLinks.find(
                        (s) => s.platform === 'GitHub'
                      )?.url ||
                      'https://github.com/bkubra608-design'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-100 hover:bg-purple-100 dark:bg-white/5 dark:hover:bg-purple-600/20 text-slate-700 hover:text-purple-600 dark:text-slate-300 dark:hover:text-purple-300 border border-slate-200 dark:border-white/10 transition-all"
                    title="GitHub: @bkubra608-design"
                  >
                    <Github className="w-5 h-5" />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={
                      socialLinks.find(
                        (s) => s.platform === 'LinkedIn'
                      )?.url ||
                      'https://www.linkedin.com/in/kubra-muhammad-a139313a4/'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-100 hover:bg-cyan-100 dark:bg-white/5 dark:hover:bg-cyan-600/20 text-slate-700 hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-300 border border-slate-200 dark:border-white/10 transition-all"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>

                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl relative">

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Hidden Honeypot Field */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={handleChange}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-700 dark:text-slate-300 font-medium">
                      Your Name <span className="text-purple-600 dark:text-purple-400">*</span>
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alex Morgan"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-700 dark:text-slate-300 font-medium">
                      Email Address <span className="text-purple-600 dark:text-purple-400">*</span>
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@company.com"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-700 dark:text-slate-300 font-medium">
                    Subject <span className="text-purple-600 dark:text-purple-400">*</span>
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Collaboration / Inquiries"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-700 dark:text-slate-300 font-medium">
                    Message <span className="text-purple-600 dark:text-purple-400">*</span>
                  </label>

                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your goals, project requirements, or ideas..."
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-purple-500 transition-colors resize-none"
                  />
                </div>

                {/* Error Message */}
                {status === 'error' && (
                  <div className="p-3.5 rounded-xl bg-red-100 dark:bg-red-950/40 border border-red-300 dark:border-red-500/40 flex items-center gap-2.5 text-xs text-red-700 dark:text-red-300 font-mono">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Success Message */}
                {status === 'success' && (
                  <div className="p-3.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-500/40 flex items-center gap-2.5 text-xs text-emerald-800 dark:text-emerald-300 font-mono">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Thank you! Your message has been submitted successfully.
                    </span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  data-cursor="button"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-semibold text-sm shadow-glow-purple flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

   
 
    
       
 
      
    
 
