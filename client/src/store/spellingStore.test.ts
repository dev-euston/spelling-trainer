import { renderHook, act } from '@testing-library/react'
import { useWordLists, useSessions } from './spellingStore'
import type { WordList, SessionResult } from '../types'

const LISTS_KEY = 'spell_star_lists'
const SESSIONS_KEY = 'spell_star_sessions'

const makeList = (overrides: Partial<WordList> = {}): WordList => ({
  id: 'list-1',
  name: 'Animals',
  words: ['cat', 'dog'],
  createdAt: new Date().toISOString(),
  ...overrides,
})

const makeSession = (overrides: Partial<SessionResult> = {}): SessionResult => ({
  id: 'sess-1',
  wordListId: 'list-1',
  wordListName: 'Animals',
  date: new Date().toISOString(),
  results: [
    { word: 'cat', attempt: 'cat', correct: true },
    { word: 'dog', attempt: 'dog', correct: true },
  ],
  ...overrides,
})

beforeEach(() => localStorage.clear())

describe('useWordLists', () => {
  test('starts with empty lists when localStorage is empty', () => {
    const { result } = renderHook(() => useWordLists())
    expect(result.current.lists).toEqual([])
  })

  test('addList adds a list and it appears in lists', () => {
    const { result } = renderHook(() => useWordLists())
    const list = makeList()
    act(() => { result.current.addList(list) })
    expect(result.current.lists).toHaveLength(1)
    expect(result.current.lists[0]).toEqual(list)
  })

  test('addList persists to localStorage', () => {
    const { result } = renderHook(() => useWordLists())
    const list = makeList()
    act(() => { result.current.addList(list) })
    const stored = JSON.parse(localStorage.getItem(LISTS_KEY)!)
    expect(stored).toHaveLength(1)
    expect(stored[0]).toEqual(list)
  })

  test('updateList updates existing list by id', () => {
    const { result } = renderHook(() => useWordLists())
    const list = makeList()
    const other = makeList({ id: 'list-2', name: 'Other' })
    act(() => { result.current.addList(list) })
    act(() => { result.current.addList(other) })
    const updated = { ...list, name: 'Updated Name' }
    act(() => { result.current.updateList(updated) })
    const updatedList = result.current.lists.find(l => l.id === 'list-1')
    const untouchedList = result.current.lists.find(l => l.id === 'list-2')
    expect(updatedList?.name).toBe('Updated Name')
    expect(untouchedList?.name).toBe('Other')
  })

  test('deleteList removes a list by id', () => {
    const { result } = renderHook(() => useWordLists())
    const list = makeList()
    act(() => { result.current.addList(list) })
    act(() => { result.current.deleteList('list-1') })
    expect(result.current.lists).toHaveLength(0)
  })

  test('getList returns the correct list by id', () => {
    const { result } = renderHook(() => useWordLists())
    const list = makeList()
    act(() => { result.current.addList(list) })
    expect(result.current.getList('list-1')).toEqual(list)
  })

  test('getList returns undefined for missing id', () => {
    const { result } = renderHook(() => useWordLists())
    expect(result.current.getList('nonexistent')).toBeUndefined()
  })

  test('loads lists from localStorage on init', () => {
    const list = makeList()
    localStorage.setItem(LISTS_KEY, JSON.stringify([list]))
    const { result } = renderHook(() => useWordLists())
    expect(result.current.lists).toHaveLength(1)
    expect(result.current.lists[0]).toEqual(list)
  })
})

describe('useSessions', () => {
  test('starts with empty sessions when localStorage is empty', () => {
    const { result } = renderHook(() => useSessions())
    expect(result.current.sessions).toEqual([])
  })

  test('saveSession adds session to front of list (prepends)', () => {
    const { result } = renderHook(() => useSessions())
    const sess1 = makeSession({ id: 'sess-1' })
    const sess2 = makeSession({ id: 'sess-2' })
    act(() => { result.current.saveSession(sess1) })
    act(() => { result.current.saveSession(sess2) })
    expect(result.current.sessions[0].id).toBe('sess-2')
    expect(result.current.sessions[1].id).toBe('sess-1')
  })

  test('saveSession persists to localStorage', () => {
    const { result } = renderHook(() => useSessions())
    const session = makeSession()
    act(() => { result.current.saveSession(session) })
    const stored = JSON.parse(localStorage.getItem(SESSIONS_KEY)!)
    expect(stored).toHaveLength(1)
    expect(stored[0]).toEqual(session)
  })

  test('getSession returns session by id', () => {
    const { result } = renderHook(() => useSessions())
    const session = makeSession()
    act(() => { result.current.saveSession(session) })
    expect(result.current.getSession('sess-1')).toEqual(session)
  })

  test('getSession returns undefined for missing id', () => {
    const { result } = renderHook(() => useSessions())
    expect(result.current.getSession('nonexistent')).toBeUndefined()
  })

  test('deleteAttemptEntry removes only the targeted entry and leaves others intact', () => {
    const { result } = renderHook(() => useSessions())
    const sess1 = makeSession({ id: 'sess-1' })
    const sess2 = makeSession({ id: 'sess-2' })
    const sess3 = makeSession({ id: 'sess-3' })
    act(() => { result.current.saveSession(sess1) })
    act(() => { result.current.saveSession(sess2) })
    act(() => { result.current.saveSession(sess3) })
    act(() => { result.current.deleteAttemptEntry('sess-2') })
    expect(result.current.sessions).toHaveLength(2)
    expect(result.current.sessions.find(s => s.id === 'sess-2')).toBeUndefined()
    expect(result.current.sessions.find(s => s.id === 'sess-1')).toEqual(sess1)
    expect(result.current.sessions.find(s => s.id === 'sess-3')).toEqual(sess3)
  })

  test('deleteAttemptEntry persists the removal to localStorage', () => {
    const { result } = renderHook(() => useSessions())
    const sess1 = makeSession({ id: 'sess-1' })
    const sess2 = makeSession({ id: 'sess-2' })
    act(() => { result.current.saveSession(sess1) })
    act(() => { result.current.saveSession(sess2) })
    act(() => { result.current.deleteAttemptEntry('sess-1') })
    const stored = JSON.parse(localStorage.getItem(SESSIONS_KEY)!)
    expect(stored).toHaveLength(1)
    expect(stored[0].id).toBe('sess-2')
  })

  test('deleteAllAttempts clears all entries from the history', () => {
    const { result } = renderHook(() => useSessions())
    act(() => { result.current.saveSession(makeSession({ id: 'sess-1' })) })
    act(() => { result.current.saveSession(makeSession({ id: 'sess-2' })) })
    act(() => { result.current.saveSession(makeSession({ id: 'sess-3' })) })
    act(() => { result.current.deleteAllAttempts() })
    expect(result.current.sessions).toEqual([])
  })

  test('deleteAllAttempts persists the empty state to localStorage', () => {
    const { result } = renderHook(() => useSessions())
    act(() => { result.current.saveSession(makeSession({ id: 'sess-1' })) })
    act(() => { result.current.saveSession(makeSession({ id: 'sess-2' })) })
    act(() => { result.current.deleteAllAttempts() })
    const stored = JSON.parse(localStorage.getItem(SESSIONS_KEY)!)
    expect(stored).toEqual([])
  })
})