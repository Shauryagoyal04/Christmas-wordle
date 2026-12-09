import { motion } from 'framer-motion'
import { Gift } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ANSWER, config } from '../config'
import { Avatar } from '../components/Avatar'
import { Button } from '../components/Button'
import { SpeechBubble } from '../components/SpeechBubble'
import { TILE_COLORS } from '../components/Tile'
import { Rise, Screen } from '../components/Screen'

export function RoastScreen({ onNext }: { onNext: () => void }) {
  const t = config.roast
  // Starts disappointed, softens once the "forgiveness" line shows up.
  const [beat, setBeat] = useState(t.beat)
  useEffect(() => {
    const id = setTimeout(() => setBeat(t.forgiven), 4500)
    return () => clearTimeout(id)
  }, [t.forgiven])

  return (
    <Screen className="flex min-h-dvh items-center justify-center px-5 py-10">
      <div className="card w-full max-w-md rounded-[2rem] px-5 pt-6 pb-8 text-center">
        <Rise>
          <div className="flex items-end justify-center gap-1">
            <Avatar who="sadu" mood={beat.sadu} size={92} slapped />
            <Avatar who="doll" mood={beat.doll} size={92} />
          </div>
          <SpeechBubble text={beat.say} tail="top-left" className="mx-auto -mt-1 mb-1 w-fit max-w-[280px]" />
        </Rise>

        <Rise delay={0.1}>
          <motion.h1
            className="mt-2 font-display text-[clamp(3rem,15vw,4rem)] leading-none font-bold text-plum"
            initial={{ rotate: -6, scale: 0.6 }}
            animate={{ rotate: [-6, 3, -2, 0], scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {t.title} <span aria-hidden>💀</span>
          </motion.h1>
          <p className="mt-2 font-display text-xl font-semibold text-rose-deep">{t.subtitle}</p>
        </Rise>

        <Rise delay={0.3}>
          <p className="mt-5 text-sm font-bold tracking-widest text-plum-soft uppercase">{t.reveal}</p>
          <div className="mt-2 flex justify-center gap-1.5">
            {ANSWER.split('').map((ch, i) => (
              <motion.span
                key={i}
                initial={{ rotateX: 90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.4 }}
                className={`flex size-11 items-center justify-center rounded-lg font-display text-2xl font-semibold ${TILE_COLORS.correct}`}
              >
                {ch}
              </motion.span>
            ))}
          </div>
          <p className="mx-auto mt-4 max-w-xs font-semibold text-plum">{t.line}</p>
        </Rise>

        <Rise delay={0.9}>
          <div className="mx-auto my-6 h-px w-24 bg-gradient-to-r from-transparent via-rose/50 to-transparent" />
          <p className="font-hand text-[1.6rem] leading-tight text-plum-soft">{t.forgiveness}</p>
          <p className="mt-1 font-display text-xl font-semibold text-rose-deep">{t.stillGetGift} 🎁</p>
        </Rise>

        <Rise delay={1.1} className="mt-7">
          <Button onClick={onNext} icon={<Gift size={22} />} className="px-7">
            {t.cta}
          </Button>
        </Rise>
      </div>
    </Screen>
  )
}
