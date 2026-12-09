import { WORDS } from '../data/words'

export type LetterState = 'correct' | 'present' | 'absent'

const VALID = new Set(WORDS.split(' '))

export function isValidWord(word: string, answer: string) {
  const w = word.toLowerCase()
  return w === answer.toLowerCase() || VALID.has(w)
}

/** Standard Wordle scoring, including repeated letters. */
export function evaluate(guess: string, answer: string): LetterState[] {
  const g = guess.toUpperCase().split('')
  const a = answer.toUpperCase().split('')
  const result: LetterState[] = Array(g.length).fill('absent')
  const remaining: Record<string, number> = {}

  // First pass: exact matches. Count the unmatched answer letters.
  g.forEach((ch, i) => {
    if (ch === a[i]) result[i] = 'correct'
    else remaining[a[i]] = (remaining[a[i]] ?? 0) + 1
  })
  // Second pass: right letter, wrong spot — only as many times as it's still unused.
  g.forEach((ch, i) => {
    if (result[i] === 'correct') return
    if (remaining[ch] > 0) {
      result[i] = 'present'
      remaining[ch]--
    }
  })
  return result
}

const RANK: Record<LetterState, number> = { absent: 0, present: 1, correct: 2 }

/** Best known state for each letter, for colouring the keyboard. */
export function keyboardStates(guesses: string[], evals: LetterState[][]) {
  const map: Record<string, LetterState> = {}
  guesses.forEach((guess, r) =>
    guess.split('').forEach((ch, i) => {
      const s = evals[r][i]
      if (!map[ch] || RANK[s] > RANK[map[ch]]) map[ch] = s
    }),
  )
  return map
}
