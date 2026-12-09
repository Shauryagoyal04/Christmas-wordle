// Every piece of text on the site lives here, so it's easy to tweak.
import type { Mood } from './components/Avatar'

/** One moment in the story: what Sadu says + how both faces look. */
export type Beat = { say: string; sadu: Mood; doll: Mood }

/**
 * Roasts after a wrong guess, picked by how good the guess was.
 * score = 2 × greens + 1 × yellows (max 8 for a wrong guess, e.g. 4 greens).
 */
type Tier = {
  minScore: number
  sadu: Mood
  doll: Mood
  /** shown first, before the random ones */
  priority?: string[]
  lines: string[]
}

export const ROAST_TIERS: Tier[] = [
  {
    minScore: 0, // nothing at all
    sadu: 'laugh',
    doll: 'pout',
    priority: ['Stupid hai kya? 😭', 'Ghaziabadi for a reason.'],
    lines: [
      'Zero letters. Not one. Impressive, honestly.',
      'That guess and the answer have never met.',
      'Bold of you to type that with confidence.',
      'The keyboard is crying. I can hear it.',
      'Not a single letter. Are we even playing the same game?',
    ],
  },
  {
    minScore: 1, // one yellow or so
    sadu: 'smug',
    doll: 'pout',
    priority: ['Ghaziabadi for a reason.', 'Stupid hai kya? 😭'],
    lines: [
      'One letter. We take those, I guess.',
      'A crumb of progress. I’ll allow it.',
      'Warm-ish. Like the middle of a microwave pizza.',
      'Something’s in there. Barely.',
    ],
  },
  {
    minScore: 3, // a couple of letters
    sadu: 'smug',
    doll: 'think',
    lines: [
      'Okay, now we’re getting somewhere.',
      'Right letters, wrong order. Very on brand for you.',
      'Not bad. Not good either. Just… there.',
      'Halfway there. Don’t get cocky.',
    ],
  },
  {
    minScore: 5, // getting close
    sadu: 'wow',
    doll: 'shy',
    lines: [
      'Ooh, that was actually decent. Don’t tell anyone I said that.',
      'Getting close. I’m slightly nervous now.',
      'You’re circling it. Like a shark. A confused shark.',
    ],
  },
  {
    minScore: 7, // one letter away
    sadu: 'wow',
    doll: 'wow',
    lines: [
      'SO close. One more brain cell, please.',
      'It’s right there. Don’t fumble this.',
      'One letter off. I’m sweating for you.',
    ],
  },
]

/** A guess that found no new green spot and no new letter: no credit, whatever the score. */
export const NO_PROGRESS: Tier = {
  minScore: 0,
  sadu: 'facepalm',
  doll: 'pout',
  priority: ['Stupid hai kya? Same letters as last time 😭'],
  lines: [
    'Zero new info. We’re going in circles.',
    'Recycling letters? Very eco-friendly. Very unhelpful.',
    'You learned nothing from that last guess, huh?',
    'Bold strategy, guessing what you already knew.',
  ],
}

/** Said the moment she gets it, by number of guesses used. */
export const COMPLIMENTS: Record<number, string> = {
  1: 'First try?? Okay, who told you.',
  2: 'Two guesses. Genuinely unreal.',
  3: 'Three! Smart and cute, that’s just rude.',
  4: 'Four. Solid. I’m proud of you.',
  5: 'Five! Took a while, but you got there.',
  6: 'Last-guess clutch. Iconic behaviour.',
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
    checking: { sadu: 'think' as Mood, doll: 'wow' as Mood },
    lost: { say: 'Oh no.', sadu: 'facepalm', doll: 'pout' } as Beat,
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
    beat: { say: 'I believed in you. My mistake.', sadu: 'facepalm', doll: 'pout' } as Beat,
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

/**
 * Pick a roast for a wrong guess, avoiding lines she has already seen this game.
 * `newInfo` is false when the guess found nothing she didn't already know.
 */
export function roastFor(score: number, newInfo: boolean, used: Set<string>): Beat {
  const tier = !newInfo && score > 0 ? NO_PROGRESS : ([...ROAST_TIERS].reverse().find((t) => score >= t.minScore) ?? ROAST_TIERS[0])
  const first = tier.priority?.find((l) => !used.has(l))
  if (first) {
    used.add(first)
    return { say: first, sadu: tier.sadu, doll: tier.doll }
  }
  const fresh = tier.lines.filter((l) => !used.has(l))
  const pool = fresh.length ? fresh : tier.lines
  const say = pool[Math.floor(Math.random() * pool.length)]
  used.add(say)
  return { say, sadu: tier.sadu, doll: tier.doll }
}
