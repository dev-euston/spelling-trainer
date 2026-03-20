import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import WordListCard from './WordListCard'
import type { WordList } from '../../types'

function renderCard(list: WordList, index = 0, onDelete = vi.fn()) {
  return render(
    <MemoryRouter>
      <WordListCard list={list} index={index} onDelete={onDelete} />
    </MemoryRouter>
  )
}

const baseList: WordList = {
  id: 'list-1',
  name: 'Animals',
  words: ['cat', 'dog', 'fox'],
  createdAt: '2024-01-01T00:00:00.000Z',
}

describe('WordListCard', () => {
  test('renders the list name', () => {
    renderCard(baseList)
    expect(screen.getByRole('heading', { name: 'Animals' })).toBeInTheDocument()
  })

  test('renders correct word count for multiple words', () => {
    renderCard(baseList)
    expect(screen.getByText('3 words')).toBeInTheDocument()
  })

  test('renders correct word count for one word', () => {
    renderCard({ ...baseList, words: ['cat'] })
    expect(screen.getByText('1 word')).toBeInTheDocument()
  })

  test('renders edit link pointing to /list/{id}/edit', () => {
    renderCard(baseList)
    const editLink = screen.getByRole('link', { name: 'Edit' })
    expect(editLink).toHaveAttribute('href', '/list/list-1/edit')
  })

  test('renders practice link when list has words', () => {
    renderCard(baseList)
    expect(screen.getByRole('link', { name: /practice/i })).toBeInTheDocument()
  })

  test('does not render practice link when list has no words', () => {
    renderCard({ ...baseList, words: [] })
    expect(screen.queryByRole('link', { name: /practice/i })).not.toBeInTheDocument()
  })

  test('calls onDelete with the list id when delete is confirmed', async () => {
    const onDelete = vi.fn()
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderCard(baseList, 0, onDelete)
    await userEvent.click(screen.getByRole('button'))
    expect(onDelete).toHaveBeenCalledWith('list-1')
    vi.restoreAllMocks()
  })

  test('does not call onDelete when delete is cancelled', async () => {
    const onDelete = vi.fn()
    vi.spyOn(window, 'confirm').mockReturnValue(false)
    renderCard(baseList, 0, onDelete)
    await userEvent.click(screen.getByRole('button'))
    expect(onDelete).not.toHaveBeenCalled()
    vi.restoreAllMocks()
  })
})
