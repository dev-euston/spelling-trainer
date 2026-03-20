import type { WordResult } from '../../types'
import styles from './WordResultItem.module.css'

interface Props {
  result: WordResult
  index: number
}

export default function WordResultItem({ result, index }: Props) {
  return (
    <div
      className={`anim-slide-up ${styles.resultItem} ${result.correct ? styles.resultCorrect : styles.resultWrong}`}
      style={{ animationDelay: `${index * 0.04}s` }}
    >
      <span className="text-[1.3rem] shrink-0">{result.correct ? '✅' : '❌'}</span>
      <div className="flex-1">
        <span className="font-display text-[1.15rem] text-navy tracking-wide">
          {result.word}
        </span>
        {!result.correct && result.attempt && (
          <span className="ml-3 text-sm text-coral font-bold">
            (you wrote: "{result.attempt}")
          </span>
        )}
      </div>
      <span className={`font-display text-base font-semibold ${result.correct ? 'text-teal' : 'text-coral'}`}>
        {result.correct ? '+1' : '0'}
      </span>
    </div>
  )
}
