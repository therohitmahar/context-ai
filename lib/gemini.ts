import Groq from 'groq-sdk';

/**
 * Groq AI integration — replaces Gemini while keeping the same exported API.
 * Uses llama-3.3-70b-versatile: fast, free tier, excellent quality.
 * This module is SERVER-SIDE ONLY — never import in client components.
 */
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT =
  'You are an expert professional communication assistant. Your job is to help users transform and refine their content with precision, creativity, and professionalism. Always follow the instructed tone and length requirements.';

/**
 * Constructs a structured prompt based on user inputs.
 */
function buildPrompt(
  context: string,
  instruction: string,
  tone: string,
  wordCount: number
): string {
  return `You are an expert professional communication assistant. Your job is to help users transform and refine their content with precision, creativity, and professionalism. Always follow the instructed tone and length requirements.

---

Context:
${context}

Instruction:
${instruction}

Tone: ${tone}
Length: Write approximately ${wordCount} words. Be precise about the word count.

Generate high-quality output following the instruction strictly. Maintain the specified tone throughout.`;
}

/**
 * Generates AI content using Groq (llama-3.3-70b-versatile).
 * @returns The generated text string
 */
export async function generateContent(
  context: string,
  instruction: string,
  tone: string,
  wordCount: number
): Promise<string> {
  const completion = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: buildPrompt(context, instruction, tone, wordCount) },
    ],
    temperature: 0.7,
    // Approx 1.5 tokens per word, add 20% buffer
    max_tokens: Math.ceil(wordCount * 1.8),
  });

  return completion.choices[0]?.message?.content ?? '';
}

/**
 * Auto-generates a short title for a generation based on the instruction.
 * @returns A short descriptive title (max ~40 chars)
 */
export async function generateTitle(instruction: string): Promise<string> {
  const completion = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      {
        role: 'user',
        content: `Create a very short title (max 5 words, no quotes) that describes this task: "${instruction}"`,
      },
    ],
    temperature: 0.5,
    max_tokens: 20,
  });

  return completion.choices[0]?.message?.content?.trim().replace(/^"|"$/g, '') ?? 'Untitled';
}
