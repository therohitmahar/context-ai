'use client';

import { useRef, useState } from 'react';
import { FileText, Link2, X, Loader2 } from 'lucide-react';
import clsx from 'clsx';

const MAX_CHARS = 5000;

interface ContextInputProps {
  value: string;
  onChange: (val: string) => void;
}

export default function ContextInput({ value, onChange }: ContextInputProps) {
  const [importing, setImporting] = useState(false);
  const [urlModalOpen, setUrlModalOpen] = useState(false);
  const [url, setUrl] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = ev => {
      const text = (ev.target?.result as string) ?? '';
      onChange(text.slice(0, MAX_CHARS));
    };
    reader.readAsText(file);
    // Reset so same file can be re-uploaded
    e.target.value = '';
  };

  const handleImportUrl = async () => {
    if (!url.trim()) return;
    setImporting(true);
    try {
      const res = await fetch(`/api/fetch-url?url=${encodeURIComponent(url)}`);
      if (!res.ok) throw new Error('Failed to fetch URL');
      const { text } = await res.json();
      onChange(text.slice(0, MAX_CHARS));
      setUrlModalOpen(false);
      setUrl('');
    } catch {
      // Fallback: show the URL itself as context
      onChange(`Source: ${url}`);
      setUrlModalOpen(false);
      setUrl('');
    } finally {
      setImporting(false);
    }
  };

  const remaining = MAX_CHARS - value.length;

  return (
    <div className="card p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold tracking-widest text-[var(--muted)] uppercase">
          Paste Context
        </p>
        <span
          className={clsx(
            'text-xs font-medium',
            remaining < 200 ? 'text-amber-500' : 'text-[var(--muted)]'
          )}
        >
          {value.length} / {MAX_CHARS} characters
        </span>
      </div>

      {/* Textarea */}
      <textarea
        id="context-input"
        value={value}
        onChange={e => onChange(e.target.value.slice(0, MAX_CHARS))}
        placeholder="Paste emails, articles, LinkedIn profiles, meeting notes, or any text to provide context for the AI…"
        rows={12}
        className="w-full resize-none bg-transparent text-sm text-[var(--foreground)] placeholder-[var(--muted)] focus:outline-none leading-relaxed"
      />

      {/* Bottom actions */}
      <div className="flex items-center gap-2 pt-1 border-t border-[var(--card-border)]">
        <input
          ref={fileRef}
          type="file"
          accept=".txt,.md,.csv,.json"
          className="hidden"
          onChange={handleFileUpload}
        />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--card-border)] text-xs font-medium text-[var(--foreground)] hover:bg-gray-50 dark:hover:bg-slate-700 transition-smooth"
        >
          <FileText className="w-3.5 h-3.5 text-[var(--muted)]" />
          Upload Document
        </button>
        <button
          type="button"
          onClick={() => setUrlModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--card-border)] text-xs font-medium text-[var(--foreground)] hover:bg-gray-50 dark:hover:bg-slate-700 transition-smooth"
        >
          <Link2 className="w-3.5 h-3.5 text-[var(--muted)]" />
          Import URL
        </button>
      </div>

      {/* URL Import Modal */}
      {urlModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="card w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[var(--foreground)]">Import from URL</h3>
              <button
                onClick={() => setUrlModalOpen(false)}
                className="text-[var(--muted)] hover:text-[var(--foreground)] transition-smooth"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="url"
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="https://example.com/article"
              className="w-full px-3 py-2.5 rounded-xl border border-[var(--card-border)] bg-[var(--background)] text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 placeholder-[var(--muted)]"
              onKeyDown={e => e.key === 'Enter' && handleImportUrl()}
            />
            <div className="flex gap-2">
              <button
                onClick={() => setUrlModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl border border-[var(--card-border)] text-sm font-medium text-[var(--foreground)] hover:bg-gray-50 dark:hover:bg-slate-700 transition-smooth"
              >
                Cancel
              </button>
              <button
                onClick={handleImportUrl}
                disabled={importing || !url.trim()}
                className="flex-1 py-2.5 rounded-xl btn-gradient text-white text-sm font-medium flex items-center justify-center gap-2"
              >
                {importing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Importing…
                  </>
                ) : (
                  'Import'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
