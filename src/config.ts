// Every piece of text on the site lives here, so it's easy to tweak.
import type { Mood } from './components/Avatar'

/** One moment in the story: what Sadu says + how both faces look. */
export type Beat = { say: string; sadu: Mood; doll: Mood }

/*
 * HOW THE ROASTS WORK
 * score = 2 × greens + 1 × yellows. "band" = low (0–2), mid (3–4), high (5+).
 * The line depends on WHICH guess she's on, not just the score:
 *   guess 1 → luck, so gentle teasing only (she stays calm)
 *   guess 2 → mild roast, she starts going a bit red
 *   guess 3 → harsher, Hinglish unlocked, she gets redder
 *   guess 4 → brutal roast → she storms over and slaps Sadu (see SLAP below)
 *   guess 5+ → Sadu still roasts, but scared
 * A guess that uncovers nothing new (no new green spot, no new letter) never gets praise.
 * `angers: true` means this line makes her a little angrier (redder face).
 */
export type Band = 'low' | 'mid' | 'high'
export const bandOf = (score: number): Band => (score >= 5 ? 'high' : score >= 3 ? 'mid' : 'low')

type Pool = { sadu: Mood; doll: Mood; angers: boolean; priority?: string[]; lines: string[] }

const OPENING: Record<Band, Pool> = {
  low: {
    sadu: 'smug',
    doll: 'think',
    angers: false,
    lines: ['Warm-up guess. Totally allowed.', 'Bold opener. Let’s see where this goes.', 'First guess is just vibes anyway.'],
  },
  mid: {
    sadu: 'happy',
    doll: 'smug',
    angers: false,
    lines: ['Not a bad start, I’ll give you that.', 'Okay, decent opener. Beginner’s luck?'],
  },
  high: {
    sadu: 'wow',
    doll: 'smug',
    angers: false,
    lines: ['Lucky first guess. Suspiciously lucky.', 'Ooh, strong start. Don’t let it go to your head.'],
  },
}

const EARLY: Record<Band, Pool> = {
  low: {
    sadu: 'smug',
    doll: 'angry',
    angers: true,
    lines: [
      'A crumb of progress. I’ll allow it.',
      'Warm-ish. Like the middle of a microwave pizza.',
      'Bold of you to type that with confidence.',
    ],
  },
  mid: {
    sadu: 'smug',
    doll: 'angry',
    angers: true,
    lines: ['Right letters, wrong order. Very on brand for you.', 'Not bad. Not good either. Just… there.'],
  },
  high: {
    sadu: 'wow',
    doll: 'shy',
    angers: false,
    lines: ['Ooh, that was actually decent. Don’t tell anyone I said that.', 'Getting close. I’m slightly nervous now.'],
  },
}

const LATE: Record<Band, Pool> = {
  low: {
    sadu: 'laugh',
    doll: 'angry',
    angers: true,
    priority: ['Stupid hai kya? 😭', 'Ghaziabadi for a reason.'],
    lines: ['Three guesses and this is what we have?', 'The keyboard is crying. I can hear it.'],
  },
  mid: {
    sadu: 'smug',
    doll: 'angry',
    angers: true,
    priority: ['Ghaziabadi for a reason.'],
    lines: ['Three guesses in and still assembling letters?', 'You’re circling it. Like a shark. A confused shark.'],
  },
  high: {
    sadu: 'wow',
    doll: 'smug',
    angers: false,
    lines: ['SO close. One more brain cell, please.', 'It’s right there. Don’t fumble this.'],
  },
}

/** Wrong guess that found nothing new (from guess 2 on). Hinglish only from guess 3. */
const NO_PROGRESS: Pool = {
  sadu: 'facepalm',
  doll: 'angry',
  angers: true,
  priority: ['Stupid hai kya? Same letters as last time 😭'],
  lines: [
    'Zero new info. We’re going in circles.',
    'Recycling letters? Very eco-friendly. Very unhelpful.',
    'You learned nothing from that last guess, huh?',
  ],
}

/** Guess 4 wrong: the line that gets him slapped. */
const BRUTAL: Pool = {
  sadu: 'laugh',
  doll: 'furious',
  angers: true,
  lines: [
    'Itna easy word, phir bhi 4 attempts? 😭',
    'Itna easy word tha… phir bhi 4 attempts. Wordle ko bhi sharam aa rahi hai.',
    '4 attempts?? Itna easy word. Main toh pehle hi guess mein kar leta.',
  ],
}

/** After the slap: still roasting, but from a safe distance. */
const SCARED: Record<'meh' | 'good', Pool> = {
  meh: {
    sadu: 'scared',
    doll: 'hmph',
    angers: false,
    lines: [
      'That was… very brave. Please stay over there.',
      'Not quite… b-but I’m not judging. At all.',
      'I’m not saying anything. My cheek still hurts.',
    ],
  },
  good: {
    sadu: 'embarrassed',
    doll: 'smug',
    angers: false,
    lines: ['Ooh, close! See? I’m being nice now.', 'Almost! You’re a genius. Please don’t come back here.'],
  },
}

/** The slap cutscene, in order. */
export const SLAP = {
  approach: { say: 'W-wait… why are you coming over here?', sadu: 'scared', doll: 'furious' } as Beat,
  after: { say: '…ow.', sadu: 'scared', doll: 'hmph' } as Beat,
  settled: { say: 'Okay. Fair. I deserved that.', sadu: 'embarrassed', doll: 'happy' } as Beat,
}

/** Said the moment she gets it, by number of guesses used. */
export const COMPLIMENTS: Record<number, string> = {
  1: 'First try?? Okay, who told you.',
  2: 'Two guesses. Genuinely unreal.',
  3: 'Three! Smart and cute, that’s just rude.',
  4: 'Four. Solid. I’m proud of you.',
  5: 'Y-you got it! Five! Genius! (please don’t slap me)',
  6: 'Last guess! Amazing! I never doubted you. Ever. 🙂',
}

export const config = {
  // Stored encoded so it doesn't show up in plain text if she peeks at the source.
  answerEncoded: 'Q0hBT1M=', // "CHAOS"
  maxGuesses: 6,

  rickrollVideoId: 'dQw4w9WgXcQ',

  landing: {
    eyebrow: 'a little early, a little special',
    title: 'Christmas came early',
    subtitle: 'Someone left a surprise here for you.',
    prompt: 'Solve today’s Wordle to unwrap it.',
    cta: 'Let’s play',
    footer: 'made by sadu',
    beat: { say: 'Hi! I made you something ♡', sadu: 'wave', doll: 'wow' } as Beat,
  },

  wordle: {
    title: 'The Christmas Wordle',
    start: { say: 'Five letters, six tries. No pressure.', sadu: 'smug', doll: 'think' } as Beat,
    notEnough: { say: 'Five letters. Count with me.', sadu: 'smug', doll: 'pout' } as Beat,
    notAWord: { say: 'That’s not even a word 😭', sadu: 'laugh', doll: 'pout' } as Beat,
    // same two, after the slap (he's being careful now)
    notEnoughScared: { say: 'Umm… five letters? Only if you want to.', sadu: 'scared', doll: 'hmph' } as Beat,
    notAWordScared: { say: 'Th-that’s not a word… just saying. Gently.', sadu: 'scared', doll: 'hmph' } as Beat,
    checking: { sadu: 'think' as Mood, doll: 'wow' as Mood },
    lost: { say: 'I… won’t say it. I like my face the way it is.', sadu: 'scared', doll: 'hmph' } as Beat,
    guessesLeft: (n: number) => (n === 1 ? 'last guess ♡' : `${n} guesses left`),
  },

  win: {
    title: 'You did it!',
    // {n} is replaced with the number of guesses she took
    subtitle: 'Solved in {n}/6.',
    cta: 'Claim your gift',
    sadu: 'cheer' as Mood,
    doll: 'cheer' as Mood,
  },

  roast: {
    title: 'Bruh.',
    subtitle: 'Six guesses. Six.',
    reveal: 'The word was',
    line: 'Which, honestly, describes those six guesses perfectly.',
    beat: { say: 'Bruh… (said from a very safe distance)', sadu: 'scared', doll: 'hmph' } as Beat,
    forgiveness: 'But it’s Christmas, and Christmas is about forgiveness…',
    stillGetGift: 'so you still get your gift.',
    forgiven: { say: 'Okay fine. You’re forgiven ♡', sadu: 'happy', doll: 'shy' } as Beat,
    cta: 'Okay, give me my gift',
  },

  anticipation: {
    title: 'It’s all yours',
    subtitle: 'Your gift is wrapped and waiting.',
    beat: { say: 'Go on, open it. You earned this.', sadu: 'wink', doll: 'wow' } as Beat,
    opening: { say: 'Ooooh…', sadu: 'cheer', doll: 'cheer' } as Beat,
    cta: 'Unwrap my gift',
    openingLabel: 'unwrapping…',
  },

  reveal: {
    title: 'Your gift is here!',
    gotcha: 'You just got Rickrolled.',
    beat: { say: 'HAHAHA got you 😭', sadu: 'laugh', doll: 'facepalm' } as Beat,
    line1: 'The real gift was the friends we made along the way.',
    line2: 'Merry Christmas ♡',
    tapToPlay: 'Tap the video to start your gift',
    openOnYouTube: 'Video not loading? Open it on YouTube',
    cta: 'Play again',
  },
}

export const ANSWER = atob(config.answerEncoded)

function pick(pool: Pool, used: Set<string>, allowPriority = true): Beat & { angers: boolean } {
  const first = allowPriority ? pool.priority?.find((l) => !used.has(l)) : undefined
  const fresh = pool.lines.filter((l) => !used.has(l))
  const options = fresh.length ? fresh : pool.lines
  const say = first ?? options[Math.floor(Math.random() * options.length)]
  used.add(say)
  return { say, sadu: pool.sadu, doll: pool.doll, angers: pool.angers }
}

/**
 * Sadu's line after a wrong guess (guesses 1–3 and 5+; guess 4 uses brutalRoast).
 * guessNo is 1-based. newInfo = did this guess uncover anything she didn't already know.
 */
export function roastFor(opts: { score: number; newInfo: boolean; guessNo: number; slapped: boolean; used: Set<string> }) {
  const { score, newInfo, guessNo, slapped, used } = opts
  const band = bandOf(score)
  if (slapped) return pick(SCARED[band === 'high' && newInfo ? 'good' : 'meh'], used)
  if (guessNo <= 1) return pick(OPENING[band], used)
  if (!newInfo && score > 0) return pick(NO_PROGRESS, used, guessNo >= 3)
  return pick(guessNo === 2 ? EARLY[band] : LATE[band], used)
}

export const brutalRoast = (used: Set<string>) => pick(BRUTAL, used)
