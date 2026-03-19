import { Link } from 'react-router-dom'
import { useWordLists, useSessions } from '../store/spellingStore'

const CARD_COLORS = [
  { bg: '#FF6B6B', shadow: '#c94a4a', text: '#fff' },
  { bg: '#4ECDC4', shadow: '#32a89f', text: '#fff' },
  { bg: '#FFD93D', shadow: '#c9a820', text: '#1A1A2E' },
  { bg: '#6C5CE7', shadow: '#4a3db0', text: '#fff' },
  { bg: '#FF8FB1', shadow: '#c96b8a', text: '#fff' },
  { bg: '#A8EDCA', shadow: '#6bc49a', text: '#1A1A2E' },
]

export default function Home() {
  const { lists, deleteList } = useWordLists()
  const { sessions } = useSessions()

  return (
    <div style={{ minHeight: '100vh', background: '#FFFBF0' }}>
      {/* Header */}
      <header style={{
        background: '#1A1A2E',
        padding: '1.5rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div>
          <h1 style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '2.5rem',
            color: '#FFD93D',
            margin: 0,
            letterSpacing: '-0.5px',
            lineHeight: 1,
          }}>
            ⭐ Spell Star
          </h1>
          <p style={{ color: '#8888aa', margin: '4px 0 0', fontSize: '0.9rem' }}>
            Practice makes perfect!
          </p>
        </div>
      </header>

      <main style={{ maxWidth: '720px', margin: '0 auto', padding: '2rem 1.5rem' }}>

        {/* Word Lists section */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h2 style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '1.75rem',
            margin: 0,
            color: '#1A1A2E',
          }}>
            Word Lists
          </h2>
          <Link to="/list/new" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            background: '#FFD93D',
            color: '#1A1A2E',
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 800,
            fontSize: '0.95rem',
            padding: '0.6rem 1.25rem',
            borderRadius: '50px',
            textDecoration: 'none',
            border: '3px solid #1A1A2E',
            boxShadow: '3px 3px 0 #1A1A2E',
            transition: 'transform 0.1s, box-shadow 0.1s',
          }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translate(-1px,-1px)'
              ;(e.currentTarget as HTMLAnchorElement).style.boxShadow = '4px 4px 0 #1A1A2E'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.transform = ''
              ;(e.currentTarget as HTMLAnchorElement).style.boxShadow = '3px 3px 0 #1A1A2E'
            }}
          >
            + New List
          </Link>
        </div>

        {lists.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            border: '3px dashed #ccc',
            borderRadius: '20px',
            color: '#aaa',
          }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem', lineHeight: 1 }}>📝</div>
            <p style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '1.4rem', color: '#bbb', margin: 0 }}>
              No word lists yet!
            </p>
            <p style={{ marginTop: '0.5rem', fontSize: '0.95rem' }}>
              Create your first list to start practising.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {lists.map((list, i) => {
              const col = CARD_COLORS[i % CARD_COLORS.length]
              return (
                <div key={list.id} className="anim-slide-up" style={{
                  animationDelay: `${i * 0.05}s`,
                  background: col.bg,
                  border: '3px solid #1A1A2E',
                  borderRadius: '16px',
                  boxShadow: `4px 4px 0 ${col.shadow}`,
                  padding: '1rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}>
                  <div>
                    <h3 style={{
                      fontFamily: "'Fredoka', sans-serif",
                      fontSize: '1.35rem',
                      color: col.text,
                      margin: 0,
                    }}>
                      {list.name}
                    </h3>
                    <p style={{
                      color: col.text,
                      opacity: 0.75,
                      margin: '2px 0 0',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                    }}>
                      {list.words.length} word{list.words.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                    <Link to={`/list/${list.id}/edit`} style={{
                      padding: '0.45rem 0.9rem',
                      background: 'rgba(255,255,255,0.35)',
                      color: col.text,
                      borderRadius: '10px',
                      textDecoration: 'none',
                      fontSize: '0.85rem',
                      fontWeight: 800,
                      border: '2px solid rgba(0,0,0,0.2)',
                    }}>
                      Edit
                    </Link>
                    <button
                      onClick={() => {
                        if (confirm(`Delete "${list.name}"?`)) deleteList(list.id)
                      }}
                      style={{
                        padding: '0.45rem 0.7rem',
                        background: 'rgba(0,0,0,0.15)',
                        color: col.text,
                        borderRadius: '10px',
                        border: '2px solid rgba(0,0,0,0.2)',
                        fontSize: '0.85rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                      }}
                    >
                      🗑
                    </button>
                    {list.words.length > 0 && (
                      <Link to={`/session/${list.id}`} style={{
                        padding: '0.45rem 1rem',
                        background: '#1A1A2E',
                        color: '#FFD93D',
                        borderRadius: '10px',
                        textDecoration: 'none',
                        fontSize: '0.85rem',
                        fontWeight: 800,
                      }}>
                        Practice ▶
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Recent Sessions */}
        {sessions.length > 0 && (
          <div style={{ marginTop: '2.5rem' }}>
            <h2 style={{
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '1.75rem',
              margin: '0 0 1rem',
              color: '#1A1A2E',
            }}>
              Recent Sessions
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {sessions.slice(0, 5).map(session => {
                const score = session.results.filter(r => r.correct).length
                const pct = Math.round((score / session.results.length) * 100)
                return (
                  <Link key={session.id} to={`/report/${session.id}`} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1.25rem',
                    background: '#fff',
                    border: '3px solid #1A1A2E',
                    borderRadius: '14px',
                    boxShadow: '3px 3px 0 #ddd',
                    textDecoration: 'none',
                    color: '#1A1A2E',
                  }}>
                    <div>
                      <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>{session.wordListName}</span>
                      <span style={{ color: '#888', fontSize: '0.8rem', marginLeft: '0.75rem' }}>
                        {new Date(session.date).toLocaleDateString()}
                      </span>
                    </div>
                    <span style={{
                      fontFamily: "'Fredoka', sans-serif",
                      fontSize: '1.1rem',
                      color: pct >= 80 ? '#4ECDC4' : pct >= 50 ? '#FFD93D' : '#FF6B6B',
                      fontWeight: 600,
                    }}>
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
