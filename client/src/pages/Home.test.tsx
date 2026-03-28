import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from './Home'

const LISTS_KEY = 'spell_star_lists'
const SESSIONS_KEY = 'spell_star_sessions'

beforeEach(() => localStorage.clear())

const renderHome = () => render(<MemoryRouter><Home /></MemoryRouter>)

const seedData = () => {
  localStorage.setItem(LISTS_KEY, JSON.stringify([
    { id: 'list-1', name: 'Test List', words: ['cat', 'dog'], createdAt: new Date().toISOString() },
  ]))
  localStorage.setItem(SESSIONS_KEY, JSON.stringify([
    {
      id: 'sess-1',
      wordListId: 'list-1',
      wordListName: 'Test List',
      date: new Date().toISOString(),
      results: [
        { word: 'cat', attempt: 'cat', correct: true },
        { word: 'dog', attempt: 'dog', correct: true },
      ],
    },
    {
      id: 'sess-2',
      wordListId: 'list-1',
      wordListName: 'Test List',
      date: new Date().toISOString(),
      results: [
        { word: 'cat', attempt: 'kat', correct: false },
        { word: 'dog', attempt: 'dog', correct: true },
      ],
    },
  ]))
}

describe('Home', () => {
  test('shows empty state when there are no word lists', () => {
    renderHome()
    expect(screen.getByText('No word lists yet!')).toBeInTheDocument()
  })

  test('shows word list names when lists exist', () => {
    localStorage.setItem(LISTS_KEY, JSON.stringify([
      { id: 'list-1', name: 'Animals', words: ['cat', 'dog'], createdAt: new Date().toISOString() },
      { id: 'list-2', name: 'Colors', words: ['red', 'blue'], createdAt: new Date().toISOString() },
    ]))
    renderHome()
    expect(screen.getByText('Animals')).toBeInTheDocument()
    expect(screen.getByText('Colors')).toBeInTheDocument()
  })

  test('shows "New List" button/link', () => {
    renderHome()
    const newListLink = screen.getByRole('link', { name: /new list/i })
    expect(newListLink).toBeInTheDocument()
    expect(newListLink).toHaveAttribute('href', '/list/new')
  })

  test('shows session history section when sessions exist', () => {
    seedData()
    renderHome()
    expect(screen.getByText('Recent Sessions')).toBeInTheDocument()
  })

  test('does not show session history section when no sessions', () => {
    renderHome()
    expect(screen.queryByText('Recent Sessions')).not.toBeInTheDocument()
  })

  describe('delete flow', () => {
    test('checkboxes appear next to each history item', () => {
      seedData()
      renderHome()
      const checkboxes = screen.getAllByRole('checkbox')
      // at least one checkbox per session item (plus possibly a Select All)
      expect(checkboxes.length).toBeGreaterThanOrEqual(2)
    })

    test('"Delete selected" button is disabled when no items are checked', () => {
      seedData()
      renderHome()
      const deleteBtn = screen.getByRole('button', { name: /delete selected/i })
      expect(deleteBtn).toBeDisabled()
    })

    test('checking a history item enables the "Delete selected" button', () => {
      seedData()
      renderHome()
      const deleteBtn = screen.getByRole('button', { name: /delete selected/i })
      expect(deleteBtn).toBeDisabled()

      const [firstCheckbox] = screen.getAllByRole('checkbox', { name: /select session/i })
      fireEvent.click(firstCheckbox)

      expect(deleteBtn).not.toBeDisabled()
    })

    test('"Select All" checkbox selects every history item', () => {
      seedData()
      renderHome()
      const selectAll = screen.getByRole('checkbox', { name: /select all/i })
      fireEvent.click(selectAll)

      const itemCheckboxes = screen.getAllByRole('checkbox', { name: /select session/i })
      itemCheckboxes.forEach(cb => expect(cb).toBeChecked())

      const deleteBtn = screen.getByRole('button', { name: /delete selected/i })
      expect(deleteBtn).not.toBeDisabled()
    })

    test('clicking "Delete selected" removes the checked items from the rendered list', () => {
      seedData()
      renderHome()

      const itemCheckboxes = screen.getAllByRole('checkbox', { name: /select session/i })
      expect(itemCheckboxes).toHaveLength(2)

      fireEvent.click(itemCheckboxes[0])
      fireEvent.click(screen.getByRole('button', { name: /delete selected/i }))

      const remaining = screen.getAllByRole('checkbox', { name: /select session/i })
      expect(remaining).toHaveLength(1)
    })

    test('clicking "Delete selected" persists the removal to localStorage', () => {
      seedData()
      renderHome()

      const [firstCheckbox] = screen.getAllByRole('checkbox', { name: /select session/i })
      fireEvent.click(firstCheckbox)
      fireEvent.click(screen.getByRole('button', { name: /delete selected/i }))

      const stored = JSON.parse(localStorage.getItem(SESSIONS_KEY) ?? '[]')
      expect(stored).toHaveLength(1)
      expect(stored[0].id).toBe('sess-2')
    })

    test('deleting all items hides the "Recent Sessions" section', () => {
      seedData()
      renderHome()

      const selectAll = screen.getByRole('checkbox', { name: /select all/i })
      fireEvent.click(selectAll)
      fireEvent.click(screen.getByRole('button', { name: /delete selected/i }))

      expect(screen.queryByText('Recent Sessions')).not.toBeInTheDocument()
    })
  })
})