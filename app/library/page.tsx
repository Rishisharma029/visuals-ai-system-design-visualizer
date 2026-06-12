'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCanvasStore } from '@/app/stores/canvasStore';
import { libraryArchitectures } from '@/app/data/library';
import { Search, GitFork, Heart, Share2 } from 'lucide-react';

export default function LibraryPage() {
  const router = useRouter();
  const { loadTemplate } = useCanvasStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTag, setFilterTag] = useState<string>('all');

  const handleFork = (template: typeof libraryArchitectures[0]['template']) => {
    loadTemplate(template);
    router.push('/canvas');
  };

  // Compile all unique tags
  const allTags = ['all', ...Array.from(new Set(libraryArchitectures.flatMap((x) => x.tags)))];

  const filteredDesigns = libraryArchitectures.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = filterTag === 'all' || item.tags.includes(filterTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="flex-1 overflow-y-auto bg-slate-950 p-6 md:p-10 select-none">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="border-b border-slate-900 pb-6 space-y-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Public Architecture Library</h1>
            <p className="text-xs text-slate-400 mt-1">
              Explore custom architectures constructed by the community. Inspect layouts, review caching blueprints, and fork them.
            </p>
          </div>

          {/* Search and Tag filter clouds */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search community designs or authors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
            
            <div className="flex flex-wrap gap-1.5">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setFilterTag(tag)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold capitalize border transition-colors ${
                    filterTag === tag
                      ? 'bg-blue-600 border-blue-500 text-white'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Community List */}
        {filteredDesigns.length === 0 ? (
          <div className="text-center py-20 text-slate-500 border border-dashed border-slate-900 rounded-2xl">
            <Share2 className="h-8 w-8 mx-auto text-slate-600 mb-2 animate-bounce" />
            <p className="text-sm">No architectures matched your search query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDesigns.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between p-5 rounded-2xl border border-slate-900 bg-slate-900/15 hover:border-slate-800 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-semibold text-slate-300">@{item.author}</span>
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>

                  <h3 className="text-sm font-bold text-white mt-3 leading-snug">
                    {item.name}
                  </h3>
                  
                  <p className="text-[11px] text-slate-400 mt-2.5 leading-relaxed">
                    {item.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-slate-900 border border-slate-850 text-[9px] text-slate-400 font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="mt-6 pt-4 border-t border-slate-900/50 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1 hover:text-rose-500 cursor-pointer">
                      <Heart className="h-3.5 w-3.5" />
                      <span>{item.likes}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5 text-slate-500" />
                      <span>{item.forks}</span>
                    </span>
                  </div>

                  <button
                    onClick={() => handleFork(item.template)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-[10px] transition-all shadow-md shadow-blue-500/10"
                  >
                    <GitFork className="h-3 w-3" />
                    <span>Fork Architecture</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
