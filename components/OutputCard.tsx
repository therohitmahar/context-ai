'use client';

import { useState } from 'react';
import { Copy, RefreshCw, Pencil, Check, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import clsx from 'clsx';

interface OutputCardProps {
  output: string;
  loading: boolean;
  isEditing: boolean;
  onEdit: (val: string) => void;
  onToggleEdit: () => void;
  onRegenerate: () => void;
}

// Skeleton loading component
function Skeleton() {
  return (
    <div className="space-y-3 p-2">
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-4 w-[92%]" />
      <div className="skeleton h-4 w-[85%]" />
      <div className="skeleton h-4 w-[78%] mt-4" />
      <div className="skeleton h-4 w-[90%]" />
      <div className="skeleton h-4 w-[60%]" />
    </div>
  );
}

export default function OutputCard({
  output,
  loading,
  isEditing,
  onEdit,
  onToggleEdit,
  onRegenerate,
}: OutputCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      {/* Section header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-[var(--foreground)]">AI-Generated Result</h2>
        {!loading && output && (
          <div className="flex items-center gap-1">
            <button
              id="copy-btn"
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--card-border)] text-xs font-medium text-[var(--foreground)] hover:bg-gray-50 dark:hover:bg-slate-700 transition-smooth"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-green-500" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-[var(--muted)]" />
              )}
              {copied ? 'Copied!' : 'Copy'}
            </button>
            <button
              id="regenerate-btn"
              onClick={onRegenerate}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--card-border)] text-xs font-medium text-[var(--foreground)] hover:bg-gray-50 dark:hover:bg-slate-700 transition-smooth"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[var(--muted)]" />
              Regenerate
            </button>
            <button
              id="edit-btn"
              onClick={onToggleEdit}
              className={clsx(
                'flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-smooth',
                isEditing
                  ? 'border-blue-400 text-blue-600 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-[var(--card-border)] text-[var(--foreground)] hover:bg-gray-50 dark:hover:bg-slate-700'
              )}
            >
              <Pencil className="w-3.5 h-3.5" />
              {isEditing ? 'Done' : 'Edit'}
            </button>
          </div>
        )}
      </div>

      {/* Output area */}
      <div className="card p-6 min-h-[200px]">
        {loading ? (
          <Skeleton />
        ) : output ? (
          isEditing ? (
            <textarea
              value={output}
              onChange={e => onEdit(e.target.value)}
              className="w-full min-h-[200px] resize-none bg-transparent text-sm text-[var(--foreground)] leading-relaxed focus:outline-none"
              autoFocus
            />
          ) : (
            <div className="text-sm text-[var(--foreground)] leading-relaxed whitespace-pre-wrap">
              {output}
            </div>
          )
        ) : (
          <div className="flex flex-col items-center justify-center h-40 gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-slate-700 flex items-center justify-center">
              <FileText className="w-6 h-6 text-[var(--muted)]" />
            </div>
            <div className="text-center">
              <p className="text-[var(--muted)] text-sm font-medium">The output will appear here…</p>
              <p className="text-[var(--muted)] text-xs mt-1 opacity-70">
                Paste context and give an instruction to get started
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
