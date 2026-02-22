'use client';

import { useState, useCallback } from 'react';
import type { Tone, Generation } from '@/types';
import ContextInput from '@/components/ContextInput';
import InstructionPanel from '@/components/InstructionPanel';
import OutputCard from '@/components/OutputCard';
import RecentTransformations from '@/components/RecentTransformations';
import toast from 'react-hot-toast';

interface DashboardClientProps {
  initialGenerations: Generation[];
  userEmail: string;
}

export default function DashboardClient({
  initialGenerations,
  userEmail,
}: DashboardClientProps) {
  // Form state
  const [context, setContext] = useState('');
  const [instruction, setInstruction] = useState('');
  const [tone, setTone] = useState<Tone>('Professional');
  const [wordCount, setWordCount] = useState(250);

  // Output state
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Recent generations list
  const [generations, setGenerations] = useState<Generation[]>(initialGenerations);

  const callGenerate = useCallback(async () => {
    if (!context.trim()) {
      toast.error('Please paste some context first.');
      return;
    }
    if (!instruction.trim()) {
      toast.error('Please enter an instruction for the AI.');
      return;
    }

    setLoading(true);
    setOutput('');
    setIsEditing(false);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ context, instruction, tone, wordCount }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Generation failed.');
      }

      setOutput(data.output);

      // Prepend the new generation to the recent list
      if (data.id) {
        const newGen: Generation = {
          id: data.id,
          user_id: '',
          context,
          instruction,
          tone,
          length: String(wordCount),
          output: data.output,
          title: data.title || instruction.slice(0, 40),
          created_at: new Date().toISOString(),
        };
        setGenerations(prev => [newGen, ...prev].slice(0, 9));
      }

      toast.success('Response generated!');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, [context, instruction, tone, wordCount]);

  const handleSelectGeneration = (gen: Generation) => {
    setContext(gen.context);
    setInstruction(gen.instruction);
    setTone(gen.tone as Tone);
    setWordCount(parseInt(gen.length) || 250);
    setOutput(gen.output);
    setIsEditing(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--foreground)]">Workspace</h1>
          <p className="text-[var(--muted)] mt-1 text-sm">
            Refine and transform your data with advanced AI assistance.
          </p>
        </div>

        {/* Two-column workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
          <ContextInput value={context} onChange={setContext} />
          <InstructionPanel
            instruction={instruction}
            tone={tone}
            wordCount={wordCount}
            loading={loading}
            onInstructionChange={setInstruction}
            onToneChange={setTone}
            onWordCountChange={setWordCount}
            onGenerate={callGenerate}
          />
        </div>

        {/* AI Result section */}
        <div className="mb-10">
          <OutputCard
            output={output}
            loading={loading}
            isEditing={isEditing}
            onEdit={setOutput}
            onToggleEdit={() => setIsEditing(e => !e)}
            onRegenerate={callGenerate}
          />
        </div>

        {/* Recent Transformations */}
        <RecentTransformations
          generations={generations}
          onSelect={handleSelectGeneration}
        />
      </div>
    </main>
  );
}
