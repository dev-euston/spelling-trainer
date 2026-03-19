import { useParams, Link, useNavigate } from 'react-router-dom'
import { useSessions } from '../store/spellingStore'
import styles from './Report.module.css'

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

export default function Report() {
  const { sessionId } = useParams<{ sessionId: string }>()
  const navigate = useNavigate()
  const { getSession } = useSessions()
  const session = sessionId ? getSession(sessionId) : undefined

  if (!session) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-[1.5rem] text-gray-400">Session not found.</p>
          <Link to="/" className="text-grape font-extrabold">← Back to Home</Link>
        </div>
      </div>
    )
  }

  const correct = session.results.filter(r => r.correct).length
  const total = session.results.length
  const pct = Math.round((correct / total) * 100)

  const tier = pct >= 80 ? 'Good' : pct >= 50 ? 'Mid' : 'Bad'
  const scoreCardClass = `anim-pop-in ${styles.scoreCard} ${styles[`scoreCard${tier}`]}`
  const scoreClass = styles[`score${tier}`]

  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-navy px-8 py-5 flex items-center gap-4">
        <Link to="/" className="font-display text-yellow font-extrabold text-[1.1rem] no-underline">
          ← Home
        </Link>
        <h1 className="font-display text-yellow text-[1.75rem] m-0">Your Results</h1>
      </header>

      <main className="max-w-xl mx-auto px-6 py-8">
        {/* Score card */}
        <div className={scoreCardClass}>
          <div className="text-[3rem] mb-2 leading-none">{getStars(pct)}</div>
          <div className={`font-display text-[5rem] leading-none font-semibold ${scoreClass}`}>
            {pct}%
          </div>
          <div className="font-display text-[1.2rem] text-[#8888aa] mt-1">
            {correct} out of {total} correct
          </div>
          <div className="font-display text-[1.4rem] text-white mt-4">
            {getMessage(pct)}
          </div>
        </div>

        {/* Word breakdown */}
        <h2 className="font-display text-[1.5rem] text-navy mt-0 mb-4">Word Breakdown</h2>

        <div className="flex flex-col gap-2.5 mb-8">
          {session.results.map((result, i) => (
            <div
              key={i}
              className={`anim-slide-up ${styles.resultItem} ${result.correct ? styles.resultCorrect : styles.resultWrong}`}
              style={{ animationDelay: `${i * 0.04}s` }}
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
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={() => navigate(`/session/${session.wordListId}`)}
            className={styles.tryAgainBtn}
          >
            🔄 Try Again
          </button>
          <Link to="/" className={styles.homeLink}>🏠 Home</Link>
        </div>
      </main>
    </div>
  )
}
