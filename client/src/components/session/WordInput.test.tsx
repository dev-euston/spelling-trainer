import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WordInput from './WordInput'

function renderWordInput(overrides: Partial<React.ComponentProps<typeof WordInput>> = {}) {
  const inputRef = React.createRef<HTMLInputElement | null>()
  const props = {
    value: '',
    onChange: vi.fn(),
    onSubmit: vi.fn(),
    disabled: false,
    inputRef,
    feedback: null as 'correct' | 'wrong' | null,
    ...overrides,
  }
  return { ...render(<WordInput {...props} />), props }
}

describe('WordInput', () => {
  test('renders input with provided value', () => {
    renderWordInput({ value: 'hello' })
    expect(screen.getByRole('textbox')).toHaveValue('hello')
  })

  test('calls onChange with new value when typed', async () => {
    const onChange = vi.fn()
    renderWordInput({ onChange })
    await userEvent.type(screen.getByRole('textbox'), 'a')
    expect(onChange).toHaveBeenCalled()
  })

  test('calls onSubmit when Enter is pressed', async () => {
    const onSubmit = vi.fn()
    renderWordInput({ onSubmit })
    await userEvent.type(screen.getByRole('textbox'), '{Enter}')
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  test('does not call onSubmit when other keys are pressed', async () => {
    const onSubmit = vi.fn()
    renderWordInput({ onSubmit })
    await userEvent.type(screen.getByRole('textbox'), 'a')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  test('input is disabled when disabled=true', () => {
    renderWordInput({ disabled: true })
    expect(screen.getByRole('textbox')).toBeDisabled()
  })

  test('has placeholder "Type the word..."', () => {
    renderWordInput()
    expect(screen.getByPlaceholderText('Type the word...')).toBeInTheDocument()
  })

  test('has autoComplete="off"', () => {
    renderWordInput()
    expect(screen.getByRole('textbox')).toHaveAttribute('autocomplete', 'off')
  })

  test('has spellCheck=false', () => {
    renderWordInput()
    expect(screen.getByRole('textbox')).toHaveAttribute('spellcheck', 'false')
  })

  test('adds anim-shake class when feedback is wrong', () => {
    renderWordInput({ feedback: 'wrong' })
    expect(screen.getByRole('textbox').className).toContain('anim-shake')
  })

  test('does not add anim-shake class when feedback is correct', () => {
    renderWordInput({ feedback: 'correct' })
    expect(screen.getByRole('textbox').className).not.toContain('anim-shake')
  })
})
