'use client';

import { useState, useEffect } from 'react';
import { Moon, Sun, Bell, LogOut, User, ChevronDown, Sparkles } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface HeaderProps {
  userEmail?: string;
}

export default function Header({ userEmail }: HeaderProps) {
  const router = useRouter();
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Initialize dark mode from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('contextai-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved ? saved === 'dark' : prefersDark;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('contextai-theme', next ? 'dark' : 'light');
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast.success('Signed out successfully');
    router.push('/login');
    router.refresh();
  };

  const initials = userEmail ? userEmail[0].toUpperCase() : 'U';

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--card-border)] bg-[var(--card)] backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg btn-gradient flex items-center justify-center shadow-md">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="font-bold text-[var(--foreground)] text-lg leading-none">ContextAI</span>
            <p className="text-[10px] text-[var(--muted)] leading-none mt-0.5 hidden sm:block">
              Turn context into powerful communication
            </p>
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Dark mode */}
          <button
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--muted)] hover:bg-gray-100 dark:hover:bg-slate-700 transition-smooth"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notification bell */}
          <button
            aria-label="Notifications"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--muted)] hover:bg-gray-100 dark:hover:bg-slate-700 transition-smooth"
          >
            <Bell className="w-4 h-4" />
          </button>

          {/* User avatar dropdown */}
          <div className="relative ml-1">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 py-1.5 px-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-smooth"
            >
              <div className="w-8 h-8 rounded-full btn-gradient flex items-center justify-center text-white text-sm font-semibold shadow">
                {initials}
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-[var(--muted)] hidden sm:block" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 card py-1 shadow-xl animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-2.5 border-b border-[var(--card-border)]">
                  <p className="text-xs text-[var(--muted)]">Signed in as</p>
                  <p className="text-sm font-medium text-[var(--foreground)] truncate">{userEmail}</p>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-[var(--foreground)] hover:bg-gray-50 dark:hover:bg-slate-700 transition-smooth"
                >
                  <User className="w-4 h-4 text-[var(--muted)]" />
                  My Account
                </button>
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-smooth"
                >
                  <LogOut className="w-4 h-4" />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close */}
      {menuOpen && (
        <div className="fixed inset-0 z-[-1]" onClick={() => setMenuOpen(false)} />
      )}
    </header>
  );
}
