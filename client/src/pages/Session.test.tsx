import { render, screen, act, fireEvent } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import Session from './Session'

const WORD_LISTS_KEY = 'spell_star_lists'
const SESSIONS_KEY = 'spell_star_sessions'

const wordList = {
  id: 'list-1',
  name: 'Test List',
  words: ['cat', 'dog', 'fish'],
  createdAt: new Date().toISOString(),
}

beforeEach(() => {
  localStorage.clear()
  vi.useFakeTimers()

  window.SpeechSynthesisUtterance = vi.fn().mockImplementation(function (
    this: Record<string, unknown>,
    text: string,
  ) {
    this.text = text
    this.rate = 1
    this.pitch = 1
    this.onstart = null
    this.onend = null
  }) as unknown as typeof SpeechSynthesisUtterance

  // SpeechSynthesisEvent is unavailable in jsdom, so we pass a minimal stub cast to
  // satisfy the `(ev: SpeechSynthesisEvent) => any` signature. Session.tsx callbacks
  // never read the event argument, so the stub is safe.
  const stubEvent = {} as SpeechSynthesisEvent

  Object.defineProperty(window, 'speechSynthesis', {
    value: {
      speak: vi.fn().mockImplementation((utterance: SpeechSynthesisUtterance) => {
        utterance.onstart?.(stubEvent)
        utterance.onend?.(stubEvent)
      }),
      cancel: vi.fn(),
      getVoices: vi.fn().mockReturnValue([{ name: 'Test Voice' }]),
    },
    writable: true,
    configurable: true,
  })
})

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

function renderSession(listId: string) {
  const router = createMemoryRouter(
    [
      { path: '/session/:id', element: <Session /> },
      { path: '/report/:sessionId', element: <div>Report</div> },
      { path: '/', element: <div>Home</div> },
    ],
    { initialEntries: [`/session/${listId}`] },
  )
  return render(<RouterProvider router={router} />)
}

function submitAnswer(answer: string) {
  fireEvent.change(screen.getByRole('textbox'), { target: { value: answer } })
  fireEvent.click(screen.getByRole('button', { name: /check spelling/i }))
}

describe('Session', () => {
  test('saves all results including the last word when the last answer is wrong', () => {
    localStorage.setItem(WORD_LISTS_KEY, JSON.stringify([wordList]))
    renderSession('list-1')

    // Advance past the initial 50ms speak delay
    act(() => vi.advanceTimersByTime(100))

    // Word 1: cat — correct
    submitAnswer('cat')
    act(() => vi.advanceTimersByTime(1000)) // 900ms correct delay + 50ms speak

    // Word 2: dog — correct
    submitAnswer('dog')
    act(() => vi.advanceTimersByTime(1000))

    // Word 3: fish — wrong
    submitAnswer('fosh')
    act(() => vi.advanceTimersByTime(2000)) // 1800ms wrong delay → navigates to report

    const sessions: { results: unknown[] }[] = JSON.parse(
      localStorage.getItem(SESSIONS_KEY) ?? '[]',
    )
    expect(sessions).toHaveLength(1)
    expect(sessions[0].results).toHaveLength(3)
    expect(sessions[0].results[2]).toMatchObject({ word: 'fish', attempt: 'fosh', correct: false })
  })

  test('saves all results including the last word when the last answer is correct', () => {
    localStorage.setItem(WORD_LISTS_KEY, JSON.stringify([wordList]))
    renderSession('list-1')

    act(() => vi.advanceTimersByTime(100))

    // Word 1: cat — wrong
    submitAnswer('kat')
    act(() => vi.advanceTimersByTime(2000))

    // Word 2: dog — correct
    submitAnswer('dog')
    act(() => vi.advanceTimersByTime(1000))

    // Word 3: fish — correct
    submitAnswer('fish')
    act(() => vi.advanceTimersByTime(1000))

    const sessions: { results: unknown[] }[] = JSON.parse(
      localStorage.getItem(SESSIONS_KEY) ?? '[]',
    )
    expect(sessions).toHaveLength(1)
    expect(sessions[0].results).toHaveLength(3)
    expect(sessions[0].results[0]).toMatchObject({ word: 'cat', attempt: 'kat', correct: false })
    expect(sessions[0].results[2]).toMatchObject({ word: 'fish', attempt: 'fish', correct: true })
  })
})
