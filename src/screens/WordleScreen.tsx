import { motion, useAnimationControls } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ANSWER, COMPLIMENTS, config, roastFor, type Beat } from '../config'
import { Avatar } from '../components/Avatar'
import { SpeechBubble } from '../components/SpeechBubble'
import { Keyboard } from '../components/Keyboard'
import { FLIP_DURATION, FLIP_STAGGER, Tile } from '../components/Tile'
import { celebrate } from '../lib/confetti'
import { sfx } from '../lib/sound'
import { evaluate, isValidWord, keyboardStates, type LetterState } from '../lib/wordle'

const LEN = ANSWER.length
const REVEAL_MS = ((LEN - 1) * FLIP_STAGGER + FLIP_DURATION) * 1000

type Props = {
  onWin: (guessCount: number) => void
  onLose: () => void
}

export function WordleScreen({ onWin, onLose }: Props) {
  const t = config.wordle
  const max = config.maxGuesses

  const [guesses, setGuesses] = useState<string[]>([])
  const [evals, setEvals] = useState<LetterState[][]>([])
  const [current, setCurrent] = useState('')
  const [revealingRow, setRevealingRow] = useState<number | null>(null)
  const [revealedRows, setRevealedRows] = useState(0)
  const rowControls = useAnimationControls()
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing')
  const [beat, setBeat] = useState<Beat>(t.start)
  const usedLines = useRef(new Set<string>())
  // What she has already uncovered: green positions and letters known to be in the word.
  const known = useRef({ greens: new Set<number>(), letters: new Set<string>() })
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))

  const busy = revealingRow !== null || status !== 'playing'

  const shakeRow = () => void rowControls.start({ x: [0, -9, 9, -7, 7, -3, 0], transition: { duration: 0.42 } })

  const submit = useCallback(() => {
    if (current.length < LEN) {
      shakeRow()
      sfx.error()
      setBeat(t.notEnough)
      return
    }
    if (!isValidWord(current, ANSWER)) {
      shakeRow()
      sfx.error()
      setBeat(t.notAWord)
      return
    }
    const row = guesses.length
    const result = evaluate(current, ANSWER)
    const won = current === ANSWER
    const guess = current
    const k = known.current
    const newInfo = result.some(
      (st, i) => (st === 'correct' && !k.greens.has(i)) || (st !== 'absent' && !k.letters.has(guess[i])),
    )
    result.forEach((st, i) => {
      if (st === 'correct') k.greens.add(i)
      if (st !== 'absent') k.letters.add(guess[i])
    })
    setGuesses((g) => [...g, current])
    setEvals((e) => [...e, result])
    setCurrent('')
    setRevealingRow(row)

    later(() => {
      setRevealingRow(null)
      setRevealedRows(row + 1)
      if (won) {
        setStatus('won')
        setBeat({ say: COMPLIMENTS[row + 1], sadu: 'cheer', doll: 'shy' })
        sfx.success()
        celebrate()
        later(() => onWin(row + 1), 2600)
      } else if (row + 1 >= max) {
        setStatus('lost')
        setBeat(t.lost)
        sfx.error()
        later(onLose, 1800)
      } else {
        // Roast scales with how good the guess was: greens count double.
        const score = result.reduce((n, s) => n + (s === 'correct' ? 2 : s === 'present' ? 1 : 0), 0)
        setBeat(roastFor(score, newInfo, usedLines.current))
      }
    }, REVEAL_MS + 80)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, guesses.length, max, onLose, onWin])

  const onKey = useCallback(
    (key: string) => {
      if (busy) return
      if (key === 'ENTER') return submit()
      if (key === 'BACK') return setCurrent((c) => c.slice(0, -1))
      if (/^[A-Z]$/.test(key) && current.length < LEN) {
        sfx.key()
        setCurrent((c) => (c.length < LEN ? c + key : c))
      }
    },
    [busy, current.length, submit],
  )

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'Enter') {
        e.preventDefault()
        onKey('ENTER')
      } else if (e.key === 'Backspace') onKey('BACK')
      else if (/^[a-zA-Z]$/.test(e.key)) onKey(e.key.toUpperCase())
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onKey])

  // Keyboard only learns colours once a row has finished flipping.
  const keyStates = useMemo(
    () => keyboardStates(guesses.slice(0, revealedRows), evals.slice(0, revealedRows)),
    [guesses, evals, revealedRows],
  )

  const remaining = max - guesses.length
  // While a row is flipping both of them watch; afterwards they react to the beat.
  const saduMood = revealingRow !== null ? t.checking.sadu : beat.sadu
  const dollMood = revealingRow !== null ? t.checking.doll : beat.doll

  return (
    <div className="flex min-h-dvh flex-col items-center justify-between gap-3 px-3 pt-[max(12px,env(safe-area-inset-top))] pb-[max(12px,env(safe-area-inset-bottom))]">
      {/* Header: title, then Sadu ↔ speech bubble ↔ Doll */}
      <header className="flex w-full max-w-[440px] flex-col items-center gap-1">
        <h1 className="px-12 text-center font-display text-[clamp(1.25rem,5.8vw,1.75rem)] leading-tight font-bold tracking-tight whitespace-nowrap">
          <span className="text-shimmer">{t.title}</span> <span aria-hidden>✨</span>
        </h1>
        <div className="flex h-[66px] w-full items-center gap-1.5">
          <div className="-mb-3 shrink-0">
            <Avatar who="sadu" mood={saduMood} size={54} />
          </div>
          <SpeechBubble text={beat.say} tail="left" size="sm" className="min-w-0 flex-1" />
          <div className="-mb-3 shrink-0">
            <Avatar who="doll" mood={dollMood} size={54} />
          </div>
        </div>
      </header>

      {/* Board */}
      <div className="relative flex flex-col items-center gap-2.5">

        <div
          className="card grid grid-rows-6 gap-[6px] rounded-3xl p-3"
          style={{ width: 'min(340px, calc(100vw - 32px), calc((100dvh - 390px) * 0.86))' }}
        >
          {Array.from({ length: max }, (_, r) => {
            const isCurrent = r === guesses.length
            const word = r < guesses.length ? guesses[r] : isCurrent ? current : ''
            const rowEval = r < guesses.length ? evals[r] : undefined
            return (
              <motion.div
                key={r}
                className="grid grid-cols-5 gap-[6px]"
                animate={isCurrent ? rowControls : undefined}
              >
                {Array.from({ length: LEN }, (_, i) => (
                  <Tile
                    key={i}
                    index={i}
                    letter={word[i]}
                    state={rowEval?.[i]}
                    revealing={revealingRow === r}
                    bounce={status === 'won' && r === guesses.length - 1}
                  />
                ))}
              </motion.div>
            )
          })}
        </div>

        {/* Remaining guesses */}
        <div className="flex items-center gap-2" aria-label={`${remaining} guesses left`}>
          <div className="flex gap-1">
            {Array.from({ length: max }, (_, i) => (
              <motion.svg
                key={i}
                viewBox="0 0 24 24"
                width="15"
                height="15"
                animate={{ scale: i < remaining ? 1 : 0.8, opacity: i < remaining ? 1 : 0.3 }}
              >
                <path
                  d="M12 21s-8-5.2-8-11.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8C20 15.8 12 21 12 21z"
                  fill={i < remaining ? '#FF78A8' : '#BFA6B3'}
                />
              </motion.svg>
            ))}
          </div>
          <span className="text-xs font-bold tracking-wide text-plum-soft">
            {status === 'playing' ? t.guessesLeft(remaining) : status === 'won' ? 'solved ♡' : 'out of guesses'}
          </span>
        </div>
      </div>

      <Keyboard states={keyStates} onKey={onKey} disabled={busy} />
    </div>
  )
}
