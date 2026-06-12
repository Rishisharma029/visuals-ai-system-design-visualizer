'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sparkles,
  LayoutDashboard,
  HelpCircle,
  GitCompare,
  BookOpen,
  Layers,
  Library,
  Menu,
  X,
  User,
} from 'lucide-react';
import NotificationBell from '../ui/NotificationBell';
import { useInterviewTimer } from '@/app/hooks/useInterviewTimer';

const links = [
  { href: '/canvas', label: 'Canvas', icon: Layers },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/templates', label: 'Templates', icon: BookOpen },
  { href: '/library', label: 'Library', icon: Library },
  { href: '/interview', label: 'Interview', icon: HelpCircle },
  { href: '/compare', label: 'Compare', icon: GitCompare },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Mount global interview timer
  useInterviewTimer();

  return (
    <nav className="shrink-0 w-full border-b border-white/[0.06] bg-[#07090f]/90 backdrop-blur-xl select-none z-50 font-sans">
      <div className="flex h-12 items-center justify-between px-4 sm:px-6">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-blue-600 group-hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/25">
            <Sparkles className="h-3.5 w-3.5 text-white" />
          </div>
          <span className="text-[14px] font-bold text-white group-hover:text-blue-400 transition-colors tracking-tight">
            Visuals<span className="text-blue-400">AI</span>
          </span>
        </Link>

        {/* Center: Nav links (Desktop) */}
        <div className="hidden md:flex items-center gap-0.5">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[12px] font-medium transition-all whitespace-nowrap
                  ${
                    isActive
                      ? 'bg-white/[0.08] text-white'
                      : 'text-slate-500 hover:text-slate-200 hover:bg-white/[0.04]'
                  }
                `}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right: NotificationBell + CTA + Mobile Hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <NotificationBell />

          <Link
            href="/canvas"
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[12px] font-semibold transition-all shadow-md shadow-blue-500/20 hover:shadow-blue-500/30"
          >
            <Layers className="h-3.5 w-3.5" />
            <span className="hidden sm:block">Build</span>
          </Link>

          {/* User profile placeholder */}
          <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-white/10 transition cursor-pointer">
            <User className="w-3.5 h-3.5" />
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.04]"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/[0.06] bg-[#07090f]/95 p-3 space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all
                  ${
                    isActive
                      ? 'bg-white/[0.08] text-white'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                  }
                `}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
