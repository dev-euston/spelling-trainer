import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useWordLists, useSessions } from '../store/spellingStore'
import type { WordResult } from '../types'

type Feedback = 'correct' | 'wrong' | null

export default function Session() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getList } = useWordLists()
  const { saveSession } = useSessions()

  const wordList = id ? getList(id) : undefined
  const [words] = useState<string[]>(() => wordList ? [...wordList.words] : [])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [results, setResults] = useState<WordResult[]>([])
  const [isSpeaking, setIsSpeaking] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const currentWord = words[currentIndex]
  const isLast = currentIndex === words.length - 1

  const speak = useCallback((word: string) => {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(word)
    utterance.rate = 0.8
    utterance.pitch = 1.1
    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => {
      setIsSpeaking(false)
      inputRef.current?.focus()
    }
    window.speechSynthesis.speak(utterance)
  }, [])

  // Speak when word changes
  useEffect(() => {
    if (currentWord) speak(currentWord)
    setInput('')
    setFeedback(null)
    return () => window.speechSynthesis.cancel()
  }, [currentIndex, currentWord, speak])

  // Redirect if list not found
  useEffect(() => {
    if (!wordList) navigate('/')
  }, [wordList, navigate])

  const advance = useCallback(() => {
    if (isLast) {
      // All done — save session and navigate to report
      const sessionId = crypto.randomUUID()
      const allResults = [...results]
      saveSession({
        id: sessionId,
        wordListId: id!,
        wordListName: wordList!.name,
        date: new Date().toISOString(),
        results: allResults,
      })
      navigate(`/report/${sessionId}`)
    } else {
      setCurrentIndex(i => i + 1)
    }
  }, [isLast, results, id, wordList, saveSession, navigate])

  const handleSubmit = () => {
    if (feedback || !input.trim()) return

    const attempt = input.trim().toLowerCase()
    const correct = attempt === currentWord

    const result: WordResult = { word: currentWord, attempt, correct }
    setResults(prev => [...prev, result])
    setFeedback(correct ? 'correct' : 'wrong')

    setTimeout(() => advance(), correct ? 900 : 1800)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit()
  }

  if (!wordList || words.length === 0) return null

  return (
    <div style={{
      minHeight: '100vh',
      background: '#1A1A2E',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background stars */}
      {['15%', '75%', '50%', '25%', '88%'].map((left, i) => (
        <div key={i} style={{
          position: 'absolute',
          top: `${10 + i * 18}%`,
          left,
          fontSize: `${1 + (i % 3) * 0.5}rem`,
          opacity: 0.12,
          userSelect: 'none',
          animation: `float ${3 + i}s ease-in-out infinite`,
          animationDelay: `${i * 0.6}s`,
        }}>
          ⭐
        </div>
      ))}

      {/* Progress bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '6px', background: 'rgba(255,255,255,0.1)' }}>
        <div style={{
          height: '100%',
          background: '#FFD93D',
          width: `${((currentIndex) / words.length) * 100}%`,
          transition: 'width 0.5s ease',
          borderRadius: '0 3px 3px 0',
        }} />
      </div>

      {/* Top bar */}
      <div style={{
        position: 'absolute',
        top: '1rem',
        left: '1.5rem',
        right: '1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <button
          onClick={() => { window.speechSynthesis.cancel(); navigate('/') }}
          style={{
            background: 'rgba(255,255,255,0.1)',
            color: '#aaa',
            border: 'none',
            borderRadius: '8px',
            padding: '0.4rem 0.8rem',
            cursor: 'pointer',
            fontSize: '0.85rem',
            fontFamily: "'Nunito', sans-serif",
            fontWeight: 700,
          }}
        >
          ✕ Quit
        </button>
        <span style={{
          fontFamily: "'Fredoka', sans-serif",
          fontSize: '1.1rem',
          color: '#8888aa',
        }}>
          {currentIndex + 1} / {words.length}
        </span>
      </div>

      {/* Card */}
      <div className="anim-pop-in" key={currentIndex} style={{
        background: '#fff',
        border: '4px solid #FFD93D',
        borderRadius: '24px',
        boxShadow: '8px 8px 0 #FFD93D',
        padding: '3rem 2.5rem',
        width: '100%',
        maxWidth: '480px',
        textAlign: 'center',
      }}>
        {/* Speak button */}
        <button
          onClick={() => speak(currentWord)}
          disabled={isSpeaking}
          style={{
            background: isSpeaking ? '#4ECDC4' : '#FFD93D',
            border: '3px solid #1A1A2E',
            borderRadius: '50%',
            width: '90px',
            height: '90px',
            fontSize: '2.5rem',
            cursor: isSpeaking ? 'default' : 'pointer',
            boxShadow: '4px 4px 0 #1A1A2E',
            marginBottom: '1.5rem',
            transition: 'background 0.2s',
            animation: isSpeaking ? 'float 1s ease-in-out infinite' : 'none',
          }}
          title="Hear the word"
        >
          {isSpeaking ? '🔊' : '🔈'}
        </button>

        <p style={{
          fontFamily: "'Fredoka', sans-serif",
          fontSize: '1rem',
          color: '#888',
          margin: '0 0 1.5rem',
          letterSpacing: '0.5px',
        }}>
          {isSpeaking ? 'Listening...' : 'Tap 🔈 to hear the word again'}
        </p>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={!!feedback}
          placeholder="Type the word..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          className={feedback === 'wrong' ? 'anim-shake' : ''}
          style={{
            width: '100%',
            padding: '1rem',
            fontSize: '1.6rem',
            fontFamily: "'Fredoka', sans-serif",
            textAlign: 'center',
            border: `3px solid ${feedback === 'correct' ? '#4ECDC4' : feedback === 'wrong' ? '#FF6B6B' : '#1A1A2E'}`,
            borderRadius: '14px',
            background: feedback === 'correct' ? '#E8FAF8' : feedback === 'wrong' ? '#FFF0F0' : '#fff',
            outline: 'none',
            transition: 'border-color 0.2s, background 0.2s',
            letterSpacing: '2px',
          }}
        />

        {/* Feedback */}
        {feedback === 'correct' && (
          <div className="anim-pop-in" style={{
            marginTop: '1rem',
            fontSize: '1.5rem',
            fontFamily: "'Fredoka', sans-serif",
            color: '#4ECDC4',
          }}>
            ✅ Correct! Well done! ⭐
          </div>
        )}
        {feedback === 'wrong' && (
          <div className="anim-pop-in" style={{
            marginTop: '1rem',
            fontFamily: "'Fredoka', sans-serif",
            color: '#FF6B6B',
          }}>
            <div style={{ fontSize: '1.3rem' }}>❌ The correct spelling is:</div>
            <div style={{ fontSize: '2rem', color: '#1A1A2E', letterSpacing: '3px', marginTop: '0.25rem' }}>
              {currentWord}
            </div>
          </div>
        )}

        {/* Submit */}
        {!feedback && (
          <button
            onClick={handleSubmit}
            disabled={!input.trim()}
            style={{
              marginTop: '1.5rem',
              width: '100%',
              padding: '0.9rem',
              background: input.trim() ? '#6C5CE7' : '#e0e0e0',
              color: input.trim() ? '#fff' : '#aaa',
              fontFamily: "'Fredoka', sans-serif",
              fontSize: '1.3rem',
              border: '3px solid #1A1A2E',
              borderRadius: '14px',
              boxShadow: input.trim() ? '4px 4px 0 #1A1A2E' : 'none',
              cursor: input.trim() ? 'pointer' : 'default',
              transition: 'all 0.15s',
            }}
          >
            Check Spelling ✓
          </button>
        )}
      </div>

      {/* Word list name */}
      <p style={{
        color: '#4a4a6a',
        fontFamily: "'Fredoka', sans-serif",
        fontSize: '1rem',
        marginTop: '1.5rem',
      }}>
        {wordList.name}
      </p>
    </div>
  )
}
