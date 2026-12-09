# Christmas Wordle 🎁

A small pink Christmas surprise: solve a custom Wordle to unwrap a gift. Win or lose, the gift is waiting at the end.

**Flow:** landing → Wordle → win celebration *or* a gentle roast → wrapped gift → the reveal.

## Run it

```bash
npm install
npm run dev
```

## Build & deploy

```bash
npm run build
```

`dist/` is a static site and works as-is on Vercel or Cloudflare Pages (framework preset: Vite, build command `npm run build`, output `dist`).

## Customize

- **All text** (headings, roast lines, buttons) lives in [`src/config.ts`](src/config.ts).
- **The answer** is stored base64-encoded in `config.answerEncoded` so it isn't readable in the page source. To change it: `btoa('NEWWD')` in a browser console.
- **Valid guesses** come from `src/data/words.ts`, generated from the macOS dictionary by `node scripts/build-words.mjs`.

## Stack

React · Vite · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide · canvas-confetti. Sound effects are synthesized with Web Audio (no audio files) and only play after a tap.
