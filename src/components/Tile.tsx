import { motion } from 'framer-motion'
import type { LetterState } from '../lib/wordle'

export const TILE_COLORS: Record<LetterState, string> = {
  correct: 'bg-gradient-to-b from-[#F0619A] to-rose-deep text-white border-transparent',
  present: 'bg-gradient-to-b from-[#F7D98A] to-gold text-plum border-transparent',
  absent: 'bg-gradient-to-b from-[#C9B3BF] to-mauve text-white border-transparent',
}

type Props = {
  letter?: string
  state?: LetterState
  /** index within the row, used to stagger the flip */
  index: number
  revealing?: boolean
  bounce?: boolean
}

export const FLIP_STAGGER = 0.28
export const FLIP_DURATION = 0.55

export function Tile({ letter, state, index, revealing, bounce }: Props) {
  const filled = !!letter
  const flipped = !!state

  return (
    <motion.div
      className="relative aspect-square w-full [perspective:600px]"
      animate={
        bounce
          ? { y: [0, -18, 0, -6, 0] }
          : filled && !flipped
            ? { scale: [1, 1.1, 1] }
            : { scale: 1 }
      }
      transition={bounce ? { duration: 0.6, delay: index * 0.09 } : { duration: 0.12 }}
      key={letter ? `f-${letter}` : 'e'}
    >
      <motion.div
        className="tile-inner relative h-full w-full"
        initial={false}
        animate={{ rotateX: flipped ? 180 : 0 }}
        transition={
          revealing
            ? { duration: FLIP_DURATION, delay: index * FLIP_STAGGER, ease: 'easeInOut' }
            : { duration: 0 }
        }
      >
        {/* front */}
        <div
          className={`absolute inset-0 flex items-center justify-center rounded-xl border-2 font-display text-[clamp(1.4rem,7vw,2rem)] font-semibold text-plum [backface-visibility:hidden] ${
            filled ? 'border-rose/70 bg-white shadow-[0_4px_12px_-4px_rgba(233,78,135,0.35)]' : 'border-petal bg-white/60'
          }`}
        >
          {letter}
        </div>
        {/* back (revealed colour) */}
        <div
          className={`absolute inset-0 flex items-center justify-center rounded-xl border-2 font-display text-[clamp(1.4rem,7vw,2rem)] font-semibold [backface-visibility:hidden] [transform:rotateX(180deg)] shadow-[0_6px_14px_-6px_rgba(84,36,60,0.35)] ${
            state ? TILE_COLORS[state] : ''
          }`}
        >
          {letter}
        </div>
      </motion.div>
    </motion.div>
  )
}
