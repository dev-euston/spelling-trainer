import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import Report from './Report'

const SESSIONS_KEY = 'spell_star_sessions'

beforeEach(() => localStorage.clear())

function renderReport(sessionId: string) {
  const router = createMemoryRouter(
    [
      { path: '/report/:sessionId', element: <Report /> },
      { path: '/', element: <div>Home</div> },
      { path: '/session/:id', element: <div>Session</div> },
    ],
    { initialEntries: [`/report/${sessionId}`] }
  )
  return render(<RouterProvider router={router} />)
}

const validSession = {
  id: 'sess-1',
  wordListId: 'list-1',
  wordListName: 'Test List',
  date: new Date().toISOString(),
  results: [
    { word: 'cat', attempt: 'cat', correct: true },
    { word: 'dog', attempt: 'dog', correct: true },
  ],
}

describe('Report', () => {
  test('shows "Session not found." for unknown session id', () => {
    renderReport('nonexistent-id')
    expect(screen.getByText('Session not found.')).toBeInTheDocument()
  })

  test('shows the accuracy percentage for a valid session', () => {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify([validSession]))
    renderReport('sess-1')
    expect(screen.getByText('100%')).toBeInTheDocument()
  })

  test('shows word results for a valid session', () => {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify([validSession]))
    renderReport('sess-1')
    expect(screen.getByText('cat')).toBeInTheDocument()
    expect(screen.getByText('dog')).toBeInTheDocument()
  })

  test('shows "Try Again" button for a valid session', () => {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify([validSession]))
    renderReport('sess-1')
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument()
  })

  test('clicking Try Again navigates to the session page', async () => {
    localStorage.setItem(SESSIONS_KEY, JSON.stringify([validSession]))
    renderReport('sess-1')
    await userEvent.click(screen.getByRole('button', { name: /try again/i }))
    await waitFor(() => expect(screen.getByText('Session')).toBeInTheDocument())
  })
})
