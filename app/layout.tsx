import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ContextAI — Turn Context into Powerful Communication',
  description:
    'ContextAI is an AI workspace that transforms your context into expertly crafted communication using Google Gemini.',
  keywords: ['AI', 'writing assistant', 'Gemini', 'productivity'],
  openGraph: {
    title: 'ContextAI',
    description: 'Turn context into powerful communication with AI.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: 500,
            },
          }}
        />
      </body>
    </html>
  );
}
