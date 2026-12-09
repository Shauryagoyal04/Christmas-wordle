import { Gift } from 'lucide-react'
import { COMPLIMENTS, config } from '../config'
import { Avatar } from '../components/Avatar'
import { Button } from '../components/Button'
import { GiftBox } from '../components/GiftBox'
import { Rise, Screen } from '../components/Screen'
import { SpeechBubble } from '../components/SpeechBubble'

export function WinScreen({ guesses, onNext }: { guesses: number; onNext: () => void }) {
  const t = config.win
  return (
    <Screen className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="card w-full max-w-md rounded-[2rem] px-5 pt-7 pb-9 text-center">
        <Rise>
          <div className="flex items-end justify-center">
            <div className="relative z-10 -mr-4">
              <Avatar who="sadu" mood={t.sadu} size={92} slapped={guesses > 4} />
            </div>
            <GiftBox size={120} state="shake" />
            <div className="relative z-10 -ml-4">
              <Avatar who="doll" mood={t.doll} size={92} />
            </div>
          </div>
        </Rise>
        <Rise delay={0.1}>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,11vw,3.2rem)] leading-none font-bold">
            <span className="text-shimmer">{t.title}</span> <span aria-hidden>🎉</span>
          </h1>
          <p className="mt-2 text-lg font-bold text-plum">{t.subtitle.replace('{n}', String(guesses))}</p>
        </Rise>
        <Rise delay={0.3} className="mt-4 flex justify-center">
          <SpeechBubble text={COMPLIMENTS[guesses]} tail="top-left" className="w-fit max-w-[290px]" />
        </Rise>
        <Rise delay={0.45} className="mt-7">
          <Button onClick={onNext} icon={<Gift size={22} />}>
            {t.cta}
          </Button>
        </Rise>
      </div>
    </Screen>
  )
}
