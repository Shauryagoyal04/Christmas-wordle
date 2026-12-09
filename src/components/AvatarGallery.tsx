import { Avatar, type Mood } from './Avatar'

const MOODS: Mood[] = [
  'happy', 'wave', 'think', 'wow', 'cheer', 'facepalm', 'laugh', 'wink',
  'smug', 'pout', 'shy', 'angry', 'furious', 'slap', 'hmph', 'scared', 'embarrassed',
]

/** Dev-only: open the site with ?avatars to see every expression side by side. */
export function AvatarGallery() {
  return (
    <div className="relative z-10 grid grid-cols-3 gap-2 p-3">
      {MOODS.map((m) => (
        <div key={m} className="flex flex-col items-center rounded-xl bg-white/70 p-1 text-xs font-bold">
          <div className="flex">
            <Avatar who="sadu" mood={m} size={56} bob={false} slapped={m === 'scared' || m === 'embarrassed'} />
            <Avatar who="doll" mood={m} size={56} bob={false} flush={m === 'angry' ? 0.5 : m === 'furious' || m === 'slap' ? 1 : 0} />
          </div>
          {m}
        </div>
      ))}
    </div>
  )
}
