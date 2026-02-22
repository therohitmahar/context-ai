import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { generateContent, generateTitle } from '@/lib/gemini';
import { sanitizeInput } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    // 1. Validate user session
    const supabase = await createClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized. Please sign in.' },
        { status: 401 }
      );
    }

    // 2. Parse and validate request body
    const body = await request.json();
    const { context, instruction, tone, wordCount } = body;

    if (!context || !instruction || !tone || !wordCount) {
      return NextResponse.json(
        { error: 'Missing required fields: context, instruction, tone, wordCount.' },
        { status: 400 }
      );
    }

    // 3. Sanitize inputs
    const cleanContext = sanitizeInput(String(context).slice(0, 5000));
    const cleanInstruction = sanitizeInput(String(instruction).slice(0, 500));
    const cleanTone = sanitizeInput(String(tone).slice(0, 50));
    const cleanWordCount = Math.min(Math.max(parseInt(String(wordCount), 10) || 250, 10), 2000);

    // 4. Validate tone and length values
    const validTones = ['Professional', 'Friendly', 'Confident', 'Short & Direct'];
    if (!validTones.includes(cleanTone)) {
      return NextResponse.json({ error: 'Invalid tone value.' }, { status: 400 });
    }

    // 5. Call Gemini API (server-side only)
    const output = await generateContent(
      cleanContext,
      cleanInstruction,
      cleanTone,
      cleanWordCount
    );

    // 6. Auto-generate a short title
    const title = await generateTitle(cleanInstruction);

    // 7. Save to Supabase database
    const { data: generation, error: dbError } = await supabase
      .from('generations')
      .insert({
        user_id: user.id,
        context: cleanContext,
        instruction: cleanInstruction,
        tone: cleanTone,
        length: String(cleanWordCount),
        output,
        title,
      })
      .select('id')
      .single();

    if (dbError) {
      // Non-fatal: return output even if save fails
      console.error('Failed to save generation:', dbError.message);
      return NextResponse.json({ output, id: null, title });
    }

    return NextResponse.json({ output, id: generation.id, title });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'An unexpected error occurred.';
    console.error('Generate API error:', message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// Reject non-POST methods
export async function GET() {
  return NextResponse.json({ error: 'Method not allowed.' }, { status: 405 });
}
