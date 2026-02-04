# Nihongo 100

A modern Japanese language learning app built with Next.js, Supabase, and TypeScript. Master 100 essential Japanese phrases using spaced repetition, active recall, and speech practice.

## Features

- **Spaced Repetition System** - Scientifically-proven intervals for optimal memorization
- **User Accounts** - Cloud sync your progress across devices
- **Speech Practice** - Pronunciation practice with Web Speech API
- **100 Essential Phrases** - Curated phrases for real-world conversations
- **Progress Tracking** - Visual progress and streak tracking
- **Offline Support** - PWA-ready for learning on the go

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Auth & Database**: Supabase
- **Fonts**: Instrument Sans, Noto Sans JP

## Getting Started

### 1. Clone and Install

```bash
cd nihongo100-app
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **Settings > API** and copy your project URL and anon key
3. Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

4. Fill in your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Set Up Database

1. Go to **SQL Editor** in Supabase dashboard
2. Run the SQL from `supabase/schema.sql`

### 4. Enable Google Auth (Optional)

1. Go to **Authentication > Providers** in Supabase
2. Enable Google provider
3. Follow the setup instructions to configure OAuth credentials

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── auth/callback/      # OAuth callback handler
│   ├── learn/              # Flashcard learning page
│   ├── login/              # Login page
│   ├── signup/             # Signup page
│   └── page.tsx            # Landing page
├── components/
│   ├── auth/               # Auth components (LoginForm, SignupForm, AuthProvider)
│   ├── learn/              # Learning components (Flashcard)
│   └── ui/                 # Shared UI components (Header)
├── data/
│   └── phrases.ts          # 100 Japanese phrases
├── lib/
│   └── supabase/           # Supabase client configuration
└── types/
    └── index.ts            # TypeScript types
```

## Database Schema

The app uses two main tables:

- **user_stats**: Streak, total reviews, last study date
- **user_progress**: Per-phrase progress with spaced repetition data

See `supabase/schema.sql` for the full schema with RLS policies.

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- AWS Amplify
- Self-hosted with `npm run build && npm start`

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key |

## Contributing

Contributions welcome! Please read the contributing guidelines first.

## License

MIT License - feel free to use this for your own learning projects.
