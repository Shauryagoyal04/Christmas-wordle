import { Gift, Heart } from 'lucide-react'
import { config } from '../config'
import { Button } from '../components/Button'
import { Avatar } from '../components/Avatar'
import { GiftBox } from '../components/GiftBox'
import { Rise, Screen } from '../components/Screen'
import { SpeechBubble } from '../components/SpeechBubble'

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

      <Rise delay={0.3} className="relative mt-4 mb-5 w-full max-w-[380px]">
        <SpeechBubble text={t.beat.say} tail="bottom-left" className="ml-6 w-fit" />
        <div className="mt-1 flex items-end justify-center">
          <div className="relative z-10 -mr-5 mb-1">
            <Avatar who="sadu" mood={t.beat.sadu} size={100} />
          </div>
          <GiftBox size={160} />
          <div className="relative z-10 -ml-5 mb-1">
            <Avatar who="doll" mood={t.beat.doll} size={100} />
          </div>
        </div>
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
        <p className="mt-9 font-hand text-2xl text-plum-soft">
          {t.footer} <Heart size={16} className="inline fill-rose text-rose align-[-1px]" />
        </p>
      </Rise>
    </Screen>
  )
}
