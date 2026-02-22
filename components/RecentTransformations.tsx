'use client';

import { FileText, Megaphone, MessageSquare, Zap } from 'lucide-react';
import type { Generation } from '@/types';
import { formatTimeAgo, getToneColor } from '@/lib/utils';
import clsx from 'clsx';

const TONE_ICONS: Record<string, React.ElementType> = {
  Professional: FileText,
  Friendly: MessageSquare,
  Confident: Megaphone,
  'Short & Direct': Zap,
};

interface RecentTransformationsProps {
  generations: Generation[];
  onSelect: (generation: Generation) => void;
}

export default function RecentTransformations({
  generations,
  onSelect,
}: RecentTransformationsProps) {
  if (generations.length === 0) return null;

  return (
    <div>
      <p className="text-xs font-semibold tracking-widest text-[var(--muted)] uppercase mb-4">
        Recent Transformations
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {generations.map(gen => {
          const Icon = TONE_ICONS[gen.tone] ?? FileText;
          const colorClass = getToneColor(gen.tone);

          return (
            <button
              key={gen.id}
              type="button"
              onClick={() => onSelect(gen)}
              className="card p-4 text-left hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-smooth group"
            >
              <div className="flex items-start gap-3">
                <div
                  className={clsx(
                    'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0',
                    colorClass
                  )}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--foreground)] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-smooth truncate">
                    {gen.title || 'Untitled'}
                  </p>
                  <p className="text-xs text-[var(--muted)] mt-0.5">
                    {formatTimeAgo(gen.created_at)} · {gen.tone}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
