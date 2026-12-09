// Tiny synthesized sound effects (no audio files). Only ever played from a user tap.

let ctx: AudioContext | null = null
let muted = (() => {
  try {
    return localStorage.getItem('xmas-muted') === '1'
  } catch {
    return false
  }
})()

function audio() {
  if (muted) return null
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

function bell(freq: number, start: number, dur = 1.2, vol = 0.12) {
  const ac = audio()
  if (!ac) return
  const t = ac.currentTime + start
  // a bell = fundamental + a couple of inharmonic partials
  for (const [mult, gainMul] of [
    [1, 1],
    [2.76, 0.35],
    [5.4, 0.12],
  ] as const) {
    const osc = ac.createOscillator()
    const gain = ac.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq * mult
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(vol * gainMul, t + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur / mult ** 0.3)
    osc.connect(gain).connect(ac.destination)
    osc.start(t)
    osc.stop(t + dur)
  }
}

function blip(freq: number, vol = 0.05, dur = 0.08) {
  const ac = audio()
  if (!ac) return
  const t = ac.currentTime
  const osc = ac.createOscillator()
  const gain = ac.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(freq, t)
  osc.frequency.exponentialRampToValueAtTime(freq * 1.4, t + dur)
  gain.gain.setValueAtTime(vol, t)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  osc.connect(gain).connect(ac.destination)
  osc.start(t)
  osc.stop(t + dur)
}

export const sfx = {
  chime: () => {
    bell(1046.5, 0)
    bell(1318.5, 0.12)
    bell(1568, 0.24, 1.6)
  },
  key: () => blip(520 + Math.random() * 80, 0.035),
  error: () => {
    blip(220, 0.05, 0.12)
    blip(180, 0.05, 0.14)
  },
  success: () => [784, 988, 1175, 1568].forEach((f, i) => bell(f, i * 0.11, 1.4, 0.1)),
  unwrap: () => {
    blip(400, 0.06, 0.25)
    ;[1568, 1318.5, 1046.5, 1568, 2093].forEach((f, i) => bell(f, 0.1 + i * 0.07, 1.2, 0.08))
  },
  hop: () => blip(330, 0.05, 0.12),
  slap: () => {
    const ac = audio()
    if (!ac) return
    const t = ac.currentTime
    // sharp burst of noise = the smack
    const len = Math.floor(ac.sampleRate * 0.18)
    const buf = ac.createBuffer(1, len, ac.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3)
    const noise = ac.createBufferSource()
    noise.buffer = buf
    const band = ac.createBiquadFilter()
    band.type = 'bandpass'
    band.frequency.value = 1800
    band.Q.value = 0.7
    const g = ac.createGain()
    g.gain.setValueAtTime(0.9, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.18)
    noise.connect(band).connect(g).connect(ac.destination)
    noise.start(t)
    // low thump underneath
    const osc = ac.createOscillator()
    const og = ac.createGain()
    osc.frequency.setValueAtTime(160, t)
    osc.frequency.exponentialRampToValueAtTime(55, t + 0.15)
    og.gain.setValueAtTime(0.35, t)
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.18)
    osc.connect(og).connect(ac.destination)
    osc.start(t)
    osc.stop(t + 0.2)
  },
  isMuted: () => muted,
  setMuted: (m: boolean) => {
    muted = m
    try {
      localStorage.setItem('xmas-muted', m ? '1' : '0')
    } catch {
      /* storage unavailable */
    }
  },
}
