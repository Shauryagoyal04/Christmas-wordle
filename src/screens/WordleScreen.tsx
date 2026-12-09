import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ANSWER, COMPLIMENTS, SLAP, brutalRoast, config, roastFor, type Beat } from '../config'
import { Avatar, type Mood } from '../components/Avatar'
import { SpeechBubble } from '../components/SpeechBubble'
import { Keyboard } from '../components/Keyboard'
import { FLIP_DURATION, FLIP_STAGGER, Tile } from '../components/Tile'
import { celebrate } from '../lib/confetti'
import { sfx } from '../lib/sound'
import { evaluate, isValidWord, keyboardStates, type LetterState } from '../lib/wordle'

const LEN = ANSWER.length
const REVEAL_MS = ((LEN - 1) * FLIP_STAGGER + FLIP_DURATION) * 1000
/** The 4th wrong guess is the one that gets Sadu slapped. */
const SLAP_ON_GUESS = 4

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
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing')
  const [beat, setBeat] = useState<Beat>(t.start)

  // --- the little story between them ---
  const [anger, setAnger] = useState(0) // 0 calm … 3 red, 4 = about to slap
  const [slapped, setSlapped] = useState(false)
  const slappedRef = useRef(false)
  const [cutscene, setCutscene] = useState(false)
  const [slapFx, setSlapFx] = useState(false)

  const usedLines = useRef(new Set<string>())
  // What she has already uncovered: green positions and letters known to be in the word.
  const known = useRef({ greens: new Set<number>(), letters: new Set<string>() })

  const rowControls = useAnimationControls()
  const dollControls = useAnimationControls()
  const saduControls = useAnimationControls()
  const shakeControls = useAnimationControls()
  const saduRef = useRef<HTMLDivElement>(null)
  const dollRef = useRef<HTMLDivElement>(null)
  const boardRef = useRef<HTMLDivElement>(null)

  const timers = useRef<number[]>([])
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    const list = timers.current
    return () => {
      alive.current = false
      list.forEach(clearTimeout)
    }
  }, [])
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))
  const wait = (ms: number) => new Promise<void>((r) => later(r, ms))

  const busy = revealingRow !== null || status !== 'playing' || cutscene

  const shakeRow = () => void rowControls.start({ x: [0, -9, 9, -7, 7, -3, 0], transition: { duration: 0.42 } })

  /** She storms over the board, slaps him, and hops back with attitude. */
  const runSlap = async () => {
    const s = saduRef.current?.getBoundingClientRect()
    const d = dollRef.current?.getBoundingClientRect()
    const b = boardRef.current?.getBoundingClientRect()
    if (!s || !d || !b || !alive.current) return

    setBeat(SLAP.approach)
    const X = s.right - 10 - d.left // how far left she travels (negative)
    const land = Math.max(24, b.top + 44 - d.bottom) // feet on the first row of tiles
    const times = [0, 0.12, 0.25, 0.4, 0.55, 0.7, 0.82, 0.92, 1]
    const dur = 2
    ;[0.25, 0.55, 0.82, 1].forEach((f) => later(sfx.hop, f * dur * 1000))
    await dollControls.start(
      {
        x: times.map((f) => f * X),
        y: [0, -24, land, land - 36, land, land - 36, land, -28, 0],
        scaleY: [1, 1.06, 0.84, 1.06, 0.84, 1.06, 0.84, 1.06, 0.92],
      },
      { duration: dur, times, ease: 'easeInOut' },
    )
    if (!alive.current) return
    void dollControls.start({ scaleY: 1 }, { duration: 0.1 })

    // wind up…
    setBeat({ ...SLAP.approach, doll: 'slap' })
    await wait(280)
    if (!alive.current) return

    // …SLAP
    sfx.slap()
    slappedRef.current = true
    setSlapped(true)
    setSlapFx(true)
    void saduControls.start({ rotate: [0, -26, 10, -4, 0], x: [0, -16, 4, 0, 0] }, { duration: 0.65 })
    void shakeControls.start({ x: [0, -8, 8, -5, 3, 0] }, { duration: 0.4 })
    await wait(420)
    setBeat(SLAP.after)
    await wait(800)
    setSlapFx(false)
    if (!alive.current) return

    // hop back, chin up
    const back = [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1]
    ;[2 / 6, 4 / 6, 1].forEach((f) => later(sfx.hop, f * 1700))
    await dollControls.start(
      {
        x: back.map((f) => X * (1 - f)),
        y: [0, -20, 0, -20, 0, -20, 0],
        rotate: [-8, -8, -8, -8, -8, -8, 0],
      },
      { duration: 1.7, times: back, ease: 'easeInOut' },
    )
    if (!alive.current) return

    // back home, all better
    setAnger(0)
    setBeat(SLAP.settled)
    setCutscene(false)
  }

  const submit = useCallback(() => {
    const scared = slappedRef.current
    if (current.length < LEN) {
      shakeRow()
      sfx.error()
      setBeat(scared ? t.notEnoughScared : t.notEnough)
      return
    }
    if (!isValidWord(current, ANSWER)) {
      shakeRow()
      sfx.error()
      setBeat(scared ? t.notAWordScared : t.notAWord)
      return
    }
    const row = guesses.length
    const guessNo = row + 1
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
      setRevealedRows(guessNo)
      if (won) {
        setStatus('won')
        setAnger(0)
        setBeat({ say: COMPLIMENTS[guessNo], sadu: 'cheer', doll: 'shy' })
        sfx.success()
        celebrate()
        later(() => onWin(guessNo), 2800)
      } else if (guessNo >= max) {
        setStatus('lost')
        setBeat(t.lost)
        sfx.error()
        later(onLose, 2200)
      } else if (guessNo === SLAP_ON_GUESS && !slappedRef.current) {
        // The brutal one. She's had enough.
        setCutscene(true)
        setAnger(4)
        setBeat(brutalRoast(usedLines.current))
        later(() => void runSlap(), 2600)
      } else {
        const score = result.reduce((n, s) => n + (s === 'correct' ? 2 : s === 'present' ? 1 : 0), 0)
        const r = roastFor({ score, newInfo, guessNo, slapped: slappedRef.current, used: usedLines.current })
        if (r.angers) setAnger((a) => Math.min(3, a + 1))
        setBeat(r)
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
  // While a row flips they both watch (in character); afterwards they react to the line.
  const checking = revealingRow !== null
  const saduMood: Mood = checking ? (slapped ? 'scared' : t.checking.sadu) : beat.sadu
  const dollMood: Mood = checking ? (anger >= 2 ? 'angry' : t.checking.doll) : beat.doll
  const dollFlush = anger >= 4 ? 1 : Math.min(anger, 3) * 0.26

  return (
    <motion.div
      animate={shakeControls}
      className="flex min-h-dvh flex-col items-center justify-between gap-3 px-3 pt-[max(12px,env(safe-area-inset-top))] pb-[max(12px,env(safe-area-inset-bottom))]"
    >
      {/* Header: title, then Sadu ↔ speech bubble ↔ Doll */}
      <header className="relative z-20 flex w-full max-w-[440px] flex-col items-center gap-1">
        <h1 className="px-12 text-center font-display text-[clamp(1.25rem,5.8vw,1.75rem)] leading-tight font-bold tracking-tight whitespace-nowrap">
          <span className="text-shimmer">{t.title}</span> <span aria-hidden>✨</span>
        </h1>
        <div className="relative flex h-[66px] w-full items-center gap-1.5">
          <motion.div ref={saduRef} animate={saduControls} className="-mb-3 shrink-0" style={{ originY: 1 }}>
            <Avatar who="sadu" mood={saduMood} size={54} slapped={slapped} />
          </motion.div>
          <SpeechBubble text={beat.say} tail="left" size="sm" className="min-w-0 flex-1" />
          <motion.div ref={dollRef} animate={dollControls} className="relative z-10 -mb-3 shrink-0" style={{ originY: 1 }}>
            <Avatar who="doll" mood={dollMood} size={54} flush={dollFlush} />
          </motion.div>

          <AnimatePresence>
            {slapFx && (
              <motion.div
                className="pointer-events-none absolute -top-3 left-8 z-30"
                initial={{ scale: 0, rotate: -25, opacity: 0 }}
                animate={{ scale: 1, rotate: -12, opacity: 1 }}
                exit={{ scale: 1.4, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 14 }}
              >
                <svg viewBox="0 0 120 80" width="96" height="64" aria-hidden>
                  <path
                    d="M60 2 L70 22 L92 10 L86 32 L116 34 L92 46 L108 68 L80 58 L70 78 L58 58 L34 74 L38 50 L6 50 L30 36 L12 16 L40 22 Z"
                    fill="#F3C969"
                    stroke="#E94E87"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <text x="60" y="47" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="22" fill="#54243C">
                    SLAP!
                  </text>
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Board */}
      <div className="relative flex flex-col items-center gap-2.5">
        <div
          ref={boardRef}
          className="card grid grid-rows-6 gap-[6px] rounded-3xl p-3"
          style={{ width: 'min(340px, calc(100vw - 32px), calc((100dvh - 390px) * 0.86))' }}
        >
          {Array.from({ length: max }, (_, r) => {
            const isCurrent = r === guesses.length
            const word = r < guesses.length ? guesses[r] : isCurrent ? current : ''
            const rowEval = r < guesses.length ? evals[r] : undefined
            return (
              <motion.div key={r} className="grid grid-cols-5 gap-[6px]" animate={isCurrent ? rowControls : undefined}>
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
    </motion.div>
  )
}
