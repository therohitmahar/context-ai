export interface Generation {
  id: string;
  user_id: string;
  context: string;
  instruction: string;
  tone: string;
  length: string;
  output: string;
  title: string;
  created_at: string;
}

export type Tone = 'Professional' | 'Friendly' | 'Confident' | 'Short & Direct';
export type OutputLength = 'Short' | 'Medium' | 'Detailed';

export interface GenerateRequest {
  context: string;
  instruction: string;
  tone: Tone;
  length: OutputLength;
}

export interface GenerateResponse {
  output: string;
  id: string;
}

export interface User {
  id: string;
  email: string;
}
