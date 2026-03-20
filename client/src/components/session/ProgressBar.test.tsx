import { render } from '@testing-library/react'
import ProgressBar from './ProgressBar'

describe('ProgressBar', () => {
  test('renders a fill element with 0% width when current=0', () => {
    const { container } = render(<ProgressBar current={0} total={10} />)
    const track = container.firstChild as HTMLElement
    const fill = track.firstChild as HTMLElement
    expect(fill.style.width).toBe('0%')
  })

  test('renders fill at 50% when current=5 and total=10', () => {
    const { container } = render(<ProgressBar current={5} total={10} />)
    const track = container.firstChild as HTMLElement
    const fill = track.firstChild as HTMLElement
    expect(fill.style.width).toBe('50%')
  })

  test('renders fill at 100% when current=10 and total=10', () => {
    const { container } = render(<ProgressBar current={10} total={10} />)
    const track = container.firstChild as HTMLElement
    const fill = track.firstChild as HTMLElement
    expect(fill.style.width).toBe('100%')
  })
})
