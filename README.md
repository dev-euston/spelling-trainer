# Spell Star

A spelling trainer app for primary school kids. Teachers and parents create word lists; the app reads each word aloud and kids type what they hear. Results are saved and a report is generated after each session.

## Project Structure

```
spelling-trainer/
├── client/          # React + Vite frontend
└── server/          # Node.js backend (not yet scaffolded)
```

## Quick Start

```bash
cd client
npm install
npm run dev          # http://localhost:5173
```

## Features

- **Word list management** — create and edit lists of spelling words
- **Spelling session** — words are read aloud via the Web Speech API; kids type what they hear
- **Report** — per-session accuracy, word-by-word breakdown, score card
- **Offline-first** — localStorage fallback when no backend is available

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + TypeScript + Vite |
| Styling | Tailwind CSS v4 + CSS Modules |
| Routing | React Router v7 |
| TTS | Web Speech API (`window.speechSynthesis`) |
| Tests | Vitest + React Testing Library |
| Backend (planned) | Node.js (Express or Fastify) + PostgreSQL |

## Client Commands

```bash
npm run dev              # Start dev server
npm run build            # Type-check + production build
npm run lint             # ESLint
npm test                 # Run tests (single pass)
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Run tests with v8 coverage report
```

## Architecture

See [`client/README.md`](client/README.md) for frontend detail.
