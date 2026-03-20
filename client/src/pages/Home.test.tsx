import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from './Home'

const LISTS_KEY = 'spell_star_lists'
const SESSIONS_KEY = 'spell_star_sessions'

beforeEach(() => localStorage.clear())

const renderHome = () => render(<MemoryRouter><Home /></MemoryRouter>)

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
    ]))
    renderHome()
    expect(screen.getByText('Recent Sessions')).toBeInTheDocument()
  })

  test('does not show session history section when no sessions', () => {
    renderHome()
    expect(screen.queryByText('Recent Sessions')).not.toBeInTheDocument()
  })
})
