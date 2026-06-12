'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Check, Info, AlertTriangle, AlertCircle } from 'lucide-react';

interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  type: 'success' | 'warning' | 'info' | 'error';
  read: boolean;
}

const initialNotifications: NotificationItem[] = [
  { id: '1', title: 'Simulation complete', body: 'Avg latency: 94ms across 8 hops', time: '2m ago', type: 'success', read: false },
  { id: '2', title: 'AI Generated Architecture', body: 'Netflix streaming architecture ready', time: '15m ago', type: 'info', read: false },
  { id: '3', title: 'Architecture Score: 87/100', body: '3 improvements detected', time: '1h ago', type: 'warning', read: true },
  { id: '4', title: 'Export complete', body: 'PDF downloaded successfully', time: '2h ago', type: 'success', read: true },
  { id: '5', title: 'Analysis complete', body: 'Found 2 single points of failure', time: '3h ago', type: 'warning', read: true },
  { id: '6', title: 'Diagram saved', body: 'Auto-saved 847 nodes', time: '1d ago', type: 'info', read: true },
];

export default function NotificationBell() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const toggleOpen = () => setIsOpen((prev) => !prev);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const toggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <Check className="w-4 h-4 text-emerald-400" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-rose-400" />;
      default:
        return <Info className="w-4 h-4 text-blue-400" />;
    }
  };

  const getBadgeBg = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-emerald-500/10 border-emerald-500/20';
      case 'warning':
        return 'bg-amber-500/10 border-amber-500/20';
      case 'error':
        return 'bg-rose-500/10 border-rose-500/20';
      default:
        return 'bg-blue-500/10 border-blue-500/20';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleOpen}
        className="relative p-2 rounded-lg hover:bg-white/[0.06] transition text-slate-400 hover:text-white focus:outline-none"
        title="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center border border-[#07090f] text-[7px] text-white font-bold animate-pulse-glow">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-80 glass rounded-xl border border-white/[0.08] shadow-2xl overflow-hidden z-50"
          >
            <div className="p-3 border-b border-white/[0.06] flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">Notifications</span>
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-[10px] text-blue-400 hover:text-blue-300 font-medium transition cursor-pointer"
                >
                  Mark all read
                </button>
              )}
            </div>

            <div className="max-h-64 overflow-y-auto divide-y divide-white/[0.04] scrollbar-thin">
              {notifications.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500">No notifications</div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => toggleRead(notification.id)}
                    className={`p-3 transition cursor-pointer flex gap-3 text-left ${
                      notification.read ? 'opacity-60 bg-transparent' : 'bg-white/[0.02] hover:bg-white/[0.04]'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${getBadgeBg(
                        notification.type
                      )}`}
                    >
                      {getIcon(notification.type)}
                    </div>
                    <div className="flex-1 space-y-0.5 min-w-0">
                      <div className="flex items-center justify-between gap-1.5">
                        <p className="text-xs font-medium text-slate-200 truncate">
                          {notification.title}
                        </p>
                        <span className="text-[9px] text-slate-500 shrink-0">
                          {notification.time}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 line-clamp-2">
                        {notification.body}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
