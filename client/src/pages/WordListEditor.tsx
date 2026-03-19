import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useWordLists } from '../store/spellingStore'
import type { WordList } from '../types'
import styles from './WordListEditor.module.css'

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
    if (!trimmedName) { setError('Please give your list a name.'); return }

    const words = wordsText
      .split('\n')
      .map(w => w.trim().toLowerCase())
      .filter(w => w.length > 0)
    if (words.length === 0) { setError('Add at least one word.'); return }

    const list: WordList = {
      id: isNew ? crypto.randomUUID() : id!,
      name: trimmedName,
      words,
      createdAt: isNew
        ? new Date().toISOString()
        : (getList(id!)?.createdAt ?? new Date().toISOString()),
    }

    if (isNew) addList(list)
    else updateList(list)

    navigate('/')
  }

  const wordCount = wordsText.split('\n').filter(w => w.trim()).length

  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-navy px-8 py-5 flex items-center gap-4">
        <Link to="/" className={styles.backLink}>← Back</Link>
        <h1 className="font-display text-yellow text-[1.75rem] m-0">
          {isNew ? 'New Word List' : 'Edit Word List'}
        </h1>
      </header>

      <main className="max-w-xl mx-auto px-6 py-8">
        {/* Name */}
        <div className="mb-6">
          <label className="block font-display text-[1.2rem] text-navy mb-2">
            List Name
          </label>
          <input
            type="text"
            value={name}
            onChange={e => { setName(e.target.value); setError('') }}
            placeholder="e.g. Week 5 Words"
            className={styles.formInput}
          />
        </div>

        {/* Words */}
        <div className="mb-6">
          <label className="block font-display text-[1.2rem] text-navy mb-2">
            Words
            <span className="font-sans text-sm font-semibold text-gray-400 ml-2">
              (one word per line)
            </span>
          </label>
          <textarea
            value={wordsText}
            onChange={e => { setWordsText(e.target.value); setError('') }}
            placeholder={"apple\nbanana\nelephant\n..."}
            rows={12}
            className={styles.formInput}
            style={{ resize: 'vertical', lineHeight: 1.8 }}
          />
          <p className="text-gray-400 text-sm mt-1 font-semibold">
            {wordCount} word{wordCount !== 1 ? 's' : ''} added
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="anim-shake bg-red-50 border-[3px] border-coral rounded-xl px-4 py-3 text-coral font-extrabold mb-5">
            ⚠️ {error}
          </div>
        )}

        <button onClick={handleSave} className={styles.saveBtn}>
          Save List ✓
        </button>
      </main>
    </div>
  )
}
