import { expect, mock, test } from 'claude-code/testing'

const type = (text: string) => ({
  origin: { kind: 'composer' as const }, text: '', cursor: 0, start: 0, end: 0, inputText: text,
})
const PHRASES = [
  'lock in', 'lock ein', 'krasser', 'geiler', 'push', 'no mistakes', 'claude', 'mach das', "let's go", 'let him cook', 'weiter', 'nochmal', 'fix it',
  'ultrathink', 'lass dir zeit', 'vibe', 'cool', 'krass', 'make it pop', 'geschafft', 'bitte', 'danke',
  'fix das', 'scheiße', 'arsch', 'schlecht',
]

const CELL = {
  plugin: 'phrase-highlighter',
  component: 'BesidePrompt',
  requestId: 'site:beside-prompt',
  surface: 'desktop',
  props: { maxColumns: 10, floatRows: 14, floatColumns: 100, isWorking: false, view: {} },
} as const

const setUp = (on: any) => {
  mock.store(on)
  on('prompt.submit', (_: unknown, e: any) => ({ text: e.text }))
  on('prompt.edit', (_: unknown, e: any) => ({ text: e.inputText, cursor: e.inputText.length }))
}
// Neighboring letters joined back into the phrases they came from.
const marked = async ($: any, text: string) => {
  const { decorations = [] } = await $.prompt.edit(type(text))
  const spans: [number, number][] = []
  for (const { start, end } of decorations) {
    const last = spans.at(-1)
    if (last !== undefined && last[1] === start) last[1] = end
    else spans.push([start, end])
  }
  return spans.map(([a, b]) => text.slice(a, b))
}

test('marks the phrases the person named, whatever their case', async ($, on) => {
  setUp(on)
  expect(await marked($, 'Claude, mach das und MAKE NO MISTAKES! weiter')).toEqual(['Claude', 'mach das', 'MAKE NO MISTAKES', 'weiter'])
  expect(await marked($, 'mache keine  fehler')).toEqual(['mache keine  fehler'])
  expect(await marked($, 'let’s go')).toEqual(['let’s go'])
})

test('leaves parts of words and plain text unmarked', async ($, on) => {
  setUp(on)
  expect(await marked($, 'weiterhin lose Claudette prefix')).toEqual([])
})

test('every animated effect moves on as the person types', async ($, on) => {
  setUp(on)
  for (const text of [...PHRASES]) {
    const frames = new Set<string>()
    for (let key = 0; key < 24; key += 1) {
      const { decorations } = await ($ as any).prompt.edit(type(text))
      expect(decorations.length).toBe(text.length)
      expect(decorations.every((d: any) => /^#[0-9a-f]{6}$/.test(d.backgroundColor))).toBe(true)
      frames.add(JSON.stringify(decorations))
    }
    expect(frames.size > 3).toBe(true)
  }
})

test('a long draft stays under the limit of the app', async ($, on) => {
  setUp(on)
  const box = await ($ as any).prompt.edit(type('make no mistakes '.repeat(80)))
  expect(box.decorations.length <= 500).toBe(true)
  expect(box.decorations.length > 300).toBe(true)
})

test('the command adds, changes and removes phrases', async ($, on) => {
  setUp(on)
  const run = (args: string) => $.command.run({ command: 'highlight', args } as any)
  await run('gold: C++ (neu)')
  expect(await marked($, 'mit c++ (neu) bauen')).toEqual(['c++ (neu)'])
  await run('weg C++ (neu)')
  expect(await marked($, 'mit c++ (neu) bauen')).toEqual([])
  await run('weg claude')
  expect(await marked($, 'claude')).toEqual([])
  await run('claude')
  expect(await marked($, 'claude')).toEqual(['claude'])
})

test('each effect brings moving figures out and sending ends them', async ($, on) => {
  setUp(on)
  for (const text of [...PHRASES]) {
    await ($ as any).prompt.edit(type(text))
    const ui = await $.ui.mount(CELL as any)
    await ui.resize({ columns: 105, rows: 6 })
    const drawn = async () => JSON.stringify((await ui.findAll({ type: 'Box', in: 'critters' })).map((b: any) => b.props))
    const seen = new Set<string>()
    for (let i = 0; i < 12; i += 1) {
      const now = await drawn()
      expect(now.length > 500).toBe(true)
      seen.add(now)
      await ui.advance(90)
    }
    expect(seen.size > 2).toBe(true)
    await ui.setMotionReduced(true)
    const still = await drawn()
    await ui.advance(900)
    expect(await drawn()).toBe(still)
    await ui.unmount()
  }
  await ($ as any).prompt.submit({ text: 'danke', origin: { kind: 'composer' } })
  const ui = await $.ui.mount(CELL as any)
  expect(await ui.find({ key: 'critters' })).toBeUndefined()
  await ui.unmount()
})

test('the figures stand on the edge the app reports, above the phrase', async ($, on) => {
  setUp(on)
  const lockAt = async (text: string, box: { x: number; y: number; columns: number }) => {
    await ($ as any).prompt.edit(type(text))
    const ui = await $.ui.mount(CELL as any)
    await ui.resize({ columns: 105, rows: 6 })
    await ui.setBeneath([{ ...box, rows: 1, kind: 'interface' }])
    const tops = (await ui.findAll({ type: 'Box', in: 'critters' })).map((b: any) => b.props)
    const gold = tops.findIndex((q: any) => q.backgroundColor === '#fcc419')
    const figure = tops.slice(0, gold).findLast((q: any) => q.backgroundColor === undefined)
    await ui.unmount()
    return figure
  }
  const near = await lockAt('lock in', { x: 3, y: 5, columns: 100 })
  // The padlock's body is 8 pixels tall.
  expect(Math.abs(near.top - (5 - 8 * 0.176)) < 0.001).toBe(true)
  const far = await lockAt('hallo und guten tag, lock in', { x: 3, y: 5, columns: 100 })
  expect(far.left > near.left + 10).toBe(true)
  const lower = await lockAt('lock in', { x: 3, y: 5.4, columns: 100 })
  expect(Math.abs(lower.top - (5.4 - 8 * 0.176)) < 0.001).toBe(true)
})
