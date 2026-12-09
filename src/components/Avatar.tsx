import { motion } from 'framer-motion'
import { useId, type ReactNode } from 'react'

export type Mood =
  | 'happy' // ^ ^ smile
  | 'wave' // happy + waving arm
  | 'think' // eyes up, hand on chin
  | 'wow' // big shiny eyes, o-mouth
  | 'cheer' // arms up, big smile
  | 'facepalm' // hand over eye, done with it
  | 'laugh' // > < eyes, tears of joy
  | 'wink' // one eye closed, grin
  | 'smug' // half-lidded, raised brow, smirk
  | 'pout' // worried brows, little frown
  | 'shy' // happy eyes, extra blush

export type Who = 'sadu' | 'doll'

type Look = {
  skin: [string, string] // face gradient light → base
  skinShade: string
  ink: string // eyes / line colour
  mouth: string
  cheek: string
  cheekOpacity: number
  sleeve: string
  sleeveOutline?: string
}

const LOOKS: Record<Who, Look> = {
  doll: {
    skin: ['#FFF6F0', '#FFEADF'],
    skinShade: '#F6D6C6',
    ink: '#54243C',
    mouth: '#C2416F',
    cheek: '#FF8FB5',
    cheekOpacity: 0.55,
    sleeve: '#FFFFFF',
    sleeveOutline: '#E4D6DE',
  },
  sadu: {
    skin: ['#D49A6C', '#C2845A'],
    skinShade: '#A66D45',
    ink: '#2A1A15',
    mouth: '#8E3B32',
    cheek: '#E2735C',
    cheekOpacity: 0.4,
    sleeve: '#3F70D4',
  },
}

type Props = {
  who: Who
  mood?: Mood
  size?: number
  className?: string
  /** gentle idle bob; turn off when the avatar sits inside something that moves */
  bob?: boolean
}

/** Cartoon avatars for Sadu (blue hoodie) and Doll (white puffer). */
export function Avatar({ who, mood = 'happy', size = 120, className, bob = true }: Props) {
  const id = useId().replace(/:/g, '')
  const look = LOOKS[who]

  return (
    <motion.svg
      viewBox="0 0 200 240"
      width={size}
      height={size * 1.2}
      className={className}
      aria-hidden
      animate={bob ? { y: [0, -4, 0] } : undefined}
      transition={{ duration: 3.2 + (who === 'sadu' ? 0.4 : 0), repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <radialGradient id={`face-${id}`} cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor={look.skin[0]} />
          <stop offset="1" stopColor={look.skin[1]} />
        </radialGradient>
        <linearGradient id={`outfit-${id}`} x1="0" y1="0" x2="0" y2="1">
          {who === 'doll' ? (
            <>
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#EFE6EC" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#5E92F2" />
              <stop offset="1" stopColor="#3A68C8" />
            </>
          )}
        </linearGradient>
      </defs>

      {who === 'doll' ? <DollBack /> : <SaduBack />}

      {/* raised arms sit behind the body */}
      {mood === 'cheer' && (
        <g>
          <Arm look={look} from={[72, 176]} to={[26, 108]} />
          <Arm look={look} from={[128, 176]} to={[174, 108]} />
        </g>
      )}
      {mood === 'wave' && (
        <motion.g
          style={{ originX: '128px', originY: '176px' }}
          animate={{ rotate: [0, -14, 0, -14, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.2 }}
        >
          <Arm look={look} from={[128, 176]} to={[178, 112]} />
        </motion.g>
      )}

      {who === 'doll' ? <DollBody fill={`url(#outfit-${id})`} /> : <SaduBody fill={`url(#outfit-${id})`} />}

      {/* neck shadow + head */}
      <ellipse cx="100" cy="150" rx="14" ry="6" fill={look.skinShade} />
      {who === 'sadu' && (
        <>
          <circle cx="51" cy="112" r="9" fill={look.skin[1]} />
          <circle cx="149" cy="112" r="9" fill={look.skin[1]} />
        </>
      )}
      <circle cx="100" cy="104" r="50" fill={`url(#face-${id})`} />

      {who === 'doll' ? <DollFront /> : <SaduFront />}

      {/* cheeks */}
      <ellipse cx="70" cy="122" rx={mood === 'shy' ? 13 : 10} ry={mood === 'shy' ? 7.5 : 6} fill={look.cheek} opacity={mood === 'shy' ? look.cheekOpacity + 0.2 : look.cheekOpacity} />
      <ellipse cx="130" cy="122" rx={mood === 'shy' ? 13 : 10} ry={mood === 'shy' ? 7.5 : 6} fill={look.cheek} opacity={mood === 'shy' ? look.cheekOpacity + 0.2 : look.cheekOpacity} />

      <Face mood={mood} look={look} />

      {/* hands in front of the face */}
      {mood === 'facepalm' && (
        <g>
          <Arm look={look} from={[76, 200]} to={[80, 106]} handR={15} />
          <path d="M150 72 q6 10 0 14 q-6 -4 0 -14 Z" fill="#9ED8F5" />
        </g>
      )}
      {mood === 'think' && <Arm look={look} from={[124, 200]} to={[114, 142]} handR={10} />}
      {mood === 'laugh' && (
        <g>
          <Arm look={look} from={[74, 200]} to={[74, 152]} handR={10} />
          <Arm look={look} from={[126, 200]} to={[126, 152]} handR={10} />
        </g>
      )}
    </motion.svg>
  )
}

/* ---------------- faces ---------------- */

function Face({ mood, look }: { mood: Mood; look: Look }) {
  const ink = look.ink
  const line = { stroke: ink, strokeWidth: 4, strokeLinecap: 'round' as const, fill: 'none' }
  const brow = { ...line, strokeWidth: 3 }

  const openEye = (cx: number, dy = 0, dx = 0) => (
    <g>
      <ellipse cx={cx} cy={108} rx="6.5" ry="8.5" fill={ink} />
      <circle cx={cx + 2 + dx} cy={104.5 + dy} r="2.6" fill="#fff" />
      <circle cx={cx - 2} cy={111} r="1.2" fill="#fff" opacity="0.8" />
    </g>
  )
  const happyEye = (cx: number) => <path d={`M${cx - 8} 110 Q${cx} 100 ${cx + 8} 110`} {...line} />
  const softBrows = (
    <g>
      <path d="M74 95 Q82 91 90 94" {...brow} />
      <path d="M110 94 Q118 91 126 95" {...brow} />
    </g>
  )

  let body: ReactNode
  switch (mood) {
    case 'happy':
    case 'wave':
      body = (
        <>
          {softBrows}
          {happyEye(82)}
          {happyEye(118)}
          <path d="M92 126 Q100 134 108 126" {...line} />
        </>
      )
      break
    case 'shy':
      body = (
        <>
          <path d="M74 96 Q82 93 90 96" {...brow} />
          <path d="M110 96 Q118 93 126 96" {...brow} />
          {happyEye(82)}
          {happyEye(118)}
          <path d="M93 127 q3.5 3 7 0 q3.5 3 7 0" {...line} strokeWidth={3} />
        </>
      )
      break
    case 'wink':
      body = (
        <>
          <path d="M74 95 Q82 91 90 94" {...brow} />
          <path d="M110 92 Q118 87 126 92" {...brow} />
          {openEye(82)}
          {happyEye(118)}
          <path d="M91 124 Q100 136 109 124 Z" fill={look.mouth} />
        </>
      )
      break
    case 'wow':
      body = (
        <>
          <path d="M73 92 Q81 86 89 90" {...brow} />
          <path d="M111 90 Q119 86 127 92" {...brow} />
          {openEye(82)}
          {openEye(118)}
          <ellipse cx="100" cy="129" rx="5.5" ry="6.5" fill={look.mouth} />
        </>
      )
      break
    case 'think':
      body = (
        <>
          <path d="M74 96 L90 96" {...brow} />
          <path d="M110 92 Q118 87 126 91" {...brow} />
          {openEye(82, -3, 1)}
          {openEye(118, -3, 1)}
          <path d="M94 129 Q101 125 108 127" {...line} strokeWidth={3.5} />
        </>
      )
      break
    case 'cheer':
      body = (
        <>
          {softBrows}
          {happyEye(82)}
          {happyEye(118)}
          <path d="M88 122 Q100 142 112 122 Z" fill={look.mouth} />
          <path d="M94 133 Q100 137 106 133" stroke="#FF8FB5" strokeWidth="4" strokeLinecap="round" />
        </>
      )
      break
    case 'smug':
      body = (
        <>
          <path d="M74 97 L90 98" {...brow} />
          <path d="M110 93 Q118 86 127 91" {...brow} />
          {/* half-lidded eyes */}
          <g>
            <ellipse cx="82" cy="110" rx="6.5" ry="6" fill={ink} />
            <path d="M74 106 L90 106" {...line} strokeWidth={3} />
            <ellipse cx="118" cy="110" rx="6.5" ry="6" fill={ink} />
            <path d="M110 106 L126 106" {...line} strokeWidth={3} />
            <circle cx="84" cy="110" r="1.8" fill="#fff" />
            <circle cx="120" cy="110" r="1.8" fill="#fff" />
          </g>
          <path d="M91 128 Q101 132 110 123" {...line} strokeWidth={3.5} />
        </>
      )
      break
    case 'pout':
      body = (
        <>
          <path d="M74 98 L89 93" {...brow} />
          <path d="M111 93 L126 98" {...brow} />
          {openEye(82, 4, -1)}
          {openEye(118, 4, -1)}
          <path d="M93 131 Q100 125 107 131" {...line} strokeWidth={3.5} />
        </>
      )
      break
    case 'facepalm':
      body = (
        <>
          <path d="M110 97 L126 99" {...brow} />
          <path d="M110 108 L126 108" {...line} />
          <path d="M110 104 Q118 101 126 104" {...line} strokeWidth={2.5} />
          <path d="M93 129 Q100 126 107 129" {...line} strokeWidth={3.5} />
        </>
      )
      break
    case 'laugh':
      body = (
        <>
          <path d="M73 93 Q81 89 89 93" {...brow} />
          <path d="M111 93 Q119 89 127 93" {...brow} />
          <path d="M75 102 L87 108 L75 114" {...line} />
          <path d="M125 102 L113 108 L125 114" {...line} />
          <path d="M86 121 Q100 146 114 121 Z" fill={look.mouth} />
          <path d="M93 134 Q100 139 107 134" stroke="#FF8FB5" strokeWidth="4" strokeLinecap="round" />
          <path d="M66 112 q-4 8 0 12 q4 -4 0 -12 Z" fill="#9ED8F5" />
          <path d="M134 112 q-4 8 0 12 q4 -4 0 -12 Z" fill="#9ED8F5" />
        </>
      )
      break
  }
  return <g>{body}</g>
}

function Arm({ look, from, to, handR = 9 }: { look: Look; from: [number, number]; to: [number, number]; handR?: number }) {
  const d = `M${from[0]} ${from[1]} L${to[0]} ${to[1]}`
  return (
    <g>
      {look.sleeveOutline && <path d={d} stroke={look.sleeveOutline} strokeWidth="18" strokeLinecap="round" />}
      <path d={d} stroke={look.sleeve} strokeWidth="15" strokeLinecap="round" />
      <circle cx={to[0]} cy={to[1]} r={handR} fill={look.skin[1]} stroke={look.skinShade} strokeWidth="1.5" />
    </g>
  )
}

/* ---------------- Doll: fair, pigtail buns, pink santa hat, white puffer ---------------- */

const DOLL_HAIR = '#5E2D45'
const DOLL_SHINE = '#83456A'
const PINK = '#FF78A8'
const PINK_DEEP = '#E94E87'

function DollBack() {
  return (
    <g>
      <circle cx="100" cy="98" r="58" fill={DOLL_HAIR} />
      <circle cx="42" cy="122" r="20" fill={DOLL_HAIR} />
      <circle cx="158" cy="122" r="20" fill={DOLL_HAIR} />
      <path d="M36 112 q6 -8 14 -6" stroke={DOLL_SHINE} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M152 106 q8 -2 13 6" stroke={DOLL_SHINE} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Bow x={42} y={102} scale={0.55} />
      <Bow x={158} y={102} scale={0.55} />
    </g>
  )
}

function DollBody({ fill }: { fill: string }) {
  const quilt = { stroke: '#E2D3DC', strokeWidth: 2.5, fill: 'none', strokeLinecap: 'round' as const }
  return (
    <g>
      {/* puffer jacket */}
      <path d="M52 238 C50 184 70 154 100 154 C130 154 150 184 148 238 Z" fill={fill} stroke="#E4D6DE" strokeWidth="2" />
      <path d="M58 188 Q100 197 142 188" {...quilt} />
      <path d="M55 210 Q100 220 145 210" {...quilt} />
      <path d="M54 232 Q100 242 146 232" {...quilt} />
      <path d="M100 168 L100 238" stroke="#D9C8D2" strokeWidth="2" />
      <rect x="97" y="176" width="6" height="9" rx="2" fill="#D9C8D2" />
      {/* puffy collar */}
      <path d="M70 168 Q100 150 130 168 Q132 182 100 178 Q68 182 70 168 Z" fill="#FFFFFF" stroke="#E4D6DE" strokeWidth="2" />
      {/* pink scarf */}
      <path d="M78 158 Q100 170 122 158 L123 166 Q100 179 77 166 Z" fill={PINK} />
      <path d="M108 168 l5 26 l9 -2 l-5 -26 Z" fill={PINK_DEEP} />
      <path d="M113 194 l0 4 M117 193 l0 4 M121 192 l0 4" stroke={PINK_DEEP} strokeWidth="2" strokeLinecap="round" />
    </g>
  )
}

function DollFront() {
  return (
    <g>
      <path
        d="M50 104 C46 60 154 60 150 104 C144 86 130 76 114 84 C108 74 88 72 80 86 C66 80 54 90 50 104 Z"
        fill={DOLL_HAIR}
      />
      <path d="M70 76 q10 -8 22 -8" stroke={DOLL_SHINE} strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* santa hat */}
      <g transform="rotate(-8 100 60)">
        <path d="M58 62 C60 22 116 0 158 28 C148 30 142 42 144 62 Z" fill={PINK} />
        <path d="M64 54 C74 30 104 18 128 20" stroke="#FF9CC0" strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="50" y="52" width="102" height="18" rx="9" fill="#fff" />
        <circle cx="160" cy="32" r="11" fill="#fff" />
      </g>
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

/* ---------------- Sadu: brown, messy dark hair, blue hoodie ---------------- */

const SADU_HAIR = '#2A1A15'
const SADU_SHINE = '#4A3128'

function SaduBack() {
  return (
    <g>
      <path d="M46 114 C36 34 164 34 154 114 Z" fill={SADU_HAIR} />
      {/* hood resting behind the neck */}
      <path d="M62 170 Q100 136 138 170 Q138 186 100 182 Q62 186 62 170 Z" fill="#2E58B0" />
    </g>
  )
}

function SaduBody({ fill }: { fill: string }) {
  return (
    <g>
      <path d="M56 238 C54 186 72 156 100 156 C128 156 146 186 144 238 Z" fill={fill} />
      {/* hood rim + neckline */}
      <path d="M72 164 Q100 184 128 164" stroke="#2E58B0" strokeWidth="7" fill="none" strokeLinecap="round" />
      {/* drawstrings */}
      <path d="M92 172 L90 200 M108 172 L110 200" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <circle cx="90" cy="202" r="3" fill="#fff" />
      <circle cx="110" cy="202" r="3" fill="#fff" />
      {/* kangaroo pocket */}
      <path d="M72 214 Q100 208 128 214 L132 238 L68 238 Z" fill="#2F5DB8" opacity="0.55" />
      {/* little white snowflake */}
      <g stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.85">
        <path d="M124 188 l0 12 M118 194 l12 0 M120 190 l8 8 M128 190 l-8 8" />
      </g>
    </g>
  )
}

function SaduFront() {
  return (
    <g>
      {/* messy fringe */}
      <path
        d="M49 108 C40 40 160 32 153 106 C150 94 142 88 133 92 C129 82 117 80 109 89 C102 79 87 80 81 90 C72 86 59 92 49 108 Z"
        fill={SADU_HAIR}
      />
      <path d="M94 46 q6 -18 22 -12 q-11 3 -10 14 Z" fill={SADU_HAIR} />
      <path d="M60 64 q-8 -2 -12 6 q8 -4 14 0 Z" fill={SADU_HAIR} />
      <path d="M70 62 q12 -10 28 -10" stroke={SADU_SHINE} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  )
}
