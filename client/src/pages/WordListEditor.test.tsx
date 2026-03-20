import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import WordListEditor from './WordListEditor'

const LISTS_KEY = 'spell_star_lists'

beforeEach(() => localStorage.clear())

function renderEditor(path = '/list/new') {
  const router = createMemoryRouter(
    [
      { path: '/list/new', element: <WordListEditor /> },
      { path: '/list/:id/edit', element: <WordListEditor /> },
      { path: '/', element: <div>Home</div> },
    ],
    { initialEntries: [path] }
  )
  return render(<RouterProvider router={router} />)
}

describe('WordListEditor', () => {
  test('shows "New Word List" title when path is /list/new', () => {
    renderEditor('/list/new')
    expect(screen.getByText('New Word List')).toBeInTheDocument()
  })

  test('shows "Edit Word List" title when editing existing list', () => {
    const list = {
      id: 'list-1',
      name: 'My List',
      words: ['cat', 'dog'],
      createdAt: new Date().toISOString(),
    }
    localStorage.setItem(LISTS_KEY, JSON.stringify([list]))
    renderEditor('/list/list-1/edit')
    expect(screen.getByText('Edit Word List')).toBeInTheDocument()
  })

  test('shows error when saving without a name', async () => {
    renderEditor('/list/new')
    await userEvent.click(screen.getByRole('button', { name: /save list/i }))
    expect(screen.getByText(/please give your list a name/i)).toBeInTheDocument()
  })

  test('shows error when saving without any words', async () => {
    renderEditor('/list/new')
    const nameInput = screen.getByPlaceholderText(/week 5 words/i)
    await userEvent.type(nameInput, 'My List')
    await userEvent.click(screen.getByRole('button', { name: /save list/i }))
    expect(screen.getByText(/add at least one word/i)).toBeInTheDocument()
  })

  test('navigates to home after successful save', async () => {
    renderEditor('/list/new')
    const nameInput = screen.getByPlaceholderText(/week 5 words/i)
    await userEvent.type(nameInput, 'My New List')
    const textarea = screen.getByPlaceholderText(/apple/i)
    await userEvent.type(textarea, 'apple')
    await userEvent.click(screen.getByRole('button', { name: /save list/i }))
    await waitFor(() => {
      expect(screen.getByText('Home')).toBeInTheDocument()
    })
  })
})
