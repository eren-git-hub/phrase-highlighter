import type { PromptDecoration } from 'claude-code'

type Look = Omit<PromptDecoration, 'start' | 'end' | 'virtualText'>
// How the letter at `i` of `n` looks at step `t`, one step a key.
type Effect = { hint: string; look: (i: number, n: number, t: number) => Look }

// Dark ink on bright blocks and light ink on deep ones read in both modes.
const DARK = '#1a1a1a'
const LIGHT = '#ffffff'

const on = (backgroundColor: string, more: Look = {}): Look => ({
  color: DARK,
  bold: true,
  ...more,
  backgroundColor,
})

const pick = (colors: readonly string[], index: number) =>
  colors[Math.min(Math.max(index, 0), colors.length - 1)] ?? ''

// The same letters light up on the same step, with no pattern to the eye.
const noise = (i: number, t: number) => {
  const x = Math.sin(i * 12.9898 + t * 78.233) * 43758.5453

  return x - Math.floor(x)
}

// Runs to the end of the phrase and back again.
const bounce = (t: number, n: number) => {
  const last = Math.max(n - 1, 1)
  const at = t % (last * 2)

  return at > last ? last * 2 - at : at
}

const RAINBOW = ['#ff8787', '#ffc078', '#ffe066', '#8ce99a', '#74c0fc', '#d0a9f5']

const marker = (color: string): Effect => ({ hint: 'nur Farbe', look: () => on(color) })

export const EFFECTS: Record<string, Effect> = {
  lockin: {
    hint: 'Vorhängeschloss schnappt zu, die Buchstaben rasten von außen ein',
    look: (i, n, t) => {
      const half = Math.ceil(n / 2)
      const now = t % (half + 5)

      if (now === half) return on('#ffffff')

      return Math.min(i, n - 1 - i) < now ? on('#1864ab', { color: LIGHT }) : on('#a5d8ff')
    },
  },
  gold: {
    hint: 'Radiergummi macht aus Fehlern Häkchen, Goldglanz im Text',
    look: (i, n, t) =>
      on(pick(['#ffffff', '#fff3bf', '#ffd43b', '#fab005'], Math.abs(i - ((t * 2) % (n + 6)) + 2))),
  },
  claude: {
    hint: 'Roboter tippt am Laptop, oranges Pendellicht im Text',
    look: (i, n, t) => {
      const far = Math.abs(i - bounce(t, n))

      return on(pick(['#fff4e6', '#ffc078', '#ff922b', '#e8590c'], far), far > 2 ? { color: LIGHT } : {})
    },
  },
  rakete: {
    hint: 'Rakete fliegt vorbei, Feuerschweif im Text',
    look: (i, n, t) => {
      const behind = ((t * 2) % (n + 7)) - i

      return behind < 0 || behind > 5
        ? on('#364fc7', { color: LIGHT })
        : on(pick(['#ffffff', '#ffe066', '#ffa94d', '#ff6b6b', '#ae3ec9', '#5f3dc4'], behind), behind > 3 ? { color: LIGHT } : {})
    },
  },
  weiter: {
    hint: 'bunter Zug fährt über die Chatbox, Waggons rollen durch den Text',
    look: (i, _, t) => on(pick(['#ff8787', '#74c0fc', '#ffc078', '#8ce99a'], Math.floor((((i - t) % 8) + 8) % 8 / 2))),
  },
  bug: {
    hint: 'Claude fängt den Käfer mit dem Kescher, ein grüner Käfer flitzt durch den Text',
    look: (i, n, t) => on(Math.abs(i - bounce(t, n)) < 2 ? '#a9e34b' : '#a5d8ff'),
  },
  traurig: {
    hint: 'trauriger Claude im Regen, Tropfen laufen durch den Text',
    look: (i, _, t) => on(pick(['#d0ebff', '#a5d8ff', '#74c0fc', '#4dabf7'], (t + i * 3) % 4)),
  },
  hirn: {
    hint: 'Gehirn grübelt, bis die Glühbirne angeht',
    look: (i, _, t) => {
      // A letter flares, then fades over the next two steps.
      const lit = [0, 1, 2].find(age => noise(i, t - age) > 0.72)

      return lit === undefined ? on('#862e9c', { color: LIGHT }) : on(pick(['#ffffff', '#fcc2d7', '#f783ac'], lit))
    },
  },
  party: {
    hint: 'Konfetti und Regenbogen',
    look: (i, _, t) => on(RAINBOW[(i + t) % RAINBOW.length] ?? ''),
  },
  liebe: {
    hint: 'aufsteigende Herzen und Herzschlag im Text',
    look: (i, n, t) => {
      const ring = Math.floor(Math.abs(i - (n - 1) / 2)) - (t % 5)

      return on(pick(['#ffffff', '#ffc9c9', '#ff8787'], Math.abs(ring)))
    },
  },
  bau: {
    hint: 'Roboter mit Bauhelm mauert eine Wand, Stein für Stein im Text',
    look: (i, n, t) =>
      i < t % (n + 4) ? on((i >> 1) % 2 === 0 ? '#ff922b' : '#ffa94d') : on('#ffe8cc'),
  },
  koch: {
    hint: 'Spiegelei fliegt aus der Pfanne, ein Eigelb rutscht durch den Text',
    look: (i, n, t) => on(Math.abs(i - bounce(t, n)) < 2 ? '#fcc419' : '#f1f3f5'),
  },
  nochmal: {
    hint: 'rollender Wiederholen-Pfeil, Streifen laufen zurück',
    look: (i, _, t) => on(pick(['#e7f5ff', '#a5d8ff', '#4dabf7', '#a5d8ff'], (i + t) % 4)),
  },
  ruhe: {
    hint: 'Schildkröte, ein ganz langsamer Farbwechsel',
    look: (i, _, t) => on(pick(['#b2f2bb', '#8ce99a', '#c0eb75', '#8ce99a'], (i + Math.floor(t / 4)) % 4)),
  },
  vibe: {
    hint: 'Equalizer mit Noten',
    look: (i, _, t) =>
      on(pick(['#9775fa', '#da77f2', '#66d9e8', '#c5f6fa'], Math.floor(2 + 2 * Math.sin(t / 1.5 + i * 1.3)))),
  },
  cool: {
    hint: 'Sonnenbrille fällt aufs Gesicht, Glanz auf blauem Glas',
    look: (i, n, t) => {
      const far = Math.abs(i - ((t * 2) % (n + 5)) + 2)

      return far < 2 ? on('#d0ebff') : on('#364fc7', { color: LIGHT })
    },
  },
  feuer: {
    hint: 'Flammen auf der Box, Glut im Text',
    look: (i, _, t) => on(pick(['#ffd43b', '#ffa94d', '#ff922b', '#ff6b6b'], Math.floor(noise(i, t) * 4))),
  },
  malen: {
    hint: 'Pinsel malt einen Regenbogen',
    look: (i, n, t) => on(i < t % (n + 4) ? (RAINBOW[i % RAINBOW.length] ?? '') : '#f8f9fa'),
  },
  bitte: {
    hint: 'bettelnde große Augen, rosa Erröten',
    look: (i, n, t) => on(pick(['#ffdeeb', '#fcc2d7', '#ffdeeb', '#fff0f6'], (Math.floor(Math.abs(i - (n - 1) / 2)) + t) % 4)),
  },
  gelb: marker('#ffe066'),
  rot: marker('#ff8787'),
  gruen: marker('#8ce99a'),
  blau: marker('#74c0fc'),
  lila: marker('#d0a9f5'),
  orange: marker('#ffb866'),
}
