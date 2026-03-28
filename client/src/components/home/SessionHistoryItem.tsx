import { Link } from 'react-router-dom'
import type { SessionResult } from '../../types'
import styles from './SessionHistoryItem.module.css'

interface Props {
  session: SessionResult
  onDelete?: (id: string) => void
}

export default function SessionHistoryItem({ session, onDelete }: Props) {
  const score = session.results.filter(r => r.correct).length
  const pct = Math.round((score / session.results.length) * 100)
  return (
    <Link to={`/report/${session.id}`} className={styles.sessionLink}>
      <div>
        <span className="font-extrabold text-sm">{session.wordListName}</span>
        <span className="text-gray-400 text-xs ml-3">
          {new Date(session.date).toLocaleDateString()}
        </span>
      </div>
      <span className={`font-display text-lg font-semibold ${
        pct >= 80 ? 'text-teal' : pct >= 50 ? 'text-yellow' : 'text-coral'
      }`}>
        {score}/{session.results.length} ({pct}%)
      </span>
      {onDelete && (
        <button
          onClick={e => { e.preventDefault(); onDelete(session.id) }}
          className="ml-2 text-gray-400 hover:text-coral text-sm leading-none"
          aria-label="Delete session"
        >
          ✕
        </button>
      )}
    </Link>
  )
}