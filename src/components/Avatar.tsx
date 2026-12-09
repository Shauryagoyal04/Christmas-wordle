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
  | 'angry' // V brows, narrowed eyes, frown
  | 'furious' // angry + gritted teeth
  | 'slap' // furious + arm swinging
  | 'hmph' // eyes closed, nose up, smirk: attitude
  | 'scared' // wide eyes, tiny pupils, wobbly mouth, sweat
  | 'embarrassed' // looking away, big blush, wobbly smile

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
  browWidth: number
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
    browWidth: 3,
  },
  sadu: {
    skin: ['#F3CDA9', '#E4B48D'],
    skinShade: '#C8936C',
    ink: '#2A1A15',
    mouth: '#9C4436',
    cheek: '#E8907A',
    cheekOpacity: 0.3,
    sleeve: '#3F70D4',
    browWidth: 4.6,
  },
}

type Props = {
  who: Who
  mood?: Mood
  size?: number
  className?: string
  /** gentle idle bob; turn off when the avatar sits inside something that moves */
  bob?: boolean
  /** 0 → calm, 1 → face fully red with an anger mark and steam */
  flush?: number
  /** red handprint on the cheek */
  slapped?: boolean
}

/** Cartoon avatars for Sadu (blue hoodie) and Doll (white puffer). */
export function Avatar({ who, mood = 'happy', size = 120, className, bob = true, flush = 0, slapped = false }: Props) {
  const id = useId().replace(/:/g, '')
  const look = LOOKS[who]

  return (
    <motion.svg
      viewBox="0 0 200 240"
      width={size}
      height={size * 1.2}
      className={className}
      style={{ overflow: 'visible' }}
      aria-hidden
      animate={bob ? { y: [0, -4, 0] } : undefined}
      transition={{ duration: 3.2 + (who === 'sadu' ? 0.4 : 0), repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <radialGradient id={`face-${id}`} cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor={look.skin[0]} />
          <stop offset="1" stopColor={look.skin[1]} />
        </radialGradient>
        <radialGradient id={`flush-${id}`} cx="0.5" cy="0.55" r="0.6">
          <stop offset="0" stopColor="#FF4F6E" stopOpacity="0.42" />
          <stop offset="1" stopColor="#FF4F6E" stopOpacity="0.08" />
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
      {mood === 'slap' && (
        <motion.g
          style={{ originX: '72px', originY: '176px' }}
          initial={{ rotate: 35 }}
          animate={{ rotate: -30 }}
          transition={{ duration: 0.18, delay: 0.12, ease: 'easeIn' }}
        >
          <Arm look={look} from={[72, 176]} to={[22, 100]} handR={12} />
        </motion.g>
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
      {who === 'sadu' ? (
        <>
          <circle cx="53" cy="113" r="9" fill={look.skin[1]} />
          <circle cx="147" cy="113" r="9" fill={look.skin[1]} />
          {/* slightly longer face with a softer jaw */}
          <ellipse cx="100" cy="106" rx="48" ry="51" fill={`url(#face-${id})`} />
        </>
      ) : (
        <circle cx="100" cy="104" r="50" fill={`url(#face-${id})`} />
      )}

      {who === 'doll' ? <DollFront /> : <SaduFront />}

      {/* anger flush: the whole face warms up */}
      {flush > 0 && (
        <motion.ellipse
          cx="100"
          cy="112"
          rx="46"
          ry="40"
          fill={`url(#flush-${id})`}
          initial={false}
          animate={{ opacity: Math.min(1, flush) }}
          transition={{ duration: 0.6 }}
        />
      )}

      {/* cheeks */}
      {(() => {
        const big = mood === 'shy' || mood === 'embarrassed'
        const op = Math.min(0.95, look.cheekOpacity + (big ? 0.25 : 0) + flush * 0.35)
        const fill = flush > 0.3 ? '#FF5C7A' : look.cheek
        return (
          <>
            <ellipse cx="70" cy="122" rx={big ? 13 : 10} ry={big ? 7.5 : 6} fill={fill} opacity={op} />
            <ellipse cx="130" cy="122" rx={big ? 13 : 10} ry={big ? 7.5 : 6} fill={fill} opacity={op} />
          </>
        )
      })()}

      {slapped && <Handprint />}

      <Face mood={mood} look={look} />

      {/* sweat drop when nervous */}
      {(mood === 'scared' || mood === 'embarrassed') && (
        <motion.path
          d="M146 70 q7 11 0 16 q-7 -5 0 -16 Z"
          fill="#9ED8F5"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
      )}

      {/* properly mad: anger mark + steam */}
      {flush >= 0.9 && <AngerMark />}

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
  const brow = { ...line, strokeWidth: look.browWidth }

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
    case 'angry':
    case 'furious':
    case 'slap':
      body = (
        <>
          <path d="M72 92 L90 99" {...brow} strokeWidth={look.browWidth + 0.6} />
          <path d="M110 99 L128 92" {...brow} strokeWidth={look.browWidth + 0.6} />
          <path d="M74 104 L90 108 Q89 117 82 117 Q75 117 74 104 Z" fill={ink} />
          <path d="M126 104 L110 108 Q111 117 118 117 Q125 117 126 104 Z" fill={ink} />
          <circle cx="83" cy="111" r="1.8" fill="#fff" />
          <circle cx="117" cy="111" r="1.8" fill="#fff" />
          {mood === 'angry' ? (
            <path d="M91 131 Q100 124 109 131" {...line} strokeWidth={3.5} />
          ) : (
            <g>
              <rect x="88" y="123" width="24" height="10" rx="4" fill="#fff" stroke={ink} strokeWidth="2.5" />
              <path d="M94 123 v10 M100 123 v10 M106 123 v10" stroke={ink} strokeWidth="1.6" />
            </g>
          )}
        </>
      )
      break
    case 'hmph':
      body = (
        <>
          <path d="M73 90 Q81 85 89 89" {...brow} />
          <path d="M111 89 Q119 85 127 90" {...brow} />
          <path d="M74 106 Q82 111 90 106" {...line} />
          <path d="M110 106 Q118 111 126 106" {...line} />
          <path d="M93 128 Q102 131 109 124" {...line} strokeWidth={3.5} />
        </>
      )
      break
    case 'scared':
      body = (
        <>
          <path d="M73 95 L89 89" {...brow} />
          <path d="M111 89 L127 95" {...brow} />
          <circle cx="82" cy="109" r="8" fill="#fff" stroke={ink} strokeWidth="2.5" />
          <circle cx="118" cy="109" r="8" fill="#fff" stroke={ink} strokeWidth="2.5" />
          <circle cx="82" cy="110" r="2.6" fill={ink} />
          <circle cx="118" cy="110" r="2.6" fill={ink} />
          <path d="M89 130 q5.5 -5 11 0 q5.5 5 11 0" {...line} strokeWidth={3} />
        </>
      )
      break
    case 'embarrassed':
      body = (
        <>
          <path d="M74 95 L89 91" {...brow} />
          <path d="M111 91 L126 95" {...brow} />
          {openEye(82, 3, -3)}
          {openEye(118, 3, -3)}
          <path d="M91 129 q4.5 -3 9 0 q4.5 3 9 0" {...line} strokeWidth={3} />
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

function Handprint() {
  // on the cheek facing Doll (screen-right)
  return (
    <g fill="#FF3D5E" opacity="0.5" transform="rotate(-12 134 120)">
      <ellipse cx="132" cy="124" rx="9" ry="10" />
      <ellipse cx="124" cy="108" rx="3" ry="7.5" transform="rotate(-18 124 108)" />
      <ellipse cx="131" cy="105" rx="3" ry="8.5" />
      <ellipse cx="138" cy="106" rx="3" ry="8" transform="rotate(12 138 106)" />
      <ellipse cx="144" cy="111" rx="2.8" ry="6.5" transform="rotate(26 144 111)" />
      <ellipse cx="121" cy="126" rx="2.8" ry="6" transform="rotate(-60 121 126)" />
    </g>
  )
}

function AngerMark() {
  return (
    <g>
      <motion.g
        animate={{ scale: [1, 1.18, 1] }}
        transition={{ duration: 0.6, repeat: Infinity }}
        style={{ originX: '160px', originY: '84px' }}
      >
        <g stroke="#E5334B" strokeWidth="3.4" strokeLinecap="round" fill="none">
          <path d="M152 78 q5 2 6 7" />
          <path d="M166 78 q-5 2 -6 7" />
          <path d="M152 92 q5 -2 6 -7" />
          <path d="M166 92 q-5 -2 -6 -7" />
        </g>
      </motion.g>
      {[34, 166].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={92}
          r="7"
          fill="#fff"
          opacity="0.9"
          animate={{ y: [0, -26], opacity: [0.9, 0], scale: [0.6, 1.4] }}
          transition={{ duration: 1, repeat: Infinity, delay: i * 0.5, ease: 'easeOut' }}
        />
      ))}
    </g>
  )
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
  // long hair falling behind her shoulders
  return (
    <g>
      <path
        d="M44 104 C34 38 166 38 156 104 C160 140 170 178 162 214 C154 224 140 220 136 206 L64 206 C60 220 46 224 38 214 C30 178 40 140 44 104 Z"
        fill={DOLL_HAIR}
      />
      <path d="M40 140 C36 170 40 196 46 210" stroke={DOLL_SHINE} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M160 140 C164 170 160 196 154 210" stroke={DOLL_SHINE} strokeWidth="3" fill="none" strokeLinecap="round" />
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
      {/* locks of hair falling in front of the shoulders */}
      <path d="M52 108 C42 146 46 184 60 208 C66 214 72 208 70 198 C62 176 60 146 64 116 Z" fill={DOLL_HAIR} />
      <path d="M148 108 C158 146 154 184 140 208 C134 214 128 208 130 198 C138 176 140 146 136 116 Z" fill={DOLL_HAIR} />
      <path d="M54 140 C52 166 56 186 62 198" stroke={DOLL_SHINE} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <Bow x={56} y={118} scale={0.42} />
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

/* ---------------- Sadu: wheatish, textured crop with fringe, light stubble, blue hoodie + chain ---------------- */

const SADU_HAIR = '#2B1D18'

function SaduBack() {
  return (
    <g>
      {/* short faded sides */}
      <path d="M46 116 C38 48 162 48 156 116 Z" fill={SADU_HAIR} />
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
      {/* silver chain */}
      <path d="M82 168 Q100 190 118 168" stroke="#E3E7EE" strokeWidth="2.6" fill="none" strokeDasharray="3 1.6" strokeLinecap="round" />
      <rect x="96.5" y="179" width="7" height="9" rx="1.5" fill="#E3E7EE" stroke="#A9B1BC" strokeWidth="1" />
      {/* drawstrings */}
      <path d="M90 174 L88 204 M110 174 L112 204" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <rect x="85.5" y="203" width="5" height="6" rx="1.5" fill="#E3E7EE" />
      <rect x="109.5" y="203" width="5" height="6" rx="1.5" fill="#E3E7EE" />
      {/* kangaroo pocket */}
      <path d="M72 216 Q100 210 128 216 L132 238 L68 238 Z" fill="#2F5DB8" opacity="0.55" />
      {/* little white snowflake */}
      <g stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.85">
        <path d="M126 194 l0 12 M120 200 l12 0 M122 196 l8 8 M130 196 l-8 8" />
      </g>
    </g>
  )
}

function SaduFront() {
  return (
    <g>
      {/* light stubble along the jaw */}
      <path
        d="M58 120 C60 146 80 157 100 157 C120 157 140 146 142 120 C136 138 120 146 100 146 C80 146 64 138 58 120 Z"
        fill="#3B2A22"
        opacity="0.13"
      />
      {/* nose */}
      <path d="M99 113 q4 5 -1 8" stroke="#C8936C" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* textured crop with a soft fringe falling to one side */}
      <path
        d="M50 108 C44 80 50 56 66 46 C80 36 100 33 118 36 C138 39 156 54 156 76 C156 88 154 96 152 104 C150 92 146 84 140 80 Q136 88 128 93 Q127 85 124 80 Q118 89 109 94 Q107 86 104 81 Q98 90 89 95 Q87 88 84 83 Q77 91 68 96 Q66 92 64 89 C58 94 53 100 50 108 Z"
        fill={SADU_HAIR}
      />
      {/* a bit of texture on top */}
      <path d="M92 44 q10 10 12 24 M114 44 q8 10 8 22 M76 54 q6 8 6 18" stroke="#1E1410" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
    </g>
  )
}
