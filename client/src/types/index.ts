export interface WordList {
  id: string
  name: string
  words: string[]
  createdAt: string
}

export interface WordResult {
  word: string
  attempt: string
  correct: boolean
}

export interface SessionResult {
  id: string
  wordListId: string
  wordListName: string
  date: string
  results: WordResult[]
}
