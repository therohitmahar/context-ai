'use client';

import { Loader2, Sparkles } from 'lucide-react';
import type { Tone } from '@/types';
import ToneSelector from './ToneSelector';
import WordCountSelector from './LengthSelector';

interface InstructionPanelProps {
  instruction: string;
  tone: Tone;
  wordCount: number;
  loading: boolean;
  onInstructionChange: (val: string) => void;
  onToneChange: (tone: Tone) => void;
  onWordCountChange: (count: number) => void;
  onGenerate: () => void;
}

export default function InstructionPanel({
  instruction,
  tone,
  wordCount,
  loading,
  onInstructionChange,
  onToneChange,
  onWordCountChange,
  onGenerate,
}: InstructionPanelProps) {
  return (
    <div className="card p-5 flex flex-col gap-6">
      {/* Instruction input */}
      <div>
        <p className="text-xs font-semibold tracking-widest text-[var(--muted)] uppercase mb-3">
          What should AI do?
        </p>
        <input
          id="instruction-input"
          type="text"
          value={instruction}
          onChange={e => onInstructionChange(e.target.value)}
          placeholder="e.g., Rewrite this into a friendly LinkedIn post…"
          className="w-full px-4 py-3 rounded-xl border border-[var(--card-border)] bg-[var(--background)] text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-smooth placeholder-[var(--muted)]"
        />
      </div>

      {/* Tone selector */}
      <ToneSelector value={tone} onChange={onToneChange} />

      {/* Word count selector */}
      <WordCountSelector value={wordCount} onChange={onWordCountChange} />

      {/* Generate button */}
      <button
        id="generate-btn"
        type="button"
        onClick={onGenerate}
        disabled={loading}
        className="w-full py-4 rounded-2xl btn-gradient text-white font-semibold text-base flex items-center justify-center gap-2.5 mt-auto"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Generating…
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Response
          </>
        )}
      </button>
    </div>
  );
}
