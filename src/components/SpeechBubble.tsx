import { AnimatePresence, motion } from 'framer-motion'

type Props = {
  text: string | null
  /** which side the tail points to (towards the speaker) */
  tail?: 'left' | 'right' | 'bottom-left' | 'bottom-right' | 'top-left'
  className?: string
  size?: 'sm' | 'md'
}

/** Sadu's speech bubble. Pops in fresh every time the text changes. */
export function SpeechBubble({ text, tail = 'left', className = '', size = 'md' }: Props) {
  const tailClass = {
    left: '-left-1.5 top-1/2 -translate-y-1/2 rotate-45',
    right: '-right-1.5 top-1/2 -translate-y-1/2 rotate-45',
    'bottom-left': 'left-6 -bottom-1.5 rotate-45',
    'bottom-right': 'right-6 -bottom-1.5 rotate-45',
    'top-left': 'left-8 -top-1.5 rotate-45',
  }[tail]

  return (
    <div className={`relative ${className}`} aria-live="polite">
      <AnimatePresence mode="wait">
        {text && (
          <motion.div
            key={text}
            initial={{ opacity: 0, scale: 0.85, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.1 } }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            style={{ originX: tail.includes('left') ? 0 : 1 }}
            className={`relative rounded-2xl bg-white text-left leading-snug ${size === 'sm' ? 'px-3 py-1.5 text-[0.78rem]' : 'px-3.5 py-2 text-[0.9rem]'} font-bold text-plum shadow-[0_8px_22px_-10px_rgba(84,36,60,0.35)] ring-1 ring-petal`}
          >
            <span className={`absolute size-3 bg-white ${tailClass}`} />
            <span className="relative">{text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
