import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Gift, Hand, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { config } from '../config'
import { Button } from '../components/Button'
import { Avatar } from '../components/Avatar'
import { SpeechBubble } from '../components/SpeechBubble'
import { GiftBox } from '../components/GiftBox'
import { Rise } from '../components/Screen'
import { celebrate } from '../lib/confetti'
import { sfx } from '../lib/sound'
import { loadYouTube, type YTPlayer } from '../lib/youtube'

type Phase = 'waiting' | 'opening' | 'revealed'

/**
 * Gift anticipation + Rickroll reveal live in one component so the YouTube
 * player can be created ahead of time (hidden) and started directly inside
 * the "Unwrap" tap — the most reliable way to get sound on mobile browsers.
 */
export function GiftScreen({ onRestart }: { onRestart: () => void }) {
  const a = config.anticipation
  const r = config.reveal

  const [phase, setPhase] = useState<Phase>('waiting')
  const [playing, setPlaying] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [failed, setFailed] = useState(false)
  // True only once the gift content has finished fading out, so the video
  // appears directly in its final spot instead of below the outgoing content.
  const [revealed, setRevealed] = useState(false)

  const hostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YTPlayer | null>(null)
  const readyRef = useRef(false)
  const wantPlayRef = useRef(false)

  // Prepare the player while she's looking at the wrapped gift.
  useEffect(() => {
    let cancelled = false
    loadYouTube()
      .then((YT) => {
        if (cancelled || !hostRef.current) return
        const target = document.createElement('div')
        hostRef.current.appendChild(target)
        playerRef.current = new YT.Player(target, {
          videoId: config.rickrollVideoId,
          width: '100%',
          height: '100%',
          playerVars: { playsinline: 1, rel: 0, modestbranding: 1, controls: 1, origin: window.location.origin },
          events: {
            onReady: (e) => {
              readyRef.current = true
              if (wantPlayRef.current) startPlayback(e.target)
            },
            onStateChange: (e) => {
              if (e.data === 1) {
                setPlaying(true)
                setShowHint(false)
              }
            },
            onError: () => setFailed(true),
          },
        })
      })
      .catch(() => !cancelled && setFailed(true))

    return () => {
      cancelled = true
      try {
        playerRef.current?.destroy()
      } catch {
        /* already gone */
      }
      playerRef.current = null
    }
  }, [])

  function startPlayback(p: YTPlayer) {
    try {
      p.unMute()
      p.setVolume(100)
      p.playVideo()
    } catch {
      /* player not ready */
    }
  }

  const unwrap = () => {
    if (phase !== 'waiting') return
    sfx.unwrap()
    wantPlayRef.current = true
    // Start the video inside the tap itself so the browser treats it as user-initiated.
    if (readyRef.current && playerRef.current) startPlayback(playerRef.current)
    setPhase('opening')
    setTimeout(celebrate, 450)
    setTimeout(() => setPhase('revealed'), 1500)
  }

  // If the browser blocked autoplay, nudge her to tap play.
  useEffect(() => {
    if (!revealed || playing) return
    const id = setTimeout(() => setShowHint(true), 2500)
    return () => clearTimeout(id)
  }, [revealed, playing])

  const beat = phase === 'waiting' ? a.beat : a.opening

  const restart = () => {
    try {
      playerRef.current?.stopVideo()
    } catch {
      /* ignore */
    }
    onRestart()
  }


  return (
    <motion.main
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-4 py-8 text-center"
    >
      <AnimatePresence mode="wait" onExitComplete={() => setRevealed(true)}>
        {phase !== 'revealed' ? (
          <motion.section
            key="anticipation"
            className="flex flex-col items-center"
            exit={{ opacity: 0, scale: 1.08, filter: 'blur(6px)' }}
            transition={{ duration: 0.35 }}
          >
            <Rise>
              <h1 className="font-display text-[clamp(2.4rem,11vw,3.6rem)] leading-none font-bold">
                <span className="text-shimmer">{a.title}</span> <span aria-hidden>❤️</span>
              </h1>
            </Rise>
            <Rise delay={0.1}>
              <p className="mt-3 text-lg font-bold text-plum">{a.subtitle}</p>
            </Rise>

            <Rise delay={0.2} className="relative mt-5 mb-4 w-full max-w-[380px]">
              <SpeechBubble text={beat.say} tail="bottom-left" className="ml-6 w-fit" />
              <div className="mt-1 flex items-end justify-center">
                <div className="relative z-10 -mr-6 mb-2">
                  <Avatar who="sadu" mood={beat.sadu} size={96} />
                </div>
                <GiftBox size={190} state={phase === 'opening' ? 'open' : 'shake'} />
                <div className="relative z-10 -ml-6 mb-2">
                  <Avatar who="doll" mood={beat.doll} size={96} />
                </div>
              </div>
            </Rise>

            <Rise delay={0.4} className="mt-4">
              <Button onClick={unwrap} disabled={phase !== 'waiting'} icon={<Gift size={22} />} className="px-10 uppercase">
                {phase === 'opening' ? a.openingLabel : a.cta}
              </Button>
            </Rise>
          </motion.section>
        ) : (
          <motion.section
            key="reveal-top"
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-display text-[clamp(2rem,9vw,3rem)] leading-none font-bold">
              <span className="text-shimmer">{r.title}</span> <span aria-hidden>🎁</span>
            </h1>
          </motion.section>
        )}
      </AnimatePresence>

      {/* The player stays mounted the whole time; it's just invisible until the reveal. */}
      <div
        className={
          revealed
            ? 'reveal-in relative mt-5 w-full max-w-[620px] overflow-hidden rounded-3xl bg-plum shadow-[0_30px_70px_-25px_rgba(233,78,135,0.7)] ring-4 ring-white'
            : 'pointer-events-none fixed bottom-0 left-0 -z-10 h-[180px] w-[320px] opacity-0'
        }
        aria-hidden={!revealed}
      >
        <div className="relative aspect-video w-full">
          {revealed && !playing && (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-rose to-rose-deep">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}>
                <Gift className="text-white/90" size={36} />
              </motion.div>
            </div>
          )}
          <div ref={hostRef} className="absolute inset-0 [&>iframe]:h-full [&>iframe]:w-full" />
        </div>
      </div>

      {revealed && (
        <section className="mt-5 flex max-w-md flex-col items-center">
          <AnimatePresence>
            {(showHint || failed) && !playing && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 flex flex-col items-center gap-2"
              >
                {!failed && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-rose-deep shadow">
                    <Hand size={16} /> {r.tapToPlay}
                  </span>
                )}
                <a
                  href={`https://www.youtube.com/watch?v=${config.rickrollVideoId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-plum-soft underline decoration-rose/50 underline-offset-4"
                >
                  {r.openOnYouTube} <ExternalLink size={14} />
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          <Rise delay={0.3}>
            <p className="font-display text-[clamp(1.6rem,7.5vw,2.1rem)] leading-tight font-bold text-rose-deep">
              {r.gotcha} <span aria-hidden>😭</span>
            </p>
          </Rise>
          <Rise delay={0.5} className="mt-2 flex items-end justify-center gap-1">
            <Avatar who="sadu" mood={r.beat.sadu} size={76} />
            <SpeechBubble text={r.beat.say} tail="left" className="mb-8 w-fit" />
            <Avatar who="doll" mood={r.beat.doll} size={76} />
          </Rise>
          <Rise delay={0.6}>
            <p className="mt-1 font-semibold text-plum">{r.line1}</p>
            <p className="mt-2 font-hand text-3xl text-rose-deep">{r.line2}</p>
          </Rise>
          <Rise delay={0.9} className="mt-6">
            <Button variant="soft" onClick={restart} icon={<RotateCcw size={20} />}>
              {r.cta}
            </Button>
          </Rise>
        </section>
      )}
    </motion.main>
  )
}
