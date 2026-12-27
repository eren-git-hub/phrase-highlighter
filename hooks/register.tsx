import { atom, read, update } from 'claude-code'
import type { EngineInterface, PromptDecoration, Register } from 'claude-code'

import { EFFECTS } from './effects'
import { hasScene } from './figures'
import { BUILT_IN } from './phrases'
import { focusOf } from './place'
import type { Playing } from '../types'

type Phrases = Record<string, string>
type Hit = { start: number; end: number; effect: string }
type Matcher = { phrases: Phrases; pattern: RegExp | undefined }

const KEY = 'phrases'
// Stored for a built-in phrase the person took off the list.
const OFF = 'aus'
const DEFAULT_EFFECT = 'party'
// The app drops the whole list past 500 runs.
const MAX_RUNS = 450
// The stage: wider than the chat box ever is, tall enough for the figures, and
// a row down into the box, whose edge the figures then find and stand on.
const MAX_COLUMNS = 140
const STAGE_ROWS = 6

const NOBODY: Playing = { effect: '', focus: 0 }
const stage = atom({ plugin: 'phrase-highlighter', key: 'stage' } as const, NOBODY)

const fold = (text: string) =>
  text.trim().replace(/\s+/g, ' ').replace(/[’`´]/g, "'").toLowerCase()

const effectName = (word: string) => {
  const name = word.toLowerCase().replace('ü', 'ue')

  return Object.hasOwn(EFFECTS, name) ? name : undefined
}

const WORD = '[\\p{L}\\p{N}_]'
const STARTS_WORD = new RegExp(`^${WORD}`, 'u')
const ENDS_WORD = new RegExp(`${WORD}$`, 'u')

// A phrase matches whole words only, any run of whitespace between them.
const toSource = (phrase: string) => {
  const body = phrase
    .replace(/[\\^$.*+?()[\]{}|/]/g, '\\$&')
    .replace(/'/g, "['’`´]")
    .replace(/ /g, '\\s+')

  return (
    (STARTS_WORD.test(phrase) ? `(?<!${WORD})` : '') +
    body +
    (ENDS_WORD.test(phrase) ? `(?!${WORD})` : '')
  )
}

const toMatcher = (stored: Phrases): Matcher => {
  const phrases = Object.fromEntries(
    Object.entries({ ...BUILT_IN, ...stored }).filter(([, name]) => name !== OFF),
  )
  // Longest first, so "mach keine fehler" wins over "fehler".
  const list = Object.keys(phrases).sort((a, b) => b.length - a.length)

  return {
    phrases,
    pattern:
      list.length > 0
        ? new RegExp(list.map(toSource).join('|'), 'giu')
        : undefined,
  }
}

const findHits = (text: string, { phrases, pattern }: Matcher): Hit[] =>
  pattern === undefined
    ? []
    : [...text.matchAll(pattern)].map(match => ({
        start: match.index,
        end: match.index + match[0].length,
        effect: phrases[fold(match[0])] ?? DEFAULT_EFFECT,
      }))

// Characters made of several code units take one run, never a split one.
const IS_COMPOUND = /[\p{M}\u200d\ufe0f\u{10000}-\u{10ffff}]/u

// One run a letter, each drawn as its effect looks at step `t`.
const paint = (text: string, hits: readonly Hit[], t: number) => {
  const runs: PromptDecoration[] = []

  for (const { start, end, effect } of hits) {
    const length = end - start
    const step = IS_COMPOUND.test(text.slice(start, end)) ? length : 1

    if (runs.length + length / step > MAX_RUNS) break

    for (let i = 0; i < length; i += step) {
      runs.push({
        ...EFFECTS[effect]?.look(i, length, t),
        start: start + i,
        end: start + i + step,
      })
    }
  }

  return runs
}

// Kept here so typing never waits on the store.
let cached: Matcher | undefined
let step = 0
let shown: Playing | undefined

const loadStored = async ($: EngineInterface): Promise<Phrases> => {
  const stored = await $.store.get(KEY)

  return stored !== null && typeof stored === 'object' && !Array.isArray(stored)
    ? (stored as Phrases)
    : {}
}

// The last phrase that has figures brings them out, right above itself.
const sceneOf = (text: string, hits: readonly Hit[]): Playing => {
  const hit = hits.findLast(({ effect }) => hasScene(effect))

  return hit === undefined
    ? NOBODY
    : { effect: hit.effect, focus: focusOf(text, hit.start, hit.end) }
}

const play = async ($: EngineInterface, next: Playing) => {
  if (next.effect === shown?.effect && next.focus === shown.focus) return

  shown = next
  await update($, stage, () => next)
}

const HELP = [
  '/highlight <Phrase>: eigene Phrase hinzufügen',
  '/highlight <Effekt>: <Phrase>: mit einem bestimmten Effekt',
  '/highlight weg <Phrase>: Phrase entfernen',
  'Effekte:',
  ...Object.entries(EFFECTS).map(([name, { hint }]) => `- **${name}**: ${hint}`),
].join('\n')

const describe = (phrases: Phrases) =>
  Object.keys(EFFECTS)
    .map(name => ({
      name,
      list: Object.keys(phrases).filter(p => phrases[p] === name),
    }))
    .filter(({ list }) => list.length > 0)
    .map(({ name, list }) => `- **${name}**: ${list.join(', ')}`)
    .join('\n') || 'Keine Phrasen aktiv.'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'highlight',
      description: 'Animierte Phrasen in der Chatbox verwalten',
      argumentHint: '[Effekt:] <Phrase> | weg <Phrase>',
      immediate: true,
    })
    cached = toMatcher(await loadStored($))

    return next(e)
  })

  on('prompt.edit', async ($, e, next) => {
    const box = await next(e)
    cached ??= toMatcher(await loadStored($))
    const hits = findHits(box.text, cached)
    step += 1
    await play($, sceneOf(box.text, hits))

    return hits.length > 0
      ? {
          ...box,
          decorations: [
            ...(box.decorations ?? []),
            ...paint(box.text, hits, step),
          ],
        }
      : box
  })

  // Undo, history and fills carry no edit: handle those here.
  on('prompt.change', async ($, e, next) => {
    const result = await next(e)
    cached ??= toMatcher(await loadStored($))
    const hits = findHits(e.text, cached)
    await play($, sceneOf(e.text, hits))

    if (hits.length > 0) {
      await $.prompt.paint({
        text: e.text,
        decorations: paint(e.text, hits, step),
      })
    }

    return result
  })

  on('prompt.submit', async ($, e, next) => {
    await play($, NOBODY)

    return next(e)
  })

  // An empty cell takes no room; the stage floats from it over the chat box.
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    const { effect, focus } = await read($, stage)
    const columns = Math.min(MAX_COLUMNS, Math.floor(e.props.floatColumns))

    if (e.surface !== 'desktop' || effect === '' || columns < 26) {
      return next(e)
    }

    const { Box, Client } = $.ui.resolve(e)

    return (
      <Box width={0}>
        <Box
          position="absolute"
          anchor="above"
          bottom={-1}
          right={0}
          width={columns}
          height={STAGE_ROWS}
        >
          <Client
            key="critters"
            module="./critters.tsx"
            props={{ effect, focus }}
            width={columns}
            height={STAGE_ROWS}
          />
        </Box>
      </Box>
    )
  })

  on('command.run', { command: 'highlight' }, async ($, e) => {
    // The command itself was typed in the box and may have brought figures out.
    await play($, NOBODY)
    const args = e.args.trim()
    // Fresh from the store: another session may have changed the list.
    const stored = await loadStored($)
    cached = toMatcher(stored)

    if (args === '') return { text: `${describe(cached.phrases)}\n\n${HELP}` }

    const save = async (phrases: Phrases) => {
      cached = toMatcher(phrases)
      await $.store.set(KEY, phrases)
    }
    const removal = /^weg\s+(.+)$/isu.exec(args)?.[1]

    if (removal !== undefined) {
      const phrase = fold(removal)

      if (!Object.hasOwn(cached.phrases, phrase)) {
        return { text: `"${phrase}" ist nicht in der Liste.` }
      }

      const rest = Object.fromEntries(
        Object.entries(stored).filter(([p]) => p !== phrase),
      )
      await save(
        Object.hasOwn(BUILT_IN, phrase) ? { ...rest, [phrase]: OFF } : rest,
      )

      return { text: `"${phrase}" entfernt.` }
    }

    const [, word = '', rest = ''] = /^(\p{L}+)\s*:\s*(.+)$/su.exec(args) ?? []
    const named = effectName(word)
    const phrase = fold(named === undefined ? args : rest)
    const effect = named ?? DEFAULT_EFFECT
    await save({ ...stored, [phrase]: effect })

    return { text: `"${phrase}" spielt jetzt den Effekt ${effect}.` }
  })
}
