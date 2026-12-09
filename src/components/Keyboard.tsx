import { Delete } from 'lucide-react'
import type { LetterState } from '../lib/wordle'

const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ENTER ZXCVBNM BACK']

const KEY_COLORS: Record<LetterState, string> = {
  correct: 'bg-rose-deep text-white shadow-[0_3px_0_#B9346A]',
  present: 'bg-gold text-plum shadow-[0_3px_0_#C99A33]',
  absent: 'bg-mauve/80 text-white/90 shadow-[0_3px_0_#A08893]',
}

type Props = {
  states: Record<string, LetterState>
  onKey: (key: string) => void
  disabled?: boolean
}

export function Keyboard({ states, onKey, disabled }: Props) {
  return (
    <div className="flex w-full max-w-[500px] flex-col gap-2 px-1.5" role="group" aria-label="Keyboard">
      {ROWS.map((row, r) => {
        const keys = r === 2 ? row.split(' ').flatMap((k) => (k.length > 1 && k !== 'ENTER' && k !== 'BACK' ? k.split('') : [k])) : row.split('')
        return (
          <div key={r} className="flex justify-center gap-[5px]">
            {r === 1 && <div className="flex-[0.5]" />}
            {keys.map((k) => {
              const wide = k === 'ENTER' || k === 'BACK'
              const state = states[k]
              return (
                <button
                  key={k}
                  type="button"
                  disabled={disabled}
                  onClick={() => onKey(k)}
                  aria-label={k === 'BACK' ? 'Delete' : k === 'ENTER' ? 'Enter' : k}
                  className={`flex h-[clamp(46px,7dvh,58px)] items-center justify-center rounded-lg font-display font-semibold transition-[transform,background-color,color] duration-150 active:translate-y-[2px] active:shadow-none ${
                    wide ? 'flex-[1.5] text-[0.72rem] tracking-wider' : 'flex-1 text-[1.05rem]'
                  } ${state ? KEY_COLORS[state] : 'bg-white text-plum shadow-[0_3px_0_#F5C6D8]'}`}
                >
                  {k === 'BACK' ? <Delete size={20} strokeWidth={2.2} /> : k}
                </button>
              )
            })}
            {r === 1 && <div className="flex-[0.5]" />}
          </div>
        )
      })}
    </div>
  )
}
