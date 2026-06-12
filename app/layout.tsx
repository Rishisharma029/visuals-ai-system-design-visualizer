import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from './components/layout/Navbar';
import ToasterProvider from './components/ui/Toaster';
import CommandPalette from './components/ui/CommandPalette';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Visuals AI — Interactive System Design Visualizer',
  description: 'Design, analyze, and simulate production-grade software architectures with live traffic simulation, chaos testing, AWS cost estimation, and AI assistance.',
  keywords: ['system design', 'architecture', 'visualizer', 'AI', 'AWS', 'cloud'],
};

export const viewport: Viewport = {
  themeColor: '#07090f',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="h-full flex flex-col bg-[#07090f] text-slate-100 font-sans overflow-hidden">
        <Navbar />
        <main className="flex-1 flex flex-col overflow-hidden min-h-0">
          {children}
        </main>
        <CommandPalette />
        <ToasterProvider />
      </body>
    </html>
  );
}
