import { AnimatePresence, motion } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import { useCallback, useState } from 'react'
import { AvatarGallery } from './components/AvatarGallery'
import { Decorations } from './components/Decorations'
import { Screen } from './components/Screen'
import { sfx } from './lib/sound'
import { GiftScreen } from './screens/GiftScreen'
import { LandingScreen } from './screens/LandingScreen'
import { RoastScreen } from './screens/RoastScreen'
import { WinScreen } from './screens/WinScreen'
import { WordleScreen } from './screens/WordleScreen'

type Step = 'landing' | 'wordle' | 'win' | 'roast' | 'gift'

export default function App() {
  const [step, setStep] = useState<Step>('landing')
  const [guessCount, setGuessCount] = useState(0)
  const [round, setRound] = useState(0) // bumps on restart so every screen starts fresh
  const [muted, setMuted] = useState(sfx.isMuted())

  const go = (s: Step) => {
    setStep(s)
    window.scrollTo({ top: 0 })
  }

  const onWin = useCallback((n: number) => {
    setGuessCount(n)
    go('win')
  }, [])
  const onLose = useCallback(() => go('roast'), [])

  const restart = () => {
    setGuessCount(0)
    setRound((r) => r + 1)
    go('landing')
  }

  const toggleMute = () => {
    sfx.setMuted(!muted)
    setMuted(!muted)
  }

  if (import.meta.env.DEV && location.search.includes('avatars')) {
    return (
      <div className="backdrop min-h-dvh">
        <AvatarGallery />
      </div>
    )
  }

  return (
    <div className="backdrop relative min-h-dvh overflow-x-hidden">
      <Decorations />

      <motion.button
        type="button"
        onClick={toggleMute}
        whileTap={{ scale: 0.9 }}
        aria-label={muted ? 'Turn sounds on' : 'Turn sounds off'}
        className="fixed top-[max(12px,env(safe-area-inset-top))] right-3 z-30 flex size-10 items-center justify-center rounded-full bg-white/80 text-rose-deep shadow-md ring-1 ring-petal backdrop-blur"
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </motion.button>

      <AnimatePresence mode="wait">
        {step === 'landing' && (
          <LandingScreen
            key={`landing-${round}`}
            onStart={() => {
              sfx.chime()
              go('wordle')
            }}
          />
        )}
        {step === 'wordle' && (
          <Screen key={`wordle-${round}`}>
            <WordleScreen onWin={onWin} onLose={onLose} />
          </Screen>
        )}
        {step === 'win' && <WinScreen key="win" guesses={guessCount} onNext={() => go('gift')} />}
        {step === 'roast' && <RoastScreen key="roast" onNext={() => go('gift')} />}
        {step === 'gift' && <GiftScreen key={`gift-${round}`} onRestart={restart} />}
      </AnimatePresence>
    </div>
  )
}
