import { render, screen } from '@testing-library/react'
import FeedbackMessage from './FeedbackMessage'

describe('FeedbackMessage', () => {
  test('renders nothing when feedback is null', () => {
    const { container } = render(<FeedbackMessage feedback={null} word="apple" />)
    expect(container.firstChild).toBeNull()
  })

  test('renders correct message when feedback is "correct"', () => {
    render(<FeedbackMessage feedback="correct" word="apple" />)
    expect(screen.getByText('✅ Correct! Well done! ⭐')).toBeInTheDocument()
  })

  test('does not render the word when feedback is "correct"', () => {
    render(<FeedbackMessage feedback="correct" word="apple" />)
    expect(screen.queryByText('apple')).not.toBeInTheDocument()
  })

  test('renders wrong message when feedback is "wrong"', () => {
    render(<FeedbackMessage feedback="wrong" word="apple" />)
    expect(screen.getByText('❌ The correct spelling is:')).toBeInTheDocument()
  })

  test('renders the correct word when feedback is "wrong"', () => {
    render(<FeedbackMessage feedback="wrong" word="apple" />)
    expect(screen.getByText('apple')).toBeInTheDocument()
  })
})
