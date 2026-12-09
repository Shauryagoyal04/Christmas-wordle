import { motion } from 'framer-motion'
import { useId } from 'react'

type Props = {
  size?: number
  /** idle: gentle bounce · shake: excited wiggle · open: lid pops off */
  state?: 'idle' | 'shake' | 'open'
  sparkles?: boolean
  className?: string
}

export function GiftBox({ size = 200, state = 'idle', sparkles = true, className }: Props) {
  const id = useId().replace(/:/g, '')
  const isOpen = state === 'open'

  const bodyAnim =
    state === 'shake'
      ? { rotate: [0, -4, 4, -3, 3, 0, 0], y: [0, -2, 0, -2, 0, 0, 0] }
      : state === 'idle'
        ? { y: [0, -10, 0], rotate: 0 }
        : { y: 0, rotate: 0, scale: [1, 1.06, 1] }

  const bodyTransition =
    state === 'shake'
      ? { duration: 1.4, repeat: Infinity, repeatDelay: 0.6, ease: 'easeInOut' as const }
      : state === 'idle'
        ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' as const }
        : { duration: 0.5 }

  return (
    <div className={`relative ${className ?? ''}`} style={{ width: size, height: size }}>
      {/* soft glow */}
      <motion.div
        className="absolute inset-[12%] rounded-full blur-2xl"
        style={{ background: 'radial-gradient(circle, rgba(255,120,168,0.45), rgba(243,201,105,0.15) 60%, transparent 70%)' }}
        animate={{ opacity: isOpen ? [0.6, 1, 0.9] : [0.5, 0.8, 0.5], scale: isOpen ? 1.5 : [1, 1.08, 1] }}
        transition={{ duration: isOpen ? 0.8 : 3, repeat: isOpen ? 0 : Infinity }}
      />

      {sparkles && <Sparkles burst={isOpen} />}

      <motion.svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        className="relative drop-shadow-[0_18px_24px_rgba(233,78,135,0.3)]"
        animate={bodyAnim}
        transition={bodyTransition}
        aria-hidden
      >
        <defs>
          <linearGradient id={`box-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FF9CC0" />
            <stop offset="1" stopColor="#FF6A9F" />
          </linearGradient>
          <linearGradient id={`lid-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FF7FAE" />
            <stop offset="1" stopColor="#E94E87" />
          </linearGradient>
          <linearGradient id={`gold-${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#F7D98A" />
            <stop offset="0.5" stopColor="#F3C969" />
            <stop offset="1" stopColor="#D9A93C" />
          </linearGradient>
        </defs>

        {/* light rays when opened */}
        {isOpen && (
          <motion.g
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{ originX: '100px', originY: '96px' }}
          >
            {[-50, -25, 0, 25, 50].map((a) => (
              <path
                key={a}
                d="M100 96 L92 10 L108 10 Z"
                fill="#F3C969"
                opacity="0.45"
                transform={`rotate(${a} 100 96)`}
              />
            ))}
          </motion.g>
        )}

        {/* box body */}
        <rect x="32" y="94" width="136" height="94" rx="12" fill={`url(#box-${id})`} />
        <rect x="32" y="94" width="136" height="12" fill="#E94E87" opacity="0.25" />
        {/* polka dots */}
        {[
          [50, 124],
          [66, 160],
          [140, 120],
          [150, 166],
          [120, 176],
          [54, 178],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="#fff" opacity="0.55" />
        ))}
        <rect x="90" y="94" width="20" height="94" fill={`url(#gold-${id})`} />

        {/* gift tag with a heart */}
        <g transform="rotate(-12 150 140)">
          <path d="M112 108 Q128 120 140 132" stroke="#D9A93C" strokeWidth="1.5" fill="none" />
          <rect x="136" y="128" width="26" height="20" rx="4" fill="#fff" />
          <circle cx="140" cy="132" r="1.6" fill="#D9A93C" />
          <path d="M149 143 c-5 -3 -6 -7 -3 -8 c1.5 -0.5 2.6 0.3 3 1.3 c0.4 -1 1.5 -1.8 3 -1.3 c3 1 2 5 -3 8 Z" fill="#E94E87" />
        </g>

        {/* lid + bow */}
        <motion.g
          animate={
            isOpen ? { y: -90, x: 30, rotate: 28, opacity: 0 } : { y: 0, x: 0, rotate: 0, opacity: 1 }
          }
          transition={isOpen ? { duration: 0.9, ease: [0.2, 0.8, 0.3, 1] } : { duration: 0 }}
          style={{ originX: '100px', originY: '80px' }}
        >
          <rect x="24" y="70" width="152" height="30" rx="10" fill={`url(#lid-${id})`} />
          <rect x="30" y="72" width="140" height="6" rx="3" fill="#fff" opacity="0.25" />
          <rect x="90" y="70" width="20" height="30" fill={`url(#gold-${id})`} />
          {/* bow loops */}
          <path d="M100 68 C80 36 46 40 56 62 C62 74 86 72 100 68 Z" fill={`url(#gold-${id})`} />
          <path d="M100 68 C120 36 154 40 144 62 C138 74 114 72 100 68 Z" fill={`url(#gold-${id})`} />
          <path d="M70 56 C76 52 86 56 92 62" stroke="#fff" strokeWidth="2.5" fill="none" opacity="0.6" strokeLinecap="round" />
          <path d="M96 70 L84 92 L92 90 L96 98 Z" fill="#D9A93C" />
          <path d="M104 70 L116 92 L108 90 L104 98 Z" fill="#D9A93C" />
          <ellipse cx="100" cy="68" rx="10" ry="8" fill="#E9B84A" />
        </motion.g>
      </motion.svg>
    </div>
  )
}

const SPARKLE_SPOTS = [
  { x: '4%', y: '18%', s: 16, d: 0 },
  { x: '86%', y: '10%', s: 20, d: 0.6 },
  { x: '92%', y: '58%', s: 13, d: 1.2 },
  { x: '0%', y: '64%', s: 12, d: 1.8 },
  { x: '48%', y: '-4%', s: 14, d: 0.9 },
  { x: '70%', y: '86%', s: 10, d: 1.5 },
]

function Sparkles({ burst }: { burst: boolean }) {
  return (
    <>
      {SPARKLE_SPOTS.map((p, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          width={p.s}
          height={p.s}
          className="absolute"
          style={{ left: p.x, top: p.y }}
          animate={
            burst
              ? { scale: [1, 2, 0], opacity: [1, 1, 0], rotate: 90 }
              : { scale: [0.4, 1, 0.4], opacity: [0.2, 1, 0.2], rotate: [0, 45, 0] }
          }
          transition={
            burst ? { duration: 0.8 } : { duration: 2.2, repeat: Infinity, delay: p.d, ease: 'easeInOut' }
          }
        >
          <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill={i % 2 ? '#F3C969' : '#FF78A8'} />
        </motion.svg>
      ))}
    </>
  )
}
