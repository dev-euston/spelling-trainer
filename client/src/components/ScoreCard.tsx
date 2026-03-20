import styles from './ScoreCard.module.css'

interface Props {
  accuracy: number   // already computed as Math.round((correct / total) * 100)
  correct: number
  total: number
}

function getStars(pct: number) {
  if (pct === 100) return '⭐⭐⭐'
  if (pct >= 70)   return '⭐⭐'
  if (pct >= 40)   return '⭐'
  return '💪'
}

function getMessage(pct: number) {
  if (pct === 100) return "Perfect score! You're a spelling star!"
  if (pct >= 80)   return 'Amazing work! Nearly perfect!'
  if (pct >= 60)   return 'Great effort! Keep practising!'
  if (pct >= 40)   return "Good try! You're getting there!"
  return "Keep practising — you'll get it!"
}

export default function ScoreCard({ accuracy, correct, total }: Props) {
  const tier = accuracy >= 80 ? 'Good' : accuracy >= 50 ? 'Mid' : 'Bad'
  const scoreCardClass = `anim-pop-in ${styles.scoreCard} ${styles[`scoreCard${tier}` as keyof typeof styles]}`
  const scoreClass = styles[`score${tier}` as keyof typeof styles]

  return (
    <div className={scoreCardClass}>
      <div className="text-[3rem] mb-2 leading-none">{getStars(accuracy)}</div>
      <div className={`font-display text-[5rem] leading-none font-semibold ${scoreClass}`}>
        {accuracy}%
      </div>
      <div className="font-display text-[1.2rem] text-[#8888aa] mt-1">
        {correct} out of {total} correct
      </div>
      <div className="font-display text-[1.4rem] text-white mt-4">
        {getMessage(accuracy)}
      </div>
    </div>
  )
}
