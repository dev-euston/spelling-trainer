import { Link } from 'react-router-dom'
import type { SessionResult } from '../../types'
import styles from './SessionHistoryItem.module.css'

interface Props {
  session: SessionResult
  isSelectable?: boolean
  isSelected?: boolean
  onToggle?: (id: string, checked: boolean) => void
}

export default function SessionHistoryItem({ session, isSelectable, isSelected, onToggle }: Props) {
  const score = session.results.filter(r => r.correct).length
  const pct = Math.round((score / session.results.length) * 100)
  return (
    <Link to={`/report/${session.id}`} className={styles.sessionLink}>
      {isSelectable && (
        <input
          type="checkbox"
          checked={!!isSelected}
          onChange={e => {
            e.preventDefault()
            onToggle?.(session.id, e.target.checked)
          }}
          onClick={e => e.stopPropagation()}
          className="mr-2 shrink-0"
        />
      )}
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
    </Link>
  )
}