import confetti from 'canvas-confetti'

const COLORS = ['#FF78A8', '#E94E87', '#FFE0EB', '#F3C969', '#FFFFFF']

export function celebrate() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const heart = confetti.shapeFromPath({
    path: 'M12 21s-8-5.2-8-11.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8C20 15.8 12 21 12 21z',
  })
  const base = { colors: COLORS, ticks: 260, gravity: 0.9, scalar: 1.1, disableForReducedMotion: true }
  confetti({ ...base, particleCount: 70, spread: 75, origin: { y: 0.65 } })
  confetti({ ...base, particleCount: 30, spread: 100, origin: { y: 0.6 }, shapes: [heart], scalar: 1.6 })
  setTimeout(() => {
    confetti({ ...base, particleCount: 40, angle: 60, spread: 60, origin: { x: 0, y: 0.75 } })
    confetti({ ...base, particleCount: 40, angle: 120, spread: 60, origin: { x: 1, y: 0.75 } })
  }, 250)
}
