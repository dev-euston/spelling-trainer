import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import SessionHistoryItem from './SessionHistoryItem'
import type { SessionResult } from '../../types'

function renderItem(
  session: SessionResult,
  props: { isSelectable?: boolean; isSelected?: boolean; onToggle?: (id: string, checked: boolean) => void } = {}
) {
  return render(
    <MemoryRouter>
      <SessionHistoryItem session={session} {...props} />
    </MemoryRouter>
  )
}

const makeSession = (overrides: Partial<SessionResult> = {}): SessionResult => ({
  id: 'session-1',
  wordListId: 'list-1',
  wordListName: 'Animals',
  date: '2024-01-15T10:00:00.000Z',
  results: [
    { word: 'cat', attempt: 'cat', correct: true },
    { word: 'dog', attempt: 'dag', correct: false },
    { word: 'fox', attempt: 'fox', correct: true },
    { word: 'owl', attempt: 'awl', correct: false },
  ],
  ...overrides,
})

describe('SessionHistoryItem', () => {
  test('renders the word list name', () => {
    renderItem(makeSession())
    expect(screen.getByText('Animals')).toBeInTheDocument()
  })

  test('renders the score as "N/M (P%)"', () => {
    renderItem(makeSession())
    // 2 correct out of 4 = 50%
    expect(screen.getByText('2/4 (50%)')).toBeInTheDocument()
  })

  test('links to /report/{session.id}', () => {
    renderItem(makeSession())
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/report/session-1')
  })

  test('renders a perfect score correctly (4/4 = 100%)', () => {
    const session = makeSession({
      results: [
        { word: 'cat', attempt: 'cat', correct: true },
        { word: 'dog', attempt: 'dog', correct: true },
        { word: 'fox', attempt: 'fox', correct: true },
        { word: 'owl', attempt: 'owl', correct: true },
      ],
    })
    renderItem(session)
    expect(screen.getByText('4/4 (100%)')).toBeInTheDocument()
  })

  test('renders a zero score (0/4 = 0%)', () => {
    const session = makeSession({
      results: [
        { word: 'cat', attempt: 'kat', correct: false },
        { word: 'dog', attempt: 'dag', correct: false },
        { word: 'fox', attempt: 'focks', correct: false },
        { word: 'owl', attempt: 'awl', correct: false },
      ],
    })
    renderItem(session)
    expect(screen.getByText('0/4 (0%)')).toBeInTheDocument()
  })

  describe('checkbox behaviour', () => {
    test('does not render a checkbox when isSelectable is omitted', () => {
      renderItem(makeSession())
      expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
    })

    test('does not render a checkbox when isSelectable is false', () => {
      renderItem(makeSession(), { isSelectable: false })
      expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
    })

    test('renders a checkbox when isSelectable is true', () => {
      renderItem(makeSession(), { isSelectable: true, onToggle: () => {} })
      expect(screen.getByRole('checkbox')).toBeInTheDocument()
    })

    test('checking the checkbox calls onToggle with the session id and true', async () => {
      const onToggle = jest.fn()
      renderItem(makeSession(), { isSelectable: true, isSelected: false, onToggle })
      await userEvent.click(screen.getByRole('checkbox'))
      expect(onToggle).toHaveBeenCalledWith('session-1', true)
    })

    test('checkbox is checked when isSelected is true', () => {
      renderItem(makeSession(), { isSelectable: true, isSelected: true, onToggle: () => {} })
      expect(screen.getByRole('checkbox')).toBeChecked()
    })

    test('checkbox is unchecked when isSelected is false', () => {
      renderItem(makeSession(), { isSelectable: true, isSelected: false, onToggle: () => {} })
      expect(screen.getByRole('checkbox')).not.toBeChecked()
    })
  })
})