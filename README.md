# ContextAI

> **Turn context into powerful communication** — An AI-powered workspace built with Next.js 14, Supabase, and Google Gemini.

![ContextAI Workspace](./public/og-image.png)

---

## ✨ Features

- 🔒 **Auth** — Email/password login & signup via Supabase Auth
- 📋 **Context Input** — Paste text, upload `.txt` files, or import from URLs
- 🤖 **Gemini AI** — Powered by `gemini-1.5-flash` (server-side only)
- 🎨 **Tone Control** — Professional, Friendly, Confident, Short & Direct
- 📏 **Length Control** — Short, Medium, Detailed
- 💾 **Auto-Save** — Every generation stored in Supabase with RLS
- 🕘 **Recent Transformations** — Click to reload previous sessions
- ✏️ **Edit Mode** — Edit AI output inline
- 🌙 **Dark Mode** — Persisted to localStorage
- 📱 **Fully Responsive** — Mobile-first design

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone <your-repo-url> context-ai
cd context-ai
npm install
```

### 2. Create Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJh...
GEMINI_API_KEY=AIza...
```

### 3. Set Up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **Project Settings → API** to copy your URL + anon key
3. Go to **Database → SQL Editor** and run the contents of [`supabase/schema.sql`](./supabase/schema.sql)
4. Enable **Email Auth** in **Authentication → Providers**

### 4. Get a Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to `.env.local` as `GEMINI_API_KEY`

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📁 Project Structure

```
context-ai/
├── app/
│   ├── login/page.tsx          # Login page
│   ├── signup/page.tsx         # Signup page
│   ├── dashboard/
│   │   ├── page.tsx            # Server page (fetches data)
│   │   └── DashboardClient.tsx # Client component (workspace state)
│   ├── api/generate/route.ts   # Gemini API route
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles + design tokens
├── components/
│   ├── Header.tsx              # Nav: logo, dark mode, user menu
│   ├── ContextInput.tsx        # Textarea + file upload + URL import
│   ├── InstructionPanel.tsx    # Instruction + tone + length + generate
│   ├── ToneSelector.tsx        # Pill-style tone buttons
│   ├── LengthSelector.tsx      # Segmented length control
│   ├── OutputCard.tsx          # AI result + copy/edit/regenerate
│   └── RecentTransformations.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts           # Browser Supabase client
│   │   └── server.ts           # Server Supabase client
│   ├── gemini.ts               # Gemini AI integration
│   └── utils.ts                # Helper functions
├── types/index.ts              # TypeScript interfaces
├── middleware.ts               # Auth protection + rate limiting
├── supabase/schema.sql         # DB schema + RLS policies
└── .env.example                # Environment variable template
```

---

## 🗄️ Database Schema

See [`supabase/schema.sql`](./supabase/schema.sql) for the full schema.

| Column      | Type        | Description                     |
|-------------|-------------|-------------------------------|
| id          | uuid        | Primary key (auto-generated)    |
| user_id     | uuid        | FK to auth.users (cascades)     |
| context     | text        | User's pasted context           |
| instruction | text        | User's AI instruction           |
| tone        | text        | Selected tone                  |
| length      | text        | Selected length                 |
| output      | text        | AI-generated response           |
| title       | text        | Auto-generated short title      |
| created_at  | timestamptz | Creation timestamp (auto)       |

RLS ensures users can only access their own records.

---

## 🔒 Security

- **Gemini API key** is only used server-side (never in client bundle)
- **Session validation** on API routes via `createClient()` server client
- **Input sanitization** via `sanitizeInput()` in `lib/utils.ts`
- **Rate limiting** — 10 req/min per IP in middleware (in-memory, use Redis for production)
- **RLS** — Supabase Row Level Security on all DB operations

---

## 🏗️ Deployment

### Vercel (Recommended)

```bash
npx vercel
```

Add environment variables in the Vercel dashboard under **Settings → Environment Variables**.

### Environment Variables Required

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Supabase anon key (public) |
| `GEMINI_API_KEY` | ✅ | Google Gemini API key (server-only) |

---
---

## 📝 License

MIT — built with ❤️ using [Next.js](https://nextjs.org), [Supabase](https://supabase.com), and [Google Gemini](https://ai.google.dev).
