'use client';

import clsx from 'clsx';

const PRESETS = [
  { label: 'Short', value: 100 },
  { label: 'Medium', value: 250 },
  { label: 'Detailed', value: 500 },
];

interface WordCountSelectorProps {
  value: number;
  onChange: (count: number) => void;
}

export default function WordCountSelector({ value, onChange }: WordCountSelectorProps) {
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const n = parseInt(e.target.value, 10);
    if (!isNaN(n) && n > 0) onChange(Math.min(n, 2000));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-semibold tracking-widest text-[var(--muted)] uppercase">
          Output Length
        </p>
        <div className="flex items-center gap-1.5">
          <input
            type="number"
            min={10}
            max={2000}
            value={value}
            onChange={handleInput}
            className="w-20 px-2 py-1 rounded-lg border border-[var(--card-border)] bg-[var(--background)] text-sm text-[var(--foreground)] text-center focus:outline-none focus:ring-2 focus:ring-blue-500 transition-smooth"
          />
          <span className="text-xs text-[var(--muted)]">words</span>
        </div>
      </div>

      {/* Preset buttons */}
      <div className="flex rounded-xl border border-[var(--card-border)] overflow-hidden">
        {PRESETS.map((preset, i) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => onChange(preset.value)}
            className={clsx(
              'flex-1 py-2 text-sm font-medium transition-smooth',
              i !== 0 && 'border-l border-[var(--card-border)]',
              value === preset.value
                ? 'bg-[var(--foreground)] text-[var(--card)] font-semibold'
                : 'bg-transparent text-[var(--foreground)] hover:bg-gray-50 dark:hover:bg-slate-700'
            )}
          >
            {preset.label}
            <span className="block text-[10px] opacity-60 leading-none mt-0.5">{preset.value}w</span>
          </button>
        ))}
      </div>
    </div>
  );
}
