import { motion } from 'framer-motion'

export type DollMood = 'happy' | 'wave' | 'think' | 'wow' | 'cheer' | 'facepalm' | 'laugh' | 'wink'

const PLUM = '#54243C'
const HAIR = '#6B2F4D'
const HAIR_SHINE = '#8A4467'
const SKIN = '#FFE5D6'
const SKIN_SHADE = '#F7CDBB'
const PINK = '#FF78A8'
const PINK_DEEP = '#E94E87'
const MOUTH = '#C2416F'
const GOLD = '#F3C969'

type Props = {
  mood?: DollMood
  size?: number
  className?: string
}

/** The little doll who follows her through the whole experience. */
export function Doll({ mood = 'happy', size = 160, className }: Props) {
  return (
    <motion.svg
      viewBox="0 0 200 240"
      width={size}
      height={size * 1.2}
      className={className}
      aria-hidden
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id="dress" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF8DB6" />
          <stop offset="1" stopColor={PINK_DEEP} />
        </linearGradient>
        <radialGradient id="face" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#FFF0E6" />
          <stop offset="1" stopColor={SKIN} />
        </radialGradient>
      </defs>

      {/* Hair back + pigtail buns */}
      <circle cx="100" cy="98" r="58" fill={HAIR} />
      <circle cx="42" cy="122" r="20" fill={HAIR} />
      <circle cx="158" cy="122" r="20" fill={HAIR} />
      <path d="M36 112 q6 -8 14 -6" stroke={HAIR_SHINE} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M152 106 q8 -2 13 6" stroke={HAIR_SHINE} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Bow x={42} y={102} scale={0.55} />
      <Bow x={158} y={102} scale={0.55} />

      {/* Arms that sit behind the body */}
      {mood === 'cheer' && (
        <g>
          <Arm from={[72, 176]} to={[26, 108]} />
          <Arm from={[128, 176]} to={[174, 108]} />
        </g>
      )}
      {mood === 'wave' && (
        <motion.g
          style={{ originX: '128px', originY: '176px' }}
          animate={{ rotate: [0, -14, 0, -14, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.2 }}
        >
          <Arm from={[128, 176]} to={[178, 112]} />
        </motion.g>
      )}

      {/* Body / dress */}
      <path d="M58 236 C58 186 74 158 100 158 C126 158 142 186 142 236 Z" fill="url(#dress)" />
      <path
        d="M80 162 q10 10 20 0 q10 10 20 0 l-2 -6 q-18 -6 -36 0 Z"
        fill="#fff"
        opacity="0.95"
      />
      <circle cx="100" cy="186" r="3.4" fill={GOLD} />
      <circle cx="100" cy="202" r="3.4" fill={GOLD} />
      <circle cx="100" cy="218" r="3.4" fill={GOLD} />
      {/* little snowflake on the dress */}
      <g stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.8">
        <path d="M76 206 l0 14 M69 213 l14 0 M71 208 l10 10 M81 208 l-10 10" />
      </g>

      {/* Head */}
      <ellipse cx="100" cy="150" rx="14" ry="6" fill={SKIN_SHADE} />
      <circle cx="100" cy="104" r="50" fill="url(#face)" />

      {/* Bangs */}
      <path
        d="M50 104 C46 60 154 60 150 104 C144 86 130 76 114 84 C108 74 88 72 80 86 C66 80 54 90 50 104 Z"
        fill={HAIR}
      />
      <path d="M70 76 q10 -8 22 -8" stroke={HAIR_SHINE} strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Santa hat, tilted */}
      <g transform="rotate(-8 100 60)">
        <path d="M58 62 C60 22 116 0 158 28 C148 30 142 42 144 62 Z" fill={PINK} />
        <path d="M64 54 C74 30 104 18 128 20" stroke="#FF9CC0" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="50" y="52" width="102" height="18" rx="9" fill="#fff" />
        <circle cx="160" cy="32" r="11" fill="#fff" />
      </g>

      {/* Cheeks */}
      <ellipse cx="70" cy="122" rx="10" ry="6" fill="#FF8FB5" opacity="0.5" />
      <ellipse cx="130" cy="122" rx="10" ry="6" fill="#FF8FB5" opacity="0.5" />

      <Face mood={mood} />

      {/* Hands that sit in front of the face */}
      {mood === 'facepalm' && (
        <g>
          <Arm from={[76, 196]} to={[80, 106]} handR={15} />
          <path d="M150 74 q6 10 0 14 q-6 -4 0 -14 Z" fill="#9ED8F5" />
        </g>
      )}
      {mood === 'think' && <Arm from={[124, 196]} to={[114, 140]} handR={10} />}
      {mood === 'laugh' && (
        <g>
          <Arm from={[74, 196]} to={[74, 150]} handR={10} />
          <Arm from={[126, 196]} to={[126, 150]} handR={10} />
        </g>
      )}
    </motion.svg>
  )
}

function Face({ mood }: { mood: DollMood }) {
  const stroke = { stroke: PLUM, strokeWidth: 4, strokeLinecap: 'round' as const, fill: 'none' }

  const openEye = (cx: number, lookUp = false) => (
    <g>
      <ellipse cx={cx} cy={108} rx="6.5" ry="8.5" fill={PLUM} />
      <circle cx={cx + 2} cy={lookUp ? 102 : 104.5} r="2.6" fill="#fff" />
      <circle cx={cx - 2} cy={111} r="1.2" fill="#fff" opacity="0.8" />
    </g>
  )
  const happyEye = (cx: number) => <path d={`M${cx - 8} 110 Q${cx} 100 ${cx + 8} 110`} {...stroke} />
  const lashes = (cx: number, dir: 1 | -1) => (
    <path d={`M${cx + dir * 7} 101 l${dir * 4} -3`} {...stroke} strokeWidth={2.5} />
  )

  switch (mood) {
    case 'happy':
    case 'wave':
      return (
        <g>
          {happyEye(82)}
          {happyEye(118)}
          <path d="M92 126 Q100 134 108 126" {...stroke} />
        </g>
      )
    case 'wink':
      return (
        <g>
          {openEye(82)}
          {lashes(82, -1)}
          {happyEye(118)}
          <path d="M91 125 Q100 136 109 125 Z" fill={MOUTH} />
        </g>
      )
    case 'wow':
      return (
        <g>
          {openEye(82)}
          {openEye(118)}
          {lashes(82, -1)}
          {lashes(118, 1)}
          <ellipse cx="100" cy="129" rx="5.5" ry="6.5" fill={MOUTH} />
        </g>
      )
    case 'think':
      return (
        <g>
          {openEye(82, true)}
          {openEye(118, true)}
          <path d="M94 129 Q101 125 108 127" {...stroke} strokeWidth={3.5} />
        </g>
      )
    case 'cheer':
      return (
        <g>
          {happyEye(82)}
          {happyEye(118)}
          <path d="M88 122 Q100 142 112 122 Z" fill={MOUTH} />
          <path d="M94 133 Q100 137 106 133" stroke="#FF8FB5" strokeWidth="4" strokeLinecap="round" />
        </g>
      )
    case 'facepalm':
      return (
        <g>
          {/* left eye is under the hand; right eye is very done */}
          <path d="M110 108 L126 108" {...stroke} />
          <path d="M110 104 Q118 101 126 104" {...stroke} strokeWidth={2.5} />
          <path d="M93 129 Q100 126 107 129" {...stroke} strokeWidth={3.5} />
        </g>
      )
    case 'laugh':
      return (
        <g>
          <path d="M75 102 L87 108 L75 114" {...stroke} />
          <path d="M125 102 L113 108 L125 114" {...stroke} />
          <path d="M86 121 Q100 146 114 121 Z" fill={MOUTH} />
          <path d="M93 134 Q100 139 107 134" stroke="#FF8FB5" strokeWidth="4" strokeLinecap="round" />
          <path d="M68 112 q-4 8 0 12 q4 -4 0 -12 Z" fill="#9ED8F5" />
          <path d="M132 112 q-4 8 0 12 q4 -4 0 -12 Z" fill="#9ED8F5" />
        </g>
      )
  }
}

function Arm({ from, to, handR = 9 }: { from: [number, number]; to: [number, number]; handR?: number }) {
  return (
    <g>
      <path d={`M${from[0]} ${from[1]} L${to[0]} ${to[1]}`} stroke={PINK_DEEP} strokeWidth="15" strokeLinecap="round" />
      <circle cx={to[0]} cy={to[1]} r={handR} fill={SKIN} stroke={SKIN_SHADE} strokeWidth="1.5" />
    </g>
  )
}

function Bow({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0 C-14 -18 -32 -8 -26 6 C-22 16 -8 10 0 0 Z" fill={PINK} />
      <path d="M0 0 C14 -18 32 -8 26 6 C22 16 8 10 0 0 Z" fill={PINK} />
      <circle r="6" fill={PINK_DEEP} />
    </g>
  )
}
