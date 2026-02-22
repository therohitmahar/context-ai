import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import Header from '@/components/Header';
import DashboardClient from './DashboardClient';
import type { Generation } from '@/types';

/**
 * Dashboard server page.
 * - Validates user session (middleware also does this, but explicit is better)
 * - Pre-fetches recent generations server-side for instant load
 * - Renders layout: Header + DashboardClient
 */
export default async function DashboardPage() {
  const supabase = await createClient();

  // Get current user
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login');
  }

  // Fetch recent generations server-side (latest 9)
  const { data: generations } = await supabase
    .from('generations')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(9);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header userEmail={user.email} />
      <DashboardClient
        initialGenerations={(generations as Generation[]) ?? []}
        userEmail={user.email ?? ''}
      />
      {/* Footer */}
      <footer className="border-t border-[var(--card-border)] bg-[var(--card)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--muted)]">
            © 2024 ContextAI. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Documentation', 'API Reference', 'Privacy Policy'].map(link => (
              <a
                key={link}
                href="#"
                className="text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-smooth"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
