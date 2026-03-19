import { useParams, Link, useNavigate } from 'react-router-dom'
import { useSessions } from '../store/spellingStore'

function getStars(pct: number): string {
  if (pct === 100) return '⭐⭐⭐'
  if (pct >= 70)   return '⭐⭐'
  if (pct >= 40)   return '⭐'
  return '💪'
}

function getMessage(pct: number): string {
  if (pct === 100) return 'Perfect score! You\'re a spelling star!'
  if (pct >= 80)   return 'Amazing work! Nearly perfect!'
  if (pct >= 60)   return 'Great effort! Keep practising!'
  if (pct >= 40)   return 'Good try! You\'re getting there!'
  return 'Keep practising — you\'ll get it!'
}

export default function Report() {
  const { sessionId } = useParams<{ sessionId: string }>()
  const navigate = useNavigate()
  const { getSession } = useSessions()
  const session = sessionId ? getSession(sessionId) : undefined

  if (!session) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FFFBF0' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontFamily: "'Fredoka', sans-serif", fontSize: '1.5rem', color: '#888' }}>Session not found.</p>
          <Link to="/" style={{ color: '#6C5CE7', fontWeight: 800 }}>← Back to Home</Link>
        </div>
      </div>
    )
  }

  const correct = session.results.filter(r => r.correct).length
  const total = session.results.length
  const pct = Math.round((correct / total) * 100)
  const stars = getStars(pct)
  const message = getMessage(pct)
  const scoreColor = pct >= 80 ? '#4ECDC4' : pct >= 50 ? '#FFD93D' : '#FF6B6B'

  return (
    <div style={{ minHeight: '100vh', background: '#FFFBF0' }}>
      {/* Header */}
      <header style={{
        background: '#1A1A2E',
        padding: '1.25rem 2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
      }}>
        <Link to="/" style={{
          color: '#FFD93D',
          textDecoration: 'none',
          fontWeight: 800,
          fontFamily: "'Fredoka', sans-serif",
          fontSize: '1.1rem',
        }}>
          ← Home
        </Link>
        <h1 style={{
          fontFamily: "'Fredoka', sans-serif",
          fontSize: '1.75rem',
          color: '#FFD93D',
          margin: 0,
        }}>
          Your Results
        </h1>
      </header>

      <main style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem 1.5rem' }}>

        {/* Score card */}
        <div className="anim-pop-in" style={{
          background: '#1A1A2E',
          borderRadius: '24px',
          border: `4px solid ${scoreColor}`,
          boxShadow: `6px 6px 0 ${scoreColor}`,
          padding: '2.5rem',
          textAlign: 'center',
          marginBottom: '2rem',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.5rem', lineHeight: 1 }}>{stars}</div>
          <div style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '5rem',
            color: scoreColor,
            lineHeight: 1,
            fontWeight: 600,
          }}>
            {pct}%
          </div>
          <div style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '1.2rem',
            color: '#8888aa',
            marginTop: '0.25rem',
          }}>
            {correct} out of {total} correct
          </div>
          <div style={{
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '1.4rem',
            color: '#fff',
            marginTop: '1rem',
          }}>
            {message}
          </div>
        </div>

        {/* Word-by-word breakdown */}
        <h2 style={{
          fontFamily: "'Fredoka', sans-serif",
          fontSize: '1.5rem',
          color: '#1A1A2E',
          margin: '0 0 1rem',
        }}>
          Word Breakdown
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '2rem' }}>
          {session.results.map((result, i) => (
            <div key={i} className="anim-slide-up" style={{
              animationDelay: `${i * 0.04}s`,
              display: 'flex',
              alignItems: 'center',
              padding: '0.85rem 1.25rem',
              background: result.correct ? '#E8FAF8' : '#FFF0F0',
              border: `3px solid ${result.correct ? '#4ECDC4' : '#FF6B6B'}`,
              borderRadius: '14px',
              boxShadow: `3px 3px 0 ${result.correct ? '#32a89f' : '#c94a4a'}`,
              gap: '0.75rem',
            }}>
              <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>
                {result.correct ? '✅' : '❌'}
              </span>
              <div style={{ flex: 1 }}>
                <span style={{
                  fontFamily: "'Fredoka', sans-serif",
                  fontSize: '1.15rem',
                  color: '#1A1A2E',
                  letterSpacing: '1px',
                }}>
                  {result.word}
                </span>
                {!result.correct && result.attempt && (
                  <span style={{
                    marginLeft: '0.75rem',
                    fontSize: '0.85rem',
                    color: '#FF6B6B',
                    fontWeight: 700,
                  }}>
                    (you wrote: "{result.attempt}")
                  </span>
                )}
              </div>
              <span style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: '1rem',
                color: result.correct ? '#4ECDC4' : '#FF6B6B',
                fontWeight: 600,
              }}>
                {result.correct ? '+1' : '0'}
              </span>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            onClick={() => navigate(`/session/${session.wordListId}`)}
            style={{
              flex: 1,
              padding: '1rem',
              background: '#6C5CE7',
              color: '#fff',
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '1.2rem',
              border: '3px solid #1A1A2E',
              borderRadius: '14px',
              boxShadow: '4px 4px 0 #1A1A2E',
              cursor: 'pointer',
              transition: 'transform 0.1s, box-shadow 0.1s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.transform = 'translate(-1px,-1px)'
              ;(e.currentTarget as HTMLButtonElement).style.boxShadow = '5px 5px 0 #1A1A2E'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.transform = ''
              ;(e.currentTarget as HTMLButtonElement).style.boxShadow = '4px 4px 0 #1A1A2E'
            }}
          >
            🔄 Try Again
          </button>
          <Link to="/" style={{
            flex: 1,
            padding: '1rem',
            background: '#FFD93D',
            color: '#1A1A2E',
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '1.2rem',
            border: '3px solid #1A1A2E',
            borderRadius: '14px',
            boxShadow: '4px 4px 0 #1A1A2E',
            cursor: 'pointer',
            textDecoration: 'none',
            textAlign: 'center',
            display: 'block',
          }}>
            🏠 Home
          </Link>
        </div>
      </main>
    </div>
  )
}
