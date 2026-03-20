import { useParams, Link, useNavigate } from 'react-router-dom'
import { useSessions } from '../store/spellingStore'
import PageHeader from '../components/shared/PageHeader'
import ScoreCard from '../components/report/ScoreCard'
import WordResultItem from '../components/report/WordResultItem'
import styles from './Report.module.css'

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
  const accuracy = Math.round((correct / total) * 100)

  return (
    <div className="min-h-screen bg-cream">
      <PageHeader title="Your Results" backTo="/" backLabel="← Home" />

      <main className="max-w-xl mx-auto px-6 py-8">
        <ScoreCard accuracy={accuracy} correct={correct} total={total} />

        <h2 className="font-display text-[1.5rem] text-navy mt-0 mb-4">Word Breakdown</h2>

        <div className="flex flex-col gap-2.5 mb-8">
          {session.results.map((result, i) => (
            <WordResultItem key={i} result={result} index={i} />
          ))}
        </div>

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
