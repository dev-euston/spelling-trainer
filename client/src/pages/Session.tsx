import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useWordLists, useSessions } from '../store/spellingStore'
import type { WordResult } from '../types'
import styles from './Session.module.css'
import StarBackground from '../components/session/StarBackground'
import ProgressBar from '../components/session/ProgressBar'
import SpeakButton from '../components/session/SpeakButton'
import WordInput from '../components/session/WordInput'
import FeedbackMessage from '../components/session/FeedbackMessage'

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

  const advance = useCallback((latestResults: WordResult[]) => {
    if (isLast) {
      const sessionId = crypto.randomUUID()
      saveSession({
        id: sessionId,
        wordListId: id!,
        wordListName: wordList!.name,
        date: new Date().toISOString(),
        results: latestResults,
      })
      navigate(`/report/${sessionId}`)
    } else {
      setCurrentIndex(i => i + 1)
      setInput('')
      setFeedback(null)
    }
  }, [isLast, id, wordList, saveSession, navigate])

  const handleSubmit = () => {
    if (feedback || !input.trim()) return
    const attempt = input.trim().toLowerCase()
    const correct = attempt === currentWord
    const newResults = [...results, { word: currentWord, attempt, correct }]
    setResults(newResults)
    setFeedback(correct ? 'correct' : 'wrong')
    setTimeout(() => advance(newResults), correct ? 900 : 1800)
  }

  if (!wordList || words.length === 0) return null

  return (
    <div className={styles.page}>
      <StarBackground />

      <ProgressBar current={currentIndex} total={words.length} />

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
        <SpeakButton isSpeaking={isSpeaking} onSpeak={() => speak(currentWord)} />

        <p className="font-display text-base text-gray-400 m-0 mb-6 tracking-wide">
          {isSpeaking ? 'Listening…' : 'Tap 🔈 to hear the word again'}
        </p>

        <WordInput
          value={input}
          onChange={(val) => setInput(val)}
          onSubmit={handleSubmit}
          disabled={!!feedback}
          inputRef={inputRef}
          feedback={feedback}
        />

        <FeedbackMessage feedback={feedback} word={currentWord} />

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
