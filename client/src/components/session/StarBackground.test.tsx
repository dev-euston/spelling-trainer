import { render, screen } from '@testing-library/react'
import StarBackground from './StarBackground'

describe('StarBackground', () => {
  test('renders exactly 5 star elements', () => {
    render(<StarBackground />)
    const stars = screen.getAllByText('⭐')
    expect(stars).toHaveLength(5)
  })
})
