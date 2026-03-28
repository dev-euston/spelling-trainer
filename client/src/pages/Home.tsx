import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useWordLists, useSessions } from '../store/spellingStore'
import WordListCard from '../components/home/WordListCard'
import SessionHistoryItem from '../components/home/SessionHistoryItem'
import EmptyState from '../components/shared/EmptyState'
import styles from './Home.module.css'

export default function Home() {
  const { lists, deleteList } = useWordLists()
  const { sessions, deleteSessionHistory } = useSessions()
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  const allSelected = sessions.length > 0 && sessions.slice(0, 5).every(s => selectedIds.has(s.id))

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(sessions.slice(0, 5).map(s => s.id)))
    }
  }

  const handleToggle = (id: string, checked: boolean) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (checked) next.add(id)
      else next.delete(id)
      return next
    })
  }

  const handleDeleteSelected = () => {
    deleteSessionHistory([...selectedIds])
    setSelectedIds(new Set())
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-navy px-8 py-6">
        <h1 className="font-display text-yellow text-[2.5rem] m-0 leading-none">⭐ Spell Star</h1>
        <p className="text-[#8888aa] mt-1 text-sm m-0">Practice makes perfect!</p>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-display text-[1.75rem] text-navy m-0">Word Lists</h2>
          <Link to="/list/new" className={styles.newListBtn}>+ New List</Link>
        </div>

        {lists.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex flex-col gap-3">
            {lists.map((list, i) => (
              <WordListCard key={list.id} list={list} index={i} onDelete={deleteList} />
            ))}
          </div>
        )}

        {sessions.length > 0 && (
          <div className="mt-10">
            <div className="flex justify-between items-center mt-0 mb-4">
              <h2 className="font-display text-[1.75rem] text-navy m-0">Recent Sessions</h2>
              {selectedIds.size > 0 && (
                <button
                  onClick={handleDeleteSelected}
                  className="text-sm text-red-600 border border-red-300 rounded px-3 py-1 hover:bg-red-50"
                >
                  Delete selected ({selectedIds.size})
                </button>
              )}
            </div>
            <label className="flex items-center gap-2 mb-3 text-sm text-navy cursor-pointer">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleSelectAll}
              />
              {allSelected ? 'Deselect All' : 'Select All'}
            </label>
            <div className="flex flex-col gap-3">
              {sessions.slice(0, 5).map(session => (
                <SessionHistoryItem
                  key={session.id}
                  session={session}
                  isSelectable={true}
                  isSelected={selectedIds.has(session.id)}
                  onToggle={handleToggle}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}