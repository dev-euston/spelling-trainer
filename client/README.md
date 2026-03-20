# Spell Star — Client

React + TypeScript + Vite frontend for the Spell Star spelling trainer.

## Commands

```bash
npm run dev              # Start Vite dev server (http://localhost:5173)
npm run build            # tsc + Vite production build
npm run preview          # Preview production build locally
npm run lint             # ESLint
npm test                 # Vitest single run
npm run test:watch       # Vitest watch mode
npm run test:coverage    # Vitest with v8 coverage report (HTML output → coverage/)
```

## Project Structure

```
src/
├── components/
│   ├── shared/              # Used across multiple pages
│   │   ├── PageHeader.tsx
│   │   └── EmptyState.tsx
│   ├── home/                # Home page components
│   │   ├── WordListCard.tsx + .module.css
│   │   └── SessionHistoryItem.tsx + .module.css
│   ├── session/             # Session page components
│   │   ├── StarBackground.tsx
│   │   ├── ProgressBar.tsx + .module.css
│   │   ├── SpeakButton.tsx + .module.css
│   │   ├── WordInput.tsx + .module.css
│   │   └── FeedbackMessage.tsx
│   └── report/              # Report page components
│       ├── ScoreCard.tsx + .module.css
│       └── WordResultItem.tsx + .module.css
├── pages/                   # Route-level orchestrators (thin)
│   ├── Home.tsx + .module.css
│   ├── WordListEditor.tsx + .module.css
│   ├── Session.tsx + .module.css
│   └── Report.tsx + .module.css
├── store/
│   └── spellingStore.ts     # useWordLists + useSessions hooks (localStorage)
├── types/
│   └── index.ts             # WordList, WordResult, SessionResult
├── test/
│   └── setup.ts             # jest-dom + jsdom localStorage polyfill
├── App.tsx                  # React Router config
└── index.css                # Global styles + @keyframes
```

## Architecture

**Pages are thin orchestrators** — they hold state and logic, but render only composed components. No inline JSX for self-contained UI pieces.

**Components are grouped by feature** — `shared/` for cross-page components, `home/`, `session/`, `report/` for page-specific ones. Each component owns its CSS Module where custom styling is needed; pure Tailwind components have no module file.

**CSS strategy** — Tailwind utilities for layout and spacing. CSS Modules only for styles Tailwind cannot express: animations, complex variant classes, focus glows, neo-brutalist shadows.

**Store** — `spellingStore.ts` exposes two React hooks that read/write localStorage. No global state library; hooks are called at the page level and props flow down.

## Testing

Tests live next to source files (`Foo.tsx` → `Foo.test.tsx`). TDD is required — write the failing test first, watch it fail, then implement.

**Coverage targets:** 100% statements/branches/functions on all components and store logic.

**Known untestable:**
- `Session.tsx` — requires `window.speechSynthesis` unavailable in jsdom
- `types/index.ts` — type-only file, no runtime code

Run the coverage report:

```bash
npm run test:coverage
# HTML report written to coverage/index.html
```

## CSS Modules + Tailwind

Global keyframe animations (`float`, `shake`, `pop`, `slide-up`) are defined in `index.css` and referenced by name in component CSS Modules. The `@keyframes` declarations never move out of `index.css`.

Custom Tailwind tokens (defined in `index.css`):

| Token | Value |
|---|---|
| `font-display` | Fredoka |
| `bg-cream` / `text-cream` | `#FDFAF3` |
| `bg-navy` / `text-navy` | `#1A1A2E` |
| `text-yellow` | `#FFD93D` |
| `text-coral` | `#FF6B6B` |
| `text-teal` | `#4ECDC4` |
| `text-grape` | `#6C5CE7` |
