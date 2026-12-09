import { Gift, Heart } from 'lucide-react'
import { config } from '../config'
import { Button } from '../components/Button'
import { Doll } from '../components/Doll'
import { GiftBox } from '../components/GiftBox'
import { Rise, Screen } from '../components/Screen'

export function LandingScreen({ onStart }: { onStart: () => void }) {
  const t = config.landing
  return (
    <Screen className="flex min-h-dvh flex-col items-center justify-center px-5 py-10 text-center">
      <Rise>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-4 py-1.5 font-hand text-lg font-bold text-rose-deep shadow-sm ring-1 ring-petal">
          <Heart size={14} className="fill-rose text-rose" />
          {t.eyebrow}
        </span>
      </Rise>

      <Rise delay={0.1}>
        <h1 className="mt-5 font-display text-[clamp(2.4rem,11vw,4rem)] leading-[1.02] font-bold tracking-tight">
          <span className="text-shimmer">{t.title}</span>
          <span className="ml-2 inline-block align-middle text-[0.8em]">🎄</span>
        </h1>
      </Rise>

      <Rise delay={0.2}>
        <p className="mx-auto mt-3 max-w-xs text-lg font-semibold text-plum-soft">{t.subtitle}</p>
      </Rise>

      <Rise delay={0.3} className="relative my-6 flex items-end justify-center">
        <div className="relative z-10 -mr-6 mb-1">
          <Doll mood="wave" size={118} />
        </div>
        <GiftBox size={190} />
      </Rise>

      <Rise delay={0.4}>
        <p className="mx-auto max-w-xs font-display text-xl font-medium text-plum">{t.prompt}</p>
      </Rise>

      <Rise delay={0.5} className="mt-6">
        <Button onClick={onStart} icon={<Gift size={22} />} className="px-10">
          {t.cta}
        </Button>
      </Rise>

      <Rise delay={0.7}>
        <p className="mt-10 font-hand text-xl text-plum-soft/80">{t.footer} ♡</p>
      </Rise>
    </Screen>
  )
}
