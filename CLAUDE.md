# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A spelling trainer app for primary school kids. Teachers/parents input a word list; the app reads words aloud for kids to type (and future: handwrite via camera). Results are saved and a report is generated.

## Tech Stack

- **Frontend**: React + Vite + TypeScript + Tailwind CSS v4 (via `@tailwindcss/vite` plugin)
- **Backend**: Node.js (Express or Fastify)
- **Database**: PostgreSQL (for word lists and session reports) — with localStorage as a fallback/offline option
- **Text-to-speech**: Web Speech API (`window.speechSynthesis`) for reading words aloud
- **Future**: Camera input + handwriting recognition

## Project Structure (planned)

```
spelling-trainer/
├── client/          # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── main.jsx
│   ├── index.html
│   └── vite.config.js
├── server/          # Node.js backend
│   ├── src/
│   │   ├── routes/
│   │   └── db/
│   └── index.js
└── package.json     # Root workspace (if monorepo)
```

## Common Commands

```bash
# Frontend (run from client/)
npm run dev       # Start Vite dev server
npm run build     # tsc + Vite production build
npm run preview   # Preview production build
npm run lint      # ESLint

# Backend (run from server/ — not yet scaffolded)
npm run dev       # Start Node server (with nodemon)
npm start         # Production start

# Database (not yet scaffolded)
npm run db:migrate   # Run migrations
npm run db:seed      # Seed word lists
```

## Core Features

1. **Word List Management** — Input/edit lists of spelling words (grouped by level or topic)
2. **Spelling Session** — App reads a word aloud via TTS; child types it; app checks and scores
3. **Report Generation** — Per-session results: words attempted, correct, incorrect, accuracy %
4. **User/Profile Support** — Multiple child profiles with their own history

## Architecture Notes

- Word lists and session results are the two main data entities
- TTS is handled client-side via the Web Speech API (no external service needed)
- If no backend is available, fall back to localStorage for word lists and results
- The session flow is: load list → read word → capture input → score → next word → end screen + report
- Keep the UI large, simple, and kid-friendly (big buttons, clear fonts, positive feedback)