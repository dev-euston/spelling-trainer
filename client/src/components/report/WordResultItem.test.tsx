import { render, screen } from '@testing-library/react'
import WordResultItem from './WordResultItem'
import type { WordResult } from '../../types'

const correctResult: WordResult = { word: 'apple', attempt: 'apple', correct: true }
const wrongResult: WordResult = { word: 'banana', attempt: 'bananna', correct: false }

describe('WordResultItem', () => {
  test('renders the word', () => {
    render(<WordResultItem result={correctResult} index={0} />)
    expect(screen.getByText('apple')).toBeInTheDocument()
  })

  test('shows ✅ and "+1" for a correct result', () => {
    render(<WordResultItem result={correctResult} index={0} />)
    expect(screen.getByText('✅')).toBeInTheDocument()
    expect(screen.getByText('+1')).toBeInTheDocument()
  })

  test('shows ❌ and "0" for a wrong result', () => {
    render(<WordResultItem result={wrongResult} index={0} />)
    expect(screen.getByText('❌')).toBeInTheDocument()
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  test("shows the user's attempt for a wrong result", () => {
    render(<WordResultItem result={wrongResult} index={0} />)
    expect(screen.getByText('(you wrote: "bananna")')).toBeInTheDocument()
  })

  test('does not show attempt text for a correct result', () => {
    render(<WordResultItem result={correctResult} index={0} />)
    expect(screen.queryByText(/you wrote/)).not.toBeInTheDocument()
  })

  test('sets animation delay based on index', () => {
    const { container } = render(<WordResultItem result={correctResult} index={3} />)
    const div = container.firstChild as HTMLElement
    expect(div.style.animationDelay).toBe('0.12s')
  })
})
