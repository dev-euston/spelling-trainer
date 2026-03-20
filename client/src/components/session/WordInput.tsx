import type { RefObject } from 'react'
import styles from './WordInput.module.css'

interface Props {
  value: string
  onChange: (val: string) => void
  onSubmit: () => void
  disabled: boolean
  inputRef: RefObject<HTMLInputElement | null>
  feedback: 'correct' | 'wrong' | null
}

export default function WordInput({ value, onChange, onSubmit, disabled, inputRef, feedback }: Props) {
  const inputClass = [
    styles.wordInput,
    feedback === 'correct' ? styles.wordInputCorrect : '',
    feedback === 'wrong'   ? styles.wordInputWrong   : '',
    feedback === 'wrong'   ? 'anim-shake'            : '',
  ].filter(Boolean).join(' ')

  return (
    <input
      ref={inputRef}
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      onKeyDown={e => e.key === 'Enter' && onSubmit()}
      disabled={disabled}
      placeholder="Type the word..."
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="off"
      spellCheck={false}
      className={inputClass}
    />
  )
}
