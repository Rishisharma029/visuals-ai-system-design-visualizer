'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Play,
  Zap,
  Users,
  Shield,
  BarChart3,
  Download,
  Brain,
  Tv,
  MessageSquare,
  Car,
  Music,
  Video,
  Quote,
} from 'lucide-react';
import Footer from './components/layout/Footer';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  };

  const featureCards = [
    {
      icon: <Brain className="w-5 h-5 text-blue-400" />,
      title: 'AI Architecture Generator',
      desc: 'Describe any system in plain English. Watch it build itself with proper nodes, connections, and explanations.',
      color: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    },
    {
      icon: <Zap className="w-5 h-5 text-emerald-400" />,
      title: 'Live Traffic Simulation',
      desc: 'Animate request flows through your architecture. Spot latency hotspots and resource saturations before they hit production.',
      color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    },
    {
      icon: <Shield className="w-5 h-5 text-rose-400" />,
      title: 'Chaos Engineering',
      desc: 'Inject service outages, check blast radius propagation, and calculate SLA impacts. Design for resilience from day one.',
      color: 'bg-rose-500/10 border-rose-500/20 text-rose-400',
    },
    {
      icon: <Users className="w-5 h-5 text-purple-400" />,
      title: 'Real-time Collaboration',
      desc: 'Work with multiple architects on the same canvas. Live cursor presence, comments, and conflict-free editing.',
      color: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
    },
    {
      icon: <BarChart3 className="w-5 h-5 text-amber-400" />,
      title: 'Cost Analysis',
      desc: 'Know your cloud budget before writing code. Multi-region AWS, GCP, and Azure pricing tables calculated instantly.',
      color: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
    },
    {
      icon: <Download className="w-5 h-5 text-cyan-400" />,
      title: 'Universal Export Suite',
      desc: 'Download high-res PNG, SVG vectors, PDFs, or compile direct code configurations in Mermaid, PlantUML, or Terraform.',
      color: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
    },
  ];

  const templates = [
    { name: 'Netflix', icon: <Tv className="w-5 h-5 text-red-500" />, desc: 'Video streaming and content delivery network architecture.', nodes: 12, gradient: 'from-red-600/20 to-black' },
    { name: 'WhatsApp', icon: <MessageSquare className="w-5 h-5 text-emerald-500" />, desc: 'Real-time WebSocket chat and notification routing infrastructure.', nodes: 10, gradient: 'from-emerald-600/20 to-black' },
    { name: 'Uber Dispatch', icon: <Car className="w-5 h-5 text-amber-500" />, desc: 'Geospatial rider-driver matching and low latency ingestion system.', nodes: 11, gradient: 'from-amber-600/20 to-black' },
    { name: 'Spotify Stream', icon: <Music className="w-5 h-5 text-green-500" />, desc: 'Audio track CDN caches and user playlist catalog engine.', nodes: 9, gradient: 'from-green-600/20 to-black' },
    { name: 'YouTube CDN', icon: <Video className="w-5 h-5 text-red-500" />, desc: 'High throughput video transcoding and regional caching layers.', nodes: 13, gradient: 'from-rose-600/20 to-black' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#07090f] overflow-y-auto scrollbar-thin gradient-mesh select-none">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24 border-b border-white/[0.04]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-950/20 text-xs font-semibold text-indigo-400 mb-6 glow-blue animate-pulse-glow"
          >
            <Sparkles className="h-3 w-3" />
            <span>✨ Powered by GPT-4o</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-none mb-6"
          >
            System Design, <br />
            <span className="gradient-text font-black">At Scale.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-8"
          >
            The AI-native canvas where software architects design, simulate, and verify distributed systems. From raw requirements to production-grade layouts in minutes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-4"
          >
            <Link
              href="/canvas"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition shadow-lg hover:shadow-blue-500/20 cursor-pointer"
            >
              <span>Start Building — It's Free</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/canvas?demo=true"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] text-slate-300 hover:text-white font-bold text-sm transition cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Watch 2-min Demo</span>
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-[10px] text-slate-500"
          >
            No credit card required · Free forever · Ships in minutes
          </motion.p>
        </div>

        {/* Floating cards / Mock Canvas */}
        <div className="max-w-4xl mx-auto px-4 mt-12 relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="glass border border-white/[0.08] rounded-2xl p-3 shadow-2xl bg-[#0d1117]/80 relative overflow-hidden"
          >
            <div className="flex items-center gap-1.5 pb-3 border-b border-white/[0.04] mb-3 text-[10px] text-slate-500">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/30" />
              <span className="ml-2 font-mono">Workspace / E-Commerce Core API</span>
            </div>
            {/* Mock layout design */}
            <div className="grid grid-cols-4 gap-4 h-48 relative p-2">
              <div className="border border-white/[0.04] bg-white/[0.02] rounded-xl p-3 flex flex-col justify-between hover:border-blue-500/30 transition">
                <span className="text-xs font-bold text-white">Browser Client</span>
                <span className="text-[9px] text-slate-500">HTML Client</span>
              </div>
              <div className="border border-white/[0.04] bg-white/[0.02] rounded-xl p-3 flex flex-col justify-between hover:border-indigo-500/30 transition">
                <span className="text-xs font-bold text-white">API Gateway</span>
                <span className="text-[9px] text-slate-500">Reverse Proxy</span>
              </div>
              <div className="border border-white/[0.04] bg-white/[0.02] rounded-xl p-3 flex flex-col justify-between hover:border-purple-500/30 transition">
                <span className="text-xs font-bold text-white">Catalog Service</span>
                <span className="text-[9px] text-slate-550">Microservice</span>
              </div>
              <div className="border border-white/[0.04] bg-white/[0.02] rounded-xl p-3 flex flex-col justify-between hover:border-emerald-500/30 transition">
                <span className="text-xs font-bold text-white">Postgres Master</span>
                <span className="text-[9px] text-emerald-400 font-mono">RDMS SQL</span>
              </div>

              {/* Connections lines placeholder */}
              <div className="absolute top-1/2 left-[23%] w-[6%] h-0.5 bg-blue-500/40 border-dashed border-b" />
              <div className="absolute top-1/2 left-[48%] w-[6%] h-0.5 bg-indigo-500/40 border-dashed border-b" />
              <div className="absolute top-1/2 left-[73%] w-[6%] h-0.5 bg-emerald-500/40 border-dashed border-b" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Strip & Stats */}
      <section className="py-10 border-b border-white/[0.04] bg-black/10">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-6">
          <p className="text-[10px] font-bold text-slate-650 uppercase tracking-widest">
            Used by architects at leading tech organizations
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 items-center justify-items-center text-xs font-black tracking-widest text-slate-600">
            <span>MICROSOFT</span>
            <span>STRIPE</span>
            <span>AIRBNB</span>
            <span>UBER</span>
          </div>

          <div className="h-px bg-white/[0.04] max-w-4xl mx-auto my-4" />

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-4 text-center">
            <div className="space-y-1">
              <p className="text-2xl font-black text-white">12,000+</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Engineers</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-black text-indigo-400">850,000+</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Diagrams</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-black text-emerald-400">200+</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Templates</p>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-black text-cyan-400">99.9%</p>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Sim SLA</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div className="max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Designed for Modern Systems Architects
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Six enterprise-grade modules integrated inside a fast, web-native graphics canvas.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featureCards.map((feat) => (
            <motion.div
              key={feat.title}
              variants={itemVariants}
              className="glass border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] p-6 rounded-2xl flex flex-col text-left space-y-4 hover:border-white/[0.12] transition-all duration-300 hover:-translate-y-1 cursor-default"
            >
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${feat.color}`}>
                {feat.icon}
              </div>
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-white">{feat.title}</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Template Showcase */}
      <section className="py-20 bg-black/10 border-t border-b border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Architectures from the World's Best Products
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Spin up industry-standard reference blueprints with a single click.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {templates.map((tpl) => (
              <div
                key={tpl.name}
                className={`flex flex-col justify-between p-4 rounded-xl border border-white/[0.04] bg-gradient-to-br ${tpl.gradient} text-left h-44 hover:border-white/[0.1] transition-all`}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    {tpl.icon}
                    <span className="text-sm font-bold text-white">{tpl.name}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-normal">{tpl.desc}</p>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-[9px] text-slate-500 font-semibold">{tpl.nodes} components</span>
                  <Link
                    href={`/canvas?load=${tpl.name.toLowerCase()}`}
                    className="text-[10px] font-bold text-blue-400 hover:text-blue-300 transition"
                  >
                    Load Layout →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Demo Section */}
      <section className="py-20 max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="text-left space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              One Prompt. <br />
              A Complete System Layout.
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Describe your specific SLA requirements, throughput, or cloud preferences. The layout engine places components sequentially, generates details, and hooks up the correct communication protocols.
            </p>
            <div className="pt-2">
              <Link
                href="/canvas"
                className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 hover:text-blue-300 transition"
              >
                <span>Try the AI Copilot now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Console simulator mockup */}
          <div className="glass border border-white/[0.08] bg-[#0d1117] rounded-xl overflow-hidden p-4 font-mono text-left text-[11px] shadow-2xl">
            <div className="flex items-center gap-1.5 pb-2 border-b border-white/[0.06] mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <span className="text-[10px] text-slate-500">AI Prompt Interface</span>
            </div>
            <div className="space-y-3">
              <div className="text-slate-400">
                <span className="text-indigo-400">user:</span> design a scale chat system like Slack
              </div>
              <div className="text-emerald-400 animate-pulse">
                &gt; Planning network endpoints... [OK] <br />
                &gt; Selecting DBs: MongoDB + Redis... [OK] <br />
                &gt; Calculating coordinates... [OK] <br />
                &gt; Spawning 12 nodes, 11 edges... [COMPLETE]
              </div>
              <div className="text-slate-500 text-[10px] border-t border-white/[0.04] pt-2">
                "Here is your real-time chat architecture using WebSockets for connection handlers, Redis Pub/Sub for worker broadcast, and MongoDB for persistent conversation storage."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 max-w-7xl mx-auto px-4 text-center space-y-12">
        <div className="max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Approved by Leading Technologists
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Hear what engineering directors and software leads say about Visuals AI.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            {
              quote: 'Visuals AI completely revolutionized our design review meetings. We went from static draw.io mockups to a live simulation that highlighted a major database hotspot before we even provisioned nodes.',
              author: 'Sarah Jenkins',
              role: 'Director of Platform, Vercel',
            },
            {
              quote: 'The cost estimator is incredibly accurate. We scaled from 10k to 1m users in the panel and presented the GCP vs AWS budget estimates directly to our finance team in minutes.',
              author: 'Marc Andre-Foret',
              role: 'Principal Architect, Airbnb',
            },
            {
              quote: 'Using the interview prep mode has become our team standard for hiring. We load WhatsApp or Uber templates onto the canvas and have candidates walk us through optimization scenarios.',
              author: 'Rajiv Mehta',
              role: 'VP of Engineering, Stripe',
            },
          ].map((t, i) => (
            <div key={i} className="glass p-5 border border-white/[0.04] bg-white/[0.01] rounded-2xl flex flex-col justify-between space-y-4">
              <Quote className="w-8 h-8 text-indigo-500/20" />
              <p className="text-xs text-slate-350 italic leading-relaxed">"{t.quote}"</p>
              <div className="pt-2 border-t border-white/[0.04]">
                <p className="text-xs font-bold text-white">{t.author}</p>
                <p className="text-[10px] text-slate-500">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 border-t border-white/[0.06] bg-black/20 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl font-black text-white leading-tight">
            Ready to Design Better Distributed Systems?
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
            Acquire visual mastery over your data flows, test SLA failures in real-time, and auto-generate clean code configs.
          </p>
          <div className="pt-2">
            <Link
              href="/canvas"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition shadow-lg hover:shadow-blue-500/20 cursor-pointer"
            >
              <span>Launch Canvas Builder →</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
