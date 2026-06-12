import React from 'react';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-900 bg-slate-950 py-6 text-slate-500 text-xs select-none">
      <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Visuals AI. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/canvas" className="hover:text-slate-300">Canvas Builder</Link>
          <span className="text-slate-800">|</span>
          <Link href="/templates" className="hover:text-slate-300">Architecture Templates</Link>
          <span className="text-slate-800">|</span>
          <Link href="/interview" className="hover:text-slate-300">Interview Practice</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
