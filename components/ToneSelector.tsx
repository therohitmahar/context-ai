'use client';

import clsx from 'clsx';
import type { Tone } from '@/types';

const TONES: Tone[] = ['Professional', 'Friendly', 'Confident', 'Short & Direct'];

interface ToneSelectorProps {
  value: Tone;
  onChange: (tone: Tone) => void;
}

export default function ToneSelector({ value, onChange }: ToneSelectorProps) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-widest text-[var(--muted)] uppercase mb-3">
        Select Tone
      </p>
      <div className="flex flex-wrap gap-2">
        {TONES.map(tone => (
          <button
            key={tone}
            type="button"
            onClick={() => onChange(tone)}
            className={clsx(
              'px-4 py-2 rounded-full text-sm font-medium transition-smooth border',
              value === tone
                ? 'btn-gradient text-white border-transparent shadow-md'
                : 'border-[var(--card-border)] text-[var(--foreground)] hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 bg-transparent'
            )}
          >
            {tone}
          </button>
        ))}
      </div>
    </div>
  );
}
