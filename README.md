# EDUGUARD

EDUGUARD is an emotionally intelligent educational loan support application that combines finance simulation with psychology-based guidance.

## Tech Stack

- Next.js (App Router) + TypeScript
- Zustand for state management
- Recharts for EMI and loan visualizations
- Gemini API for emotional analysis and therapist mode
- Firebase-ready client configuration

## Key Product Modules

1. Emotion Pause Button
- Always-available pause flow for high-stakes decisions
- Guided 4-4-4 breathing sequence
- Reflective prompts and reminder scheduling

2. Emotional Mirror
- User thought input with emotional tone analysis
- Color-based emotional state indicator
- AI insight fallback to local heuristic analysis

3. Regret Simulator
- Loan amount, interest, tenure, and career scenario modeling
- EMI output and stress meter
- Timeline slider and future-self reflection message

4. Calm Mode UI
- Distraction-reduced visual mode
- Soft transitions and affirmations
- Focused decision support layout

5. Financial Therapist Mode
- Empathetic AI chat experience
- Jargon simplification and safer alternative suggestions
- Encourages delayed decisions when pressure is high

## Additional Features

- Multi-loan dashboard
- Journal for emotional tracking
- Reminder module for delayed decision follow-ups
- Onboarding personalization for stress and intent

## Folder Structure

- `app/`: Next.js pages, global styles, and backend route handlers
- `components/`: Modular UI and feature components
- `store/`: Zustand global state
- `hooks/`: Reusable behavior hooks
- `lib/`: Loan math and integration helpers
- `types/`: Shared TypeScript interfaces
- `docs/FEATURE_SPEC.md`: Product feature specification

## Environment Variables

Copy `.env.example` to `.env.local` and set values:

```bash
GEMINI_API_KEY=
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Disclaimer

EDUGUARD is an educational support tool and does not provide legal, medical, or licensed financial advice.
