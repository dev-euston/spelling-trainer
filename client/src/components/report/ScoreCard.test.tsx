import { render, screen } from '@testing-library/react'
import ScoreCard from './ScoreCard'

describe('ScoreCard', () => {
  test('renders the accuracy percentage', () => {
    render(<ScoreCard accuracy={75} correct={3} total={4} />)
    expect(screen.getByText('75%')).toBeInTheDocument()
  })

  test('renders "correct out of total correct"', () => {
    render(<ScoreCard accuracy={75} correct={3} total={4} />)
    expect(screen.getByText('3 out of 4 correct')).toBeInTheDocument()
  })

  test('shows ⭐⭐⭐ for 100% accuracy', () => {
    render(<ScoreCard accuracy={100} correct={4} total={4} />)
    expect(screen.getByText('⭐⭐⭐')).toBeInTheDocument()
  })

  test('shows ⭐⭐ for 70% accuracy', () => {
    render(<ScoreCard accuracy={70} correct={7} total={10} />)
    expect(screen.getByText('⭐⭐')).toBeInTheDocument()
  })

  test('shows ⭐ for 40% accuracy', () => {
    render(<ScoreCard accuracy={40} correct={4} total={10} />)
    expect(screen.getByText('⭐')).toBeInTheDocument()
  })

  test('shows 💪 for 30% accuracy', () => {
    render(<ScoreCard accuracy={30} correct={3} total={10} />)
    expect(screen.getByText('💪')).toBeInTheDocument()
  })

  test('shows perfect score message for 100%', () => {
    render(<ScoreCard accuracy={100} correct={4} total={4} />)
    expect(screen.getByText("Perfect score! You're a spelling star!")).toBeInTheDocument()
  })

  test('shows encouragement message for low score (<40%)', () => {
    render(<ScoreCard accuracy={30} correct={3} total={10} />)
    expect(screen.getByText("Keep practising — you'll get it!")).toBeInTheDocument()
  })

  test('shows "Great effort!" message for 60-79% accuracy', () => {
    render(<ScoreCard accuracy={65} correct={13} total={20} />)
    expect(screen.getByText('Great effort! Keep practising!')).toBeInTheDocument()
  })

  test('shows "Amazing work!" message for 80-99% accuracy', () => {
    render(<ScoreCard accuracy={85} correct={17} total={20} />)
    expect(screen.getByText('Amazing work! Nearly perfect!')).toBeInTheDocument()
  })

  test('shows "Good try!" message for 40-59% accuracy', () => {
    render(<ScoreCard accuracy={50} correct={5} total={10} />)
    expect(screen.getByText("Good try! You're getting there!")).toBeInTheDocument()
  })
})
