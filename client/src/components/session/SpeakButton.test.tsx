import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SpeakButton from './SpeakButton'

describe('SpeakButton', () => {
  test('shows 🔈 when not speaking', () => {
    render(<SpeakButton isSpeaking={false} onSpeak={vi.fn()} />)
    expect(screen.getByRole('button')).toHaveTextContent('🔈')
  })

  test('shows 🔊 when speaking', () => {
    render(<SpeakButton isSpeaking={true} onSpeak={vi.fn()} />)
    expect(screen.getByRole('button')).toHaveTextContent('🔊')
  })

  test('button is disabled when isSpeaking is true', () => {
    render(<SpeakButton isSpeaking={true} onSpeak={vi.fn()} />)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  test('button is enabled when isSpeaking is false', () => {
    render(<SpeakButton isSpeaking={false} onSpeak={vi.fn()} />)
    expect(screen.getByRole('button')).not.toBeDisabled()
  })

  test('calls onSpeak when clicked', async () => {
    const onSpeak = vi.fn()
    render(<SpeakButton isSpeaking={false} onSpeak={onSpeak} />)
    await userEvent.click(screen.getByRole('button'))
    expect(onSpeak).toHaveBeenCalledTimes(1)
  })
})
