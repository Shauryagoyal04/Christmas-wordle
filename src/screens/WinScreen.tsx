import { Gift } from 'lucide-react'
import { config } from '../config'
import { Button } from '../components/Button'
import { Doll } from '../components/Doll'
import { GiftBox } from '../components/GiftBox'
import { Rise, Screen } from '../components/Screen'

export function WinScreen({ guesses, onNext }: { guesses: number; onNext: () => void }) {
  const t = config.win
  return (
    <Screen className="flex min-h-dvh items-center justify-center px-5 py-10">
      <div className="card w-full max-w-md rounded-[2rem] px-6 pt-8 pb-9 text-center">
        <Rise>
          <div className="flex items-end justify-center">
            <Doll mood="cheer" size={120} />
            <div className="-ml-4">
              <GiftBox size={130} state="shake" />
            </div>
          </div>
        </Rise>
        <Rise delay={0.1}>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,11vw,3.2rem)] leading-none font-bold">
            <span className="text-shimmer">{t.title}</span> <span aria-hidden>🎉</span>
          </h1>
        </Rise>
        <Rise delay={0.2}>
          <p className="mt-3 text-lg font-bold text-plum">{t.subtitle.replace('{n}', String(guesses))}</p>
          <p className="mt-1 font-hand text-2xl text-rose-deep">{t.note}</p>
        </Rise>
        <Rise delay={0.35} className="mt-7">
          <Button onClick={onNext} icon={<Gift size={22} />}>
            {t.cta}
          </Button>
        </Rise>
      </div>
    </Screen>
  )
}
