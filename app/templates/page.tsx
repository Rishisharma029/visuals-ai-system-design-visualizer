'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { architectureTemplates } from '@/app/data/templates';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Play, BookOpen, Layers, Sparkles, Filter, Info } from 'lucide-react';
import { toast } from 'sonner';

export default function TemplatesPage() {
  const router = useRouter();
  const { loadTemplate } = useCanvasStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleLoadTemplate = (template: typeof architectureTemplates[0]) => {
    loadTemplate(template);
    toast.success(`Loaded "${template.name}" template onto canvas!`);
    router.push('/canvas');
  };

  const categories = ['all', 'Media Streaming', 'Social Network', 'Messaging', 'Geospatial Systems', 'E-Commerce'];

  const filteredTemplates = architectureTemplates.filter((t) => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || t.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-[#07090f] p-6 md:p-10 select-none font-sans">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-10 relative z-10">
        
        {/* Header */}
        <div className="border-b border-white/[0.06] pb-8 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Reference Architectures</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent tracking-tight">
              System Design Templates
            </h1>
            <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
              Explore pre-built interactive architectures designed by industry experts. Load them directly to your sandbox to simulate request traffic, inject failures, and estimate cloud costs.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search templates (e.g. Netflix, Uber)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white/[0.02] border border-white/[0.08] rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.04] transition-all"
              />
            </div>
            
            {/* Category Select */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500 flex items-center gap-1 mr-2">
                <Filter className="w-3 h-3" /> Filter:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize border transition-all duration-200 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/15'
                      : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                  }`}
                >
                  {cat === 'all' ? 'All templates' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <AnimatePresence mode="popLayout">
          {filteredTemplates.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center py-24 text-slate-500 border border-dashed border-white/[0.08] rounded-3xl bg-white/[0.01]"
            >
              <BookOpen className="h-10 w-10 mx-auto text-slate-650 mb-3" />
              <h3 className="text-slate-300 font-semibold mb-1">No templates found</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">Try checking your spelling or adjusting your filter categories.</p>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredTemplates.map((template) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  key={template.id}
                  className="group flex flex-col justify-between p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-md hover:border-blue-500/30 hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden shadow-xl"
                >
                  {/* Subtle color overlay based on difficulty */}
                  <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl pointer-events-none ${
                    template.difficulty === 'advanced' 
                      ? 'bg-rose-500/5' 
                      : template.difficulty === 'intermediate'
                      ? 'bg-amber-500/5'
                      : 'bg-emerald-500/5'
                  }`} />

                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl filter drop-shadow-md select-none">{template.icon}</span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
                        template.difficulty === 'advanced'
                          ? 'bg-red-950/20 border-red-900/50 text-red-400'
                          : template.difficulty === 'intermediate'
                          ? 'bg-amber-950/20 border-amber-900/50 text-amber-400'
                          : 'bg-emerald-950/20 border-emerald-900/50 text-emerald-400'
                      }`}>
                        {template.difficulty}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-100 mt-4 group-hover:text-blue-400 transition-colors">
                      {template.name}
                    </h3>
                    <p className="text-[10px] text-blue-400/80 font-semibold mt-1 uppercase tracking-wider">{template.category}</p>
                    <p className="text-xs text-slate-400 mt-3.5 leading-relaxed line-clamp-3">
                      {template.description}
                    </p>
                  </div>

                  {/* Template Meta Info */}
                  <div className="mt-5 pt-4 border-t border-white/[0.04] flex items-center justify-between text-[11px] text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-slate-650" />
                      <span>{template.nodes.length} Components</span>
                    </span>
                    <span className="flex items-center gap-1" title={template.explanation}>
                      <Info className="w-3.5 h-3.5 text-slate-650" />
                      <span>Docs Ready</span>
                    </span>
                  </div>

                  {/* Load CTA */}
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => handleLoadTemplate(template)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md shadow-blue-500/10 hover:shadow-blue-500/25 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      <span>Launch in Canvas</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
