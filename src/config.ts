// Every piece of text on the site lives here, so it's easy to tweak.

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
    footer: 'made with love & a pinch of mischief',
  },

  wordle: {
    title: 'The Christmas Wordle',
    subtitle: 'Guess the 5-letter word to unlock your surprise.',
    notEnough: 'Not enough letters',
    notAWord: 'Hmm, that’s not a word',
    guessesLeft: (n: number) => (n === 1 ? 'last guess, no pressure ♡' : `${n} guesses left`),
  },

  win: {
    title: 'You did it!',
    // {n} is replaced with the number of guesses she took
    subtitle: 'Solved in {n}/6. Okay, genius.',
    note: 'Didn’t doubt you for a second. (I did, a little.)',
    cta: 'Claim your gift',
  },

  roast: {
    title: 'Bruh.',
    subtitle: 'Six guesses. Six.',
    reveal: 'The word was',
    line: 'Which, honestly, describes those six guesses perfectly.',
    forgiveness: 'But it’s Christmas, and Christmas is about forgiveness…',
    stillGetGift: 'so you still get your gift.',
    cta: 'Okay, give me my gift',
  },

  anticipation: {
    title: 'It’s all yours',
    subtitle: 'Your gift is wrapped and waiting.',
    note: 'Go on, you earned this one.',
    cta: 'Unwrap my gift',
    opening: 'unwrapping…',
  },

  reveal: {
    title: 'Your gift is here!',
    gotcha: 'You just got Rickrolled.',
    line1: 'The real gift was the friends we made along the way.',
    line2: 'Merry Christmas ♡',
    tapToPlay: 'Tap the video to start your gift',
    openOnYouTube: 'Video not loading? Open it on YouTube',
    cta: 'Play again',
  },
} as const

export const ANSWER = atob(config.answerEncoded)
