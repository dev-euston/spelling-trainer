import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useWordLists, useSessions } from '../store/spellingStore'
import type { WordResult } from '../types'
import styles from './Session.module.css'

type Feedback = 'correct' | 'wrong' | null

const STAR_POSITIONS = [
  { left: '15%', top: '10%', size: '1rem',   delay: '0s',    dur: '3s' },
  { left: '75%', top: '28%', size: '1.5rem', delay: '0.6s',  dur: '4s' },
  { left: '50%', top: '46%', size: '1rem',   delay: '1.2s',  dur: '5s' },
  { left: '25%', top: '64%', size: '1.5rem', delay: '1.8s',  dur: '4s' },
  { left: '88%', top: '82%', size: '2rem',   delay: '2.4s',  dur: '3s' },
]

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

    const doSpeak = () => {
      const utterance = new SpeechSynthesisUtterance(word)
      utterance.rate = 0.8
      utterance.pitch = 1.1
      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => { setIsSpeaking(false); inputRef.current?.focus() }
      window.speechSynthesis.speak(utterance)
    }

    // Chrome loads voices asynchronously; wait if not yet available
    const voices = window.speechSynthesis.getVoices()
    if (voices.length > 0) {
      // Small delay needed after cancel() in Chrome to avoid silent failure
      setTimeout(doSpeak, 50)
    } else {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.onvoiceschanged = null
        doSpeak()
      }
    }
  }, [])

  useEffect(() => {
    if (currentWord) speak(currentWord)
    return () => window.speechSynthesis.cancel()
  }, [currentIndex, currentWord, speak])

  useEffect(() => {
    if (!wordList) navigate('/')
  }, [wordList, navigate])

  const advance = useCallback(() => {
    if (isLast) {
      const sessionId = crypto.randomUUID()
      saveSession({
        id: sessionId,
        wordListId: id!,
        wordListName: wordList!.name,
        date: new Date().toISOString(),
        results: [...results],
      })
      navigate(`/report/${sessionId}`)
    } else {
      setCurrentIndex(i => i + 1)
      setInput('')
      setFeedback(null)
    }
  }, [isLast, results, id, wordList, saveSession, navigate])

  const handleSubmit = () => {
    if (feedback || !input.trim()) return
    const attempt = input.trim().toLowerCase()
    const correct = attempt === currentWord
    setResults(prev => [...prev, { word: currentWord, attempt, correct }])
    setFeedback(correct ? 'correct' : 'wrong')
    setTimeout(() => advance(), correct ? 900 : 1800)
  }

  if (!wordList || words.length === 0) return null

  const progressPct = (currentIndex / words.length) * 100

  const inputClass = [
    styles.wordInput,
    feedback === 'correct' ? styles.wordInputCorrect : '',
    feedback === 'wrong'   ? styles.wordInputWrong   : '',
    feedback === 'wrong'   ? 'anim-shake'            : '',
  ].filter(Boolean).join(' ')

  return (
    <div className={styles.page}>
      {/* Decorative background stars */}
      {STAR_POSITIONS.map((s, i) => (
        <div
          key={i}
          className="absolute select-none pointer-events-none opacity-[0.12]"
          style={{
            top: s.top, left: s.left,
            fontSize: s.size,
            animation: `float ${s.dur} ease-in-out infinite`,
            animationDelay: s.delay,
          }}
        >
          ⭐
        </div>
      ))}

      {/* Progress bar */}
      <div className={styles.progressTrack}>
        <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
      </div>

      {/* Top bar */}
      <div className={styles.topBar}>
        <button
          className={styles.quitBtn}
          onClick={() => { window.speechSynthesis.cancel(); navigate('/') }}
        >
          ✕ Quit
        </button>
        <span className={styles.counter}>{currentIndex + 1} / {words.length}</span>
      </div>

      {/* Card */}
      <div className={`anim-pop-in ${styles.card}`} key={currentIndex}>
        <button
          onClick={() => speak(currentWord)}
          disabled={isSpeaking}
          className={`${styles.speakBtn} ${isSpeaking ? styles.speakBtnActive : ''}`}
          title="Hear the word"
        >
          {isSpeaking ? '🔊' : '🔈'}
        </button>

        <p className="font-display text-base text-gray-400 m-0 mb-6 tracking-wide">
          {isSpeaking ? 'Listening…' : 'Tap 🔈 to hear the word again'}
        </p>

        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          disabled={!!feedback}
          placeholder="Type the word..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          className={inputClass}
        />

        {feedback === 'correct' && (
          <div className="anim-pop-in font-display text-teal text-[1.5rem] mt-4">
            ✅ Correct! Well done! ⭐
          </div>
        )}
        {feedback === 'wrong' && (
          <div className="anim-pop-in font-display text-coral mt-4">
            <div className="text-[1.3rem]">❌ The correct spelling is:</div>
            <div className="text-[2rem] text-navy tracking-[3px] mt-1">{currentWord}</div>
          </div>
        )}

        {!feedback && (
          <button
            onClick={handleSubmit}
            disabled={!input.trim()}
            className={styles.submitBtn}
          >
            Check Spelling ✓
          </button>
        )}
      </div>

      <p className="font-display text-[#4a4a6a] text-base mt-6">{wordList.name}</p>
    </div>
  )
}
