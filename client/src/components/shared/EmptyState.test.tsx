import { render, screen } from '@testing-library/react'
import EmptyState from './EmptyState'

describe('EmptyState', () => {
  test('renders "No word lists yet!" text', () => {
    render(<EmptyState />)
    expect(screen.getByText('No word lists yet!')).toBeInTheDocument()
  })

  test('renders "Create your first list to start practising." text', () => {
    render(<EmptyState />)
    expect(screen.getByText('Create your first list to start practising.')).toBeInTheDocument()
  })

  test('renders the 📝 emoji', () => {
    render(<EmptyState />)
    expect(screen.getByText('📝')).toBeInTheDocument()
  })
})
