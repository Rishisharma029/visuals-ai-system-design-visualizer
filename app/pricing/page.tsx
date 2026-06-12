'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, X, Mail, Sparkles, Shield, UserCheck, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.company) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success('Message received! Our team will contact you shortly.');
      setFormData({ name: '', email: '', company: '', message: '' });
      setIsSubmitting(false);
    }, 1200);
  };

  const freePrice = 0;
  const proPrice = isAnnual ? 9.6 : 12;
  const teamPrice = isAnnual ? 23 : 29;

  const features = [
    { name: 'Active Projects limit', free: '3 projects', pro: 'Unlimited', team: 'Unlimited' },
    { name: 'Node count per diagram', free: '50 nodes', pro: '1,000 nodes', team: 'Unlimited' },
    { name: 'PNG & JSON export', free: true, pro: true, team: true },
    { name: 'PDF, SVG, Markdown export', free: false, pro: true, team: true },
    { name: 'Mermaid & PlantUML compile', free: false, pro: true, team: true },
    { name: 'Docker Compose & Terraform compile', free: false, pro: true, team: true },
    { name: 'AI Architecture Generator', free: 'Basic (5/mo)', pro: '100 credits/mo', team: '500 credits/user/mo' },
    { name: 'Live Data Flow Simulation', free: 'Basic (10s run)', pro: 'Unlimited run', team: 'Unlimited run' },
    { name: 'Chaos Outage Injection', free: false, pro: true, team: true },
    { name: 'Version snapshot history', free: false, pro: '30 days', proCheck: true, team: 'Unlimited' },
    { name: 'Real-time multi-user editing', free: false, freeCheck: false, pro: false, team: true },
    { name: 'Workspace Admin Dashboard', free: false, pro: false, team: true },
    { name: 'Single Sign-On (SSO) & SAML', free: false, pro: false, team: true },
    { name: 'Priority Support response', free: 'Community', pro: '24h support', team: '1h response SLA' },
  ];

  const faqs = [
    { q: 'What counts as an AI credit?', a: 'Every architecture generation or chat reply from the AI Copilot consumes 1 credit. Free tier comes with 5 basic credits per month, while Pro and Team accounts receive monthly replenishments.' },
    { q: 'Can I cancel my subscription anytime?', a: 'Yes. You can cancel, upgrade, or downgrade your plan at any point. If you cancel, your Pro features will remain active until the end of your billing cycle.' },
    { q: 'How does real-time collaboration work?', a: 'Real-time collaboration is available on Team plans. It uses Liveblocks to sync cursor presence, node drags, and comments instantly across all members in a shared workspace room.' },
    { q: 'Can I export diagrams to write code directly?', a: 'Yes! Pro and Team accounts can compile diagrams to Docker Compose files and Terraform main.tf configurations, as well as standard Mermaid.js/PlantUML structures.' },
    { q: 'Are there student or open-source discounts?', a: 'Yes, we support the community. Reach out through our contact form with your academic details or open-source repo links to obtain a 50% discount on Pro plans.' },
  ];

  return (
    <div className="flex-1 bg-[#07090f] overflow-y-auto scrollbar-thin text-slate-100 select-none pb-20">
      {/* Header */}
      <section className="pt-20 pb-12 text-center px-4">
        <h1 className="text-3xl sm:text-5xl font-black gradient-text tracking-tight mb-4">
          Simple Pricing for Serious Engineers
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
          Design architectures, run flow diagnostics, and calculate infrastructure costs. Start free, upgrade to unlock unlimited power.
        </p>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <span className={`text-xs font-semibold ${!isAnnual ? 'text-white' : 'text-slate-500'}`}>Monthly</span>
          <button
            onClick={() => setIsAnnual((p) => !p)}
            className="w-11 h-6 rounded-full bg-white/[0.08] border border-white/10 p-0.5 flex relative items-center transition cursor-pointer"
          >
            <motion.div
              layout
              className="w-4.5 h-4.5 rounded-full bg-indigo-500 shadow"
              style={{ x: isAnnual ? '20px' : '0px' }}
            />
          </button>
          <div className="flex items-center gap-1.5">
            <span className={`text-xs font-semibold ${isAnnual ? 'text-white' : 'text-slate-500'}`}>Yearly</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[9px] font-bold text-emerald-400">
              Save 20%
            </span>
          </div>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {/* FREE PLAN */}
        <div className="glass border border-white/[0.06] bg-white/[0.01] rounded-2xl p-6 flex flex-col justify-between hover:border-white/[0.1] transition-all">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Hobbyist</span>
              <h3 className="text-xl font-bold text-white">Free</h3>
            </div>
            <p className="text-xs text-slate-405 leading-normal">
              For developers designing personal systems or playing around with simulations.
            </p>
            <div className="py-2">
              <span className="text-4xl font-extrabold text-white">$0</span>
              <span className="text-[10px] text-slate-500"> / month</span>
            </div>
            <div className="h-px bg-white/[0.04] my-2" />
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-500 shrink-0" /> 3 active projects</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-500 shrink-0" /> 50 nodes per diagram</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-500 shrink-0" /> PNG & JSON exports</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-blue-500 shrink-0" /> 8 community templates</li>
              <li className="flex items-center gap-2 text-slate-600"><X className="w-3.5 h-3.5 shrink-0" /> No code configurations</li>
              <li className="flex items-center gap-2 text-slate-600"><X className="w-3.5 h-3.5 shrink-0" /> No multi-user collaboration</li>
            </ul>
          </div>
          <Link
            href="/canvas"
            className="w-full text-center py-2.5 px-4 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.12] text-xs font-bold text-slate-200 hover:text-white transition mt-8 block cursor-pointer"
          >
            Start Free
          </Link>
        </div>

        {/* PRO PLAN */}
        <div className="glass border-2 border-indigo-500 bg-indigo-950/[0.04] rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-400 transition-all relative shadow-2xl">
          <span className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-indigo-500 text-white text-[9px] font-bold tracking-widest uppercase glow-blue">
            Popular Choice
          </span>
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Professional</span>
              <h3 className="text-xl font-bold text-white">Pro</h3>
            </div>
            <p className="text-xs text-slate-405 leading-normal">
              For senior architects, consultants, and teams who need heavy modeling tools.
            </p>
            <div className="py-2">
              <span className="text-4xl font-extrabold text-white">${proPrice}</span>
              <span className="text-[10px] text-slate-500"> / month</span>
            </div>
            <div className="h-px bg-white/[0.04] my-2" />
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" /> Unlimited projects</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" /> 1,000 nodes per diagram</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" /> All export files (PDF, SVG)</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" /> Terraform & Compose compile</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" /> AI Copilot (100 credits/mo)</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" /> 30-day snapshot history</li>
            </ul>
          </div>
          <Link
            href="/canvas?plan=pro"
            className="w-full text-center py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white transition mt-8 block cursor-pointer shadow-lg shadow-indigo-600/20"
          >
            Start Pro Trial
          </Link>
        </div>

        {/* TEAM PLAN */}
        <div className="glass border border-white/[0.06] bg-white/[0.01] rounded-2xl p-6 flex flex-col justify-between hover:border-white/[0.1] transition-all">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Enterprise Core</span>
              <h3 className="text-xl font-bold text-white">Team</h3>
            </div>
            <p className="text-xs text-slate-405 leading-normal">
              For engineering orgs that collaborate on infrastructure design in real-time.
            </p>
            <div className="py-2">
              <span className="text-4xl font-extrabold text-white">${teamPrice}</span>
              <span className="text-[10px] text-slate-500"> / user / mo</span>
            </div>
            <div className="h-px bg-white/[0.04] my-2" />
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Everything in Pro</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Real-time multi-user editing</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Unlimited snapshot history</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> 500 AI credits/user/mo</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> SAML SSO & team workspaces</li>
              <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Dedicated support SLA</li>
            </ul>
          </div>
          <a
            href="#enterprise-contact"
            className="w-full text-center py-2.5 px-4 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.12] text-xs font-bold text-slate-200 hover:text-white transition mt-8 block cursor-pointer"
          >
            Contact Sales
          </a>
        </div>
      </section>

      {/* Feature matrix */}
      <section className="max-w-4xl mx-auto px-4 mb-20">
        <h3 className="text-lg font-bold text-white text-center mb-6 uppercase tracking-wider">
          Plan Comparison
        </h3>
        <div className="border border-white/[0.06] bg-white/[0.01] rounded-2xl overflow-hidden shadow-xl">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/[0.06] bg-white/[0.02] text-slate-350">
                <th className="p-3 font-bold">Feature Name</th>
                <th className="p-3 font-bold text-center">Free</th>
                <th className="p-3 font-bold text-center">Pro</th>
                <th className="p-3 font-bold text-center">Team</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {features.map((feat, i) => (
                <tr key={i} className="hover:bg-white/[0.01] transition-colors">
                  <td className="p-3 text-slate-300 font-medium">{feat.name}</td>
                  <td className="p-3 text-center text-slate-500">
                    {typeof feat.free === 'boolean' ? (
                      feat.free ? <Check className="w-4 h-4 mx-auto text-blue-500" /> : <X className="w-4 h-4 mx-auto text-slate-700" />
                    ) : (
                      feat.free
                    )}
                  </td>
                  <td className="p-3 text-center text-slate-300">
                    {typeof feat.pro === 'boolean' ? (
                      feat.pro ? <Check className="w-4 h-4 mx-auto text-indigo-400" /> : <X className="w-4 h-4 mx-auto text-slate-700" />
                    ) : (
                      feat.pro
                    )}
                  </td>
                  <td className="p-3 text-center text-slate-200 font-semibold">
                    {typeof feat.team === 'boolean' ? (
                      feat.team ? <Check className="w-4 h-4 mx-auto text-emerald-400" /> : <X className="w-4 h-4 mx-auto text-slate-700" />
                    ) : (
                      feat.team
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-4 mb-20 text-left space-y-6">
        <h3 className="text-lg font-bold text-white text-center uppercase tracking-wider mb-8">
          Frequently Asked Questions
        </h3>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="p-4 bg-white/[0.01] border border-white/[0.04] rounded-xl space-y-1">
              <h4 className="text-xs font-bold text-white">{faq.q}</h4>
              <p className="text-[11px] text-slate-450 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Enterprise Contact Form */}
      <section id="enterprise-contact" className="max-w-xl mx-auto px-4 border border-white/[0.06] bg-white/[0.01] p-6 rounded-2xl shadow-2xl text-left space-y-4">
        <div className="text-center space-y-1.5">
          <Mail className="w-8 h-8 text-indigo-400 mx-auto" />
          <h3 className="text-base font-extrabold text-white uppercase tracking-wider">Contact Sales Team</h3>
          <p className="text-[11px] text-slate-500">
            Interested in multi-seat subscriptions, on-prem setups, or customized SLAs? Fill out this ticket.
          </p>
        </div>

        <form onSubmit={handleContactSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 bg-[#0d1117] border border-white/[0.06] rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Work Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 bg-[#0d1117] border border-white/[0.06] rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Company Name *</label>
            <input
              type="text"
              required
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-3 py-2 bg-[#0d1117] border border-white/[0.06] rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Your Message / Requirements</label>
            <textarea
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-3 py-2 bg-[#0d1117] border border-white/[0.06] rounded-lg text-xs text-white focus:outline-none focus:border-indigo-500 resize-none"
              placeholder="Tell us about your team size, current graphics stack, or billing request..."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white transition cursor-pointer shadow-md mt-2 flex items-center justify-center gap-1.5"
          >
            {isSubmitting ? (
              <>
                <LoaderIcon className="w-3.5 h-3.5 animate-spin" />
                <span>Sending Message...</span>
              </>
            ) : (
              <span>Submit Request</span>
            )}
          </button>
        </form>
      </section>
    </div>
  );
}

const LoaderIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);
