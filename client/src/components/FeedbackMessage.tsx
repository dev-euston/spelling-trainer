interface Props {
  feedback: 'correct' | 'wrong' | null
  word: string
}

export default function FeedbackMessage({ feedback, word }: Props) {
  if (!feedback) return null

  if (feedback === 'correct') {
    return (
      <div className="anim-pop-in font-display text-teal text-[1.5rem] mt-4">
        ✅ Correct! Well done! ⭐
      </div>
    )
  }

  return (
    <div className="anim-pop-in font-display text-coral mt-4">
      <div className="text-[1.3rem]">❌ The correct spelling is:</div>
      <div className="text-[2rem] text-navy tracking-[3px] mt-1">{word}</div>
    </div>
  )
}
