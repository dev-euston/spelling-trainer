import { useState } from 'react'
import type { WordList, SessionResult } from '../types'

const LISTS_KEY = 'spell_star_lists'
const SESSIONS_KEY = 'spell_star_sessions'

export function useWordLists() {
  const [lists, setLists] = useState<WordList[]>(() => {
    const stored = localStorage.getItem(LISTS_KEY)
    return stored ? JSON.parse(stored) : []
  })

  const persist = (updated: WordList[]) => {
    setLists(updated)
    localStorage.setItem(LISTS_KEY, JSON.stringify(updated))
  }

  return {
    lists,
    addList: (list: WordList) => persist([...lists, list]),
    updateList: (list: WordList) => persist(lists.map(l => l.id === list.id ? list : l)),
    deleteList: (id: string) => persist(lists.filter(l => l.id !== id)),
    getList: (id: string) => lists.find(l => l.id === id),
  }
}

export function useSessions() {
  const [sessions, setSessions] = useState<SessionResult[]>(() => {
    const stored = localStorage.getItem(SESSIONS_KEY)
    return stored ? JSON.parse(stored) : []
  })

  const saveSession = (session: SessionResult) => {
    const updated = [session, ...sessions]
    setSessions(updated)
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(updated))
    return session
  }

  const getSession = (id: string) => sessions.find(s => s.id === id)

  const deleteAttemptEntry = (id: string) => {
    const updated = sessions.filter(s => s.id !== id)
    setSessions(updated)
    localStorage.setItem(SESSIONS_KEY, JSON.stringify(updated))
  }

  const deleteAllAttempts = () => {
    setSessions([])
    localStorage.setItem(SESSIONS_KEY, JSON.stringify([]))
  }

  return { sessions, saveSession, getSession, deleteAttemptEntry, deleteAllAttempts }
}