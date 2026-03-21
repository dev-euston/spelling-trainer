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

## Project Structure

```
spelling-trainer/
├── client/                     # React + Vite frontend
│   ├── src/
│   │   ├── pages/              # Home, WordListEditor, Session, Report
│   │   ├── store/
│   │   │   └── spellingStore.ts  # localStorage hooks (useWordLists, useSessions)
│   │   ├── types/index.ts      # WordList, WordResult, SessionResult types
│   │   ├── App.tsx             # React Router setup
│   │   └── index.css           # Global styles + keyframe animations
│   ├── index.html
│   └── vite.config.ts
└── server/          # Node.js backend (not yet scaffolded)
```

## Common Commands

```bash
# Frontend (run from client/)
npm run dev       # Start Vite dev server
npm run build     # tsc + Vite production build
npm run preview   # Preview production build
npm run lint      # ESLint
npm test          # Vitest (single run)
npm run test:coverage  # Vitest with v8 coverage report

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

## Code Quality

- ESLint must pass before confirming any changes (`npm run lint` from `client/`)
- Fix lint errors properly — restructure code rather than suppress with `eslint-disable` comments
- Only use `eslint-disable` when a rule genuinely cannot be satisfied without introducing worse problems; always add a comment explaining why it cannot be fixed

## Testing

- **TDD is required**: write the failing test first, watch it fail, then write the minimal code to pass it
- Test runner: Vitest + React Testing Library (`npm test` from `client/`)
- Coverage: `npm run test:coverage` — aim for 100% on all new components and store logic
- Test files live next to the source file they test (e.g. `Foo.tsx` → `Foo.test.tsx`)
- Components that use `Link` or routing must be wrapped in `MemoryRouter` or `createMemoryRouter` + `RouterProvider`
- Do not test CSS class names — `css: false` in vitest config means CSS modules return `{}`; test behaviour instead
- Known untestable: `types/index.ts` (type-only, no runtime code)
- `Session.tsx` is testable by mocking `window.speechSynthesis` and `SpeechSynthesisUtterance` with `vi.fn()`, and using `vi.useFakeTimers()` + `act(() => vi.advanceTimersByTime(...))` to control the feedback/advance timeouts
- Do not skip coverage gaps silently — document why a branch is infeasible if it cannot be reached in tests

## Documentation

- Keep `README.md` (root) and `client/README.md` current whenever changes affect them
- Update `README.md` when: new features are added, the tech stack changes, commands change, or the project structure changes
- Update `client/README.md` when: the component structure changes, new Tailwind tokens are added, the testing setup changes, or new known-untestable areas are identified
- Do not leave READMEs describing a state that no longer exists — stale docs are worse than no docs

## Architecture Notes

- Word lists and session results are the two main data entities
- TTS is handled client-side via the Web Speech API (no external service needed)
- If no backend is available, fall back to localStorage for word lists and results
- The session flow is: load list → read word → capture input → score → next word → end screen + report
- Keep the UI large, simple, and kid-friendly (big buttons, clear fonts, positive feedback)