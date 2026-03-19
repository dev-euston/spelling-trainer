import { Link } from 'react-router-dom'
import { useWordLists, useSessions } from '../store/spellingStore'
import styles from './Home.module.css'

const CARD_CLASSES = [
  { card: styles.card0, textMain: styles.textLight, textMuted: styles.textLightMuted },
  { card: styles.card1, textMain: styles.textLight, textMuted: styles.textLightMuted },
  { card: styles.card2, textMain: styles.textDark,  textMuted: styles.textDarkMuted  },
  { card: styles.card3, textMain: styles.textLight, textMuted: styles.textLightMuted },
  { card: styles.card4, textMain: styles.textLight, textMuted: styles.textLightMuted },
  { card: styles.card5, textMain: styles.textDark,  textMuted: styles.textDarkMuted  },
]

export default function Home() {
  const { lists, deleteList } = useWordLists()
  const { sessions } = useSessions()

  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-navy px-8 py-6">
        <h1 className="font-display text-yellow text-[2.5rem] m-0 leading-none">
          ⭐ Spell Star
        </h1>
        <p className="text-[#8888aa] mt-1 text-sm m-0">Practice makes perfect!</p>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-display text-[1.75rem] text-navy m-0">Word Lists</h2>
          <Link to="/list/new" className={styles.newListBtn}>+ New List</Link>
        </div>

        {lists.length === 0 ? (
          <div className="text-center py-16 px-8 border-[3px] border-dashed border-gray-300 rounded-[20px]">
            <div className="text-[3.5rem] mb-4 leading-none">📝</div>
            <p className="font-display text-[1.4rem] text-gray-300 m-0">No word lists yet!</p>
            <p className="mt-2 text-sm text-gray-400">Create your first list to start practising.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {lists.map((list, i) => {
              const col = CARD_CLASSES[i % CARD_CLASSES.length]
              return (
                <div
                  key={list.id}
                  className={`anim-slide-up ${styles.card} ${col.card}`}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div>
                    <h3 className={`font-display text-[1.35rem] m-0 ${col.textMain}`}>
                      {list.name}
                    </h3>
                    <p className={`mt-0.5 text-sm font-semibold m-0 ${col.textMuted}`}>
                      {list.words.length} word{list.words.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Link to={`/list/${list.id}/edit`} className={`${styles.editBtn} ${col.textMain}`}>
                      Edit
                    </Link>
                    <button
                      onClick={() => { if (confirm(`Delete "${list.name}"?`)) deleteList(list.id) }}
                      className={`${styles.deleteBtn} ${col.textMain}`}
                    >
                      🗑
                    </button>
                    {list.words.length > 0 && (
                      <Link to={`/session/${list.id}`} className={styles.practiceBtn}>
                        Practice ▶
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {sessions.length > 0 && (
          <div className="mt-10">
            <h2 className="font-display text-[1.75rem] text-navy mt-0 mb-4">Recent Sessions</h2>
            <div className="flex flex-col gap-3">
              {sessions.slice(0, 5).map(session => {
                const score = session.results.filter(r => r.correct).length
                const pct = Math.round((score / session.results.length) * 100)
                return (
                  <Link key={session.id} to={`/report/${session.id}`} className={styles.sessionLink}>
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
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
