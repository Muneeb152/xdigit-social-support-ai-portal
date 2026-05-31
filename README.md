# Social Support Application Portal

A government financial assistance portal — front-end case study built with Next.js 16, React 19, Material UI, and OpenAI GPT-3.5-turbo.

## What it does

A 3-step form wizard that lets citizens apply for financial assistance:

- **Step 1** — Personal information (name, ID, DOB, address, contact)
- **Step 2** — Family & financial info (marital status, employment, monthly income in AED)
- **Step 3** — Situation descriptions with an AI "Help Me Write" button on each textarea

Other things worth noting: English/Arabic RTL toggle, draft auto-save to localStorage, Zod validation with translated error messages, and accessible form markup.

## Stack

Next.js 16 · React 19 · TypeScript · Material UI v6 · React Hook Form · Zod · react-i18next · Axios · Context API

## Running locally

```bash
git clone https://github.com/Muneeb152/social-support-ai-portal.git
cd social-support-ai-portal
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Setting up the AI feature

The "Help Me Write" buttons call OpenAI server-side through `/api/ai-suggest`. You have two options:

**Option A — Real OpenAI (default)**

Add your key to `.env.local`:
```
OPENAI_API_KEY=sk-your-key-here
AI_MOCK=false
```

**Option B — No API key (recommended for evaluators)**

Set `AI_MOCK=true` in `.env.local`. The app returns realistic sample paragraphs for each field with a simulated delay — the full loading spinner, popup, and Accept/Edit/Discard flow all work without any OpenAI account.

> Free-tier keys have no quota. You need a billing-enabled account at [platform.openai.com/settings/billing](https://platform.openai.com/settings/billing).

The key never reaches the browser — all calls go through the Next.js Route Handler.

## Project structure

```
app/
  api/ai-suggest/route.ts   ← OpenAI proxy (handles mock mode too)
  api/submit/route.ts       ← mock submit
  providers.tsx             ← MUI theme + i18n + contexts

components/
  wizard/                   ← FormWizard, ProgressBar, StepNav, step components
  ui/                       ← AiSuggestButton, SuggestionPopup

context/
  FormContext.tsx            ← form state + localStorage sync
  DirectionContext.tsx       ← RTL/LTR, syncs html[dir] and MUI theme

i18n/locales/               ← en.ts and ar.ts translation strings
lib/validation/             ← Zod schemas per step
types/form.ts               ← shared TypeScript interfaces
```
