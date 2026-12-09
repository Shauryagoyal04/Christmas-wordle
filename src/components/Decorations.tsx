import { useMemo } from 'react'

/** Lightweight CSS-only background: slow snow, floating hearts/stars/gifts, twinkles. */
export function Decorations() {
  const snow = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: Math.random() * 100,
        size: 8 + Math.random() * 10,
        duration: 14 + Math.random() * 14,
        delay: -Math.random() * 28,
        drift: (Math.random() - 0.5) * 80,
        opacity: 0.35 + Math.random() * 0.45,
        key: i,
      })),
    [],
  )

  const floaters = useMemo(
    () => [
      { kind: 'heart', left: '6%', top: '14%', size: 22, rot: -12, dur: 6 },
      { kind: 'star', left: '88%', top: '9%', size: 20, rot: 10, dur: 7 },
      { kind: 'gift', left: '91%', top: '44%', size: 26, rot: 8, dur: 8 },
      { kind: 'heart', left: '84%', top: '78%', size: 18, rot: 14, dur: 6.5 },
      { kind: 'star', left: '4%', top: '58%', size: 16, rot: -8, dur: 7.5 },
      { kind: 'gift', left: '8%', top: '86%', size: 22, rot: -10, dur: 9 },
      { kind: 'ornament', left: '20%', top: '4%', size: 20, rot: 0, dur: 5.5 },
    ],
    [],
  )

  const twinkles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 3,
        dur: 2 + Math.random() * 3,
        delay: Math.random() * 4,
        key: i,
      })),
    [],
  )

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      {twinkles.map((t) => (
        <span
          key={t.key}
          className="twinkle absolute rounded-full bg-gold"
          style={{
            left: `${t.left}%`,
            top: `${t.top}%`,
            width: t.size,
            height: t.size,
            animationDuration: `${t.dur}s`,
            animationDelay: `${t.delay}s`,
            boxShadow: '0 0 8px 2px rgba(243,201,105,0.6)',
          }}
        />
      ))}

      {floaters.map((f, i) => (
        <div
          key={i}
          className="floaty absolute opacity-70"
          style={{
            left: f.left,
            top: f.top,
            animationDuration: `${f.dur}s`,
            animationDelay: `${-i * 0.9}s`,
            ['--rot' as string]: `${f.rot}deg`,
          }}
        >
          <Floater kind={f.kind} size={f.size} />
        </div>
      ))}

      {snow.map((s) => (
        <div
          key={s.key}
          className="fall absolute -top-8"
          style={{
            left: `${s.left}%`,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
            opacity: s.opacity,
            ['--drift' as string]: `${s.drift}px`,
          }}
        >
          <Snowflake size={s.size} />
        </div>
      ))}
    </div>
  )
}

function Snowflake({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size}>
      <g stroke="#fff" strokeWidth="2.2" strokeLinecap="round" fill="none" style={{ filter: 'drop-shadow(0 0 2px rgba(233,78,135,0.35))' }}>
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10" />
        <path d="M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5" />
      </g>
    </svg>
  )
}

function Floater({ kind, size }: { kind: string; size: number }) {
  if (kind === 'heart')
    return (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M12 21s-8-5.2-8-11.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8C20 15.8 12 21 12 21z" fill="#FF78A8" />
        <path d="M7 9.5a2.4 2.4 0 0 1 2-2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" fill="none" />
      </svg>
    )
  if (kind === 'star')
    return (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path d="M12 2.5l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8 6.2 20l1.4-6.4L2.7 9.2l6.5-.7z" fill="#F3C969" stroke="#E9B84A" strokeWidth="1" strokeLinejoin="round" />
      </svg>
    )
  if (kind === 'ornament')
    return (
      <svg viewBox="0 0 24 30" width={size} height={size * 1.25}>
        <path d="M12 0v6" stroke="#D9A93C" strokeWidth="1.4" />
        <rect x="9" y="5" width="6" height="4" rx="1" fill="#F3C969" />
        <circle cx="12" cy="18" r="10" fill="#FF78A8" />
        <path d="M3 17c4 3 14 3 18 0" stroke="#fff" strokeWidth="1.6" fill="none" opacity="0.7" />
        <circle cx="8" cy="14" r="2" fill="#fff" opacity="0.6" />
      </svg>
    )
  return (
    <svg viewBox="0 0 24 24" width={size} height={size}>
      <rect x="3" y="10" width="18" height="12" rx="2.5" fill="#FF9CC0" />
      <rect x="2" y="7" width="20" height="5" rx="2" fill="#E94E87" />
      <rect x="10.5" y="7" width="3" height="15" fill="#F3C969" />
      <path d="M12 7c-2-4-6-3-5-1s5 1 5 1zm0 0c2-4 6-3 5-1s-5 1-5 1z" fill="#F3C969" />
    </svg>
  )
}
