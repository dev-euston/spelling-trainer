import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useWordLists } from '../store/spellingStore'
import type { WordList } from '../types'

export default function WordListEditor() {
  const { id } = useParams<{ id: string }>()
  const isNew = id === undefined
  const navigate = useNavigate()
  const { addList, updateList, getList } = useWordLists()

  const [name, setName] = useState('')
  const [wordsText, setWordsText] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isNew && id) {
      const existing = getList(id)
      if (existing) {
        setName(existing.name)
        setWordsText(existing.words.join('\n'))
      }
    }
  }, [id])

  const handleSave = () => {
    const trimmedName = name.trim()
    if (!trimmedName) {
      setError('Please give your list a name.')
      return
    }
    const words = wordsText
      .split('\n')
      .map(w => w.trim().toLowerCase())
      .filter(w => w.length > 0)
    if (words.length === 0) {
      setError('Add at least one word.')
      return
    }

    const list: WordList = {
      id: isNew ? crypto.randomUUID() : id!,
      name: trimmedName,
      words,
      createdAt: isNew ? new Date().toISOString() : getList(id!)?.createdAt ?? new Date().toISOString(),
    }

    if (isNew) addList(list)
    else updateList(list)

    navigate('/')
  }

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
          fontSize: '1.1rem',
          fontFamily: "'Fredoka', sans-serif",
        }}>
          ← Back
        </Link>
        <h1 style={{
          fontFamily: "'Fredoka', sans-serif",
          fontSize: '1.75rem',
          color: '#FFD93D',
          margin: 0,
        }}>
          {isNew ? 'New Word List' : 'Edit Word List'}
        </h1>
      </header>

      <main style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        {/* List name */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{
            display: 'block',
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '1.2rem',
            marginBottom: '0.5rem',
            color: '#1A1A2E',
          }}>
            List Name
          </label>
          <input
            type="text"
            value={name}
            onChange={e => { setName(e.target.value); setError('') }}
            placeholder="e.g. Week 5 Words"
            style={{
              width: '100%',
              padding: '0.85rem 1rem',
              fontSize: '1.1rem',
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 700,
              border: '3px solid #1A1A2E',
              borderRadius: '12px',
              background: '#fff',
              outline: 'none',
              boxShadow: '3px 3px 0 #1A1A2E',
            }}
          />
        </div>

        {/* Words input */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{
            display: 'block',
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '1.2rem',
            marginBottom: '0.5rem',
            color: '#1A1A2E',
          }}>
            Words
            <span style={{ fontFamily: "'Nunito', sans-serif", fontSize: '0.85rem', fontWeight: 600, color: '#888', marginLeft: '0.5rem' }}>
              (one word per line)
            </span>
          </label>
          <textarea
            value={wordsText}
            onChange={e => { setWordsText(e.target.value); setError('') }}
            placeholder={"apple\nbanana\nelephant\n..."}
            rows={12}
            style={{
              width: '100%',
              padding: '0.85rem 1rem',
              fontSize: '1.1rem',
              fontFamily: "'Nunito', sans-serif",
              fontWeight: 700,
              border: '3px solid #1A1A2E',
              borderRadius: '12px',
              background: '#fff',
              outline: 'none',
              resize: 'vertical',
              boxShadow: '3px 3px 0 #1A1A2E',
              lineHeight: 1.8,
            }}
          />
          <p style={{ color: '#888', fontSize: '0.85rem', margin: '0.4rem 0 0', fontWeight: 600 }}>
            {wordsText.split('\n').filter(w => w.trim()).length} word{wordsText.split('\n').filter(w => w.trim()).length !== 1 ? 's' : ''} added
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="anim-shake" style={{
            background: '#FFE5E5',
            border: '3px solid #FF6B6B',
            borderRadius: '12px',
            padding: '0.75rem 1rem',
            color: '#c94a4a',
            fontWeight: 800,
            marginBottom: '1.25rem',
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* Save button */}
        <button
          onClick={handleSave}
          style={{
            width: '100%',
            padding: '1rem',
            background: '#4ECDC4',
            color: '#1A1A2E',
            fontFamily: "'Fredoka', sans-serif",
            fontSize: '1.4rem',
            fontWeight: 600,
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
          Save List ✓
        </button>
      </main>
    </div>
  )
}
