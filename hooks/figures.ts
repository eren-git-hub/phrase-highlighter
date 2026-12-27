// Pixel figures that act a phrase out on the top edge of the chat box, right
// above the phrase. `focus` is where the phrase's middle is, in pixels.
export const HEIGHT = 26

type Palette = Record<string, string>
export type Run = { x: number; y: number; width: number; color: string }
export type Figure = { x: number; y: number; runs: readonly Run[] }

// A row's neighboring pixels of one color make one run; a space is clear.
const sprite = (rows: readonly string[], palette: Palette): readonly Run[] =>
  rows.flatMap((row, y) =>
    [...row.matchAll(/(\S)\1*/g)].flatMap(match => {
      const color = palette[match[1] ?? '']

      return color === undefined
        ? []
        : [{ x: match.index, y, width: match[0].length, color }]
    }),
  )

const flipped = (rows: readonly string[]) =>
  rows.map(row => [...row].reverse().join(''))

// A quarter turn to the right.
const turned = (rows: readonly string[]) =>
  [...(rows[0] ?? '')].map((_, x) => rows.map(row => row[x] ?? ' ').reverse().join(''))

const block = (width: number, height: number, color: string): readonly Run[] =>
  Array.from({ length: height }, (_, y) => ({ x: 0, y, width, color }))

const ROBOT = [
  '     c     ',
  '  ccccccc  ',
  ' ccccccccc ',
  ' cwwcccwwc ',
  ' cwkcccwkc ',
  ' ccccccccc ',
  '  ccwwwcc  ',
  ' ddddddddd ',
  'd ddddddd d',
  '  ddddddd  ',
]
const ROCKET = [
  '    rr          ',
  '    rrr         ',
  '   wwwwwwwww    ',
  '  wwwwwwbbwwr   ',
  '  wwwwwwbbwwrrr ',
  '  wwwwwwbbwwr   ',
  '   wwwwwwwww    ',
  '    rrr         ',
  '    rr          ',
]
const FLAME_A = ['       ', '    ooo', '  ooyyy', 'ooyyyyy', '  ooyyy', '    ooo']
const FLAME_B = ['       ', '     oo', '    oyy', '  ooyyy', '    oyy', '     oo']
const BUG_TOP = ['  k      k  ', '   k    k   ', '   gggggg   ', '  gggddggg  ']
const BUG_A = [...BUG_TOP, 'kgdggddggdgk', ' ggggddgggg ', 'kgdggddggdgk', '  gggddggg  ', ' k gggggg k ']
const BUG_B = [...BUG_TOP, ' gdggddggdg ', 'kggggddggggk', ' gdggddggdg ', 'k gggddggg k', '   gggggg   ']
const NET_UP = ['     bbbbb ', '    bw w wb', '    b w w b', '    bw w wb', '     bbbbb ', '     nn    ', '    nn     ', '   nn      ', '  nn       ', ' nn        ', 'nn         ']
const NET_DOWN = ['      bbbbbbb   ', '    bbw w w bb  ', '   b w w w w  b ', 'nnnbw w w w w wb', '   b w w w w w b', '   bw w w w w wb', '   b w w w w w b', '   bw w w w w wb', '   b w w w w w b', '   bbbbbbbbbbbbb']
// The robot with its antenna, brows and mouth down.
const SAD = [
  '      ccc  ', '  ccccccc c', ' cccdcdccc ', ' cdwcccwdc ', ' cwkccckwc ', ' ccccccccc ', '  ccwwwcc  ', '  cwcccwc  ', ' ddddddddd ', 'd ddddddd d', 'd ddddddd d', '  dd   dd  ',
]
const CLOUD = ['     gggg        ', '   gggggggg ggg  ', '  gggggggggggggg ', ' gggggggggggggggg', 'ggggggggggggggggg', ' ddddddddddddddd ']

const BRAIN = [
  '   pppp ppp  ',
  '  pppqppppqp ',
  ' ppqpppqpppp ',
  ' pppppqppqppp',
  ' pqpppppppppp',
  ' ppppqppqpqpp',
  '  pppppppppp ',
  '   ppqpppp   ',
  '       ppp   ',
  '       pp    ',
]

const HEART = [' rr rr ', 'rwrrrrr', 'rrrrrrr', ' rrrrr ', '  rrr  ', '   r   ']

const SHACKLE = ['  sssssss  ', ' ss     ss ', ' ss     ss ', ' ss     ss ', ' ss     ss ', ' ss     ss ']
const LOCK = [
  'yyyyyyyyyyy', 'yYYyyyyyyyy', 'yYyykkkyyyy', 'yyyykkkyyyy', 'yyyyykyyyyy', 'yyyyykyyyyy', 'yyyyyyyyyyy', 'ooooooooooo',
]
const CORNER = ['bbbb', 'b   ', 'b   ', 'b   ']
const CROSS = ['r     r', 'rr   rr', ' rr rr ', '  rrr  ', ' rr rr ', 'rr   rr', 'r     r']
const CHECK = ['       g', '      gg', 'g    gg ', 'gg  gg  ', ' gggg   ', '  gg    ']
const ERASER = ['  pppppp  ', ' pppppppp ', ' pppppppp ', ' wwwwwwww ', ' bbbbbbbb ', ' bbbbbbbb ', ' bbbbbbbb ', ' wwwwwwww ', ' pppppppp ', ' pppppppp ', '  pppppp  ']
const LAPTOP = ['      gggggggg', '     gg      g', '    gg      gg', '    g      gg ', '   gg     gg  ', 'ggggggggggg   ']
const HELMET = ['    yyyy   ', '  yyyyyyy  ', ' yyyyyyyyy ', 'yyyyyyyyyyy']
const HAMMER_UP = ['ssss  ', 'ssssn ', 'ssss n', '     n', '     n', '     n', '     n']
const HAMMER_DOWN = ['      nn', '    nn  ', 'ss n    ', 'sssn    ', 'ssss    ', ' sss    ']
const PAN = ['kk          kk         ', 'kkkkkkkkkkkkkknnnnnnnnn', ' kkkkkkkkkkkk          ', '  kkkkkkkkkk           ']
const EGG = ['   yyyy   ', ' wwyyyyww ', 'wwwwwwwwww']
const EGG_OVER = ['wwwwwwwwww', ' wwyyyyww ', '   yyyy   ']
const ENGINE = [
  'gggggggg             ',
  ' rrrrrr        ggg   ',
  ' rbbbbr   yy    g    ',
  ' rbbbbr   yy    g    ',
  ' rbbbbrrrrrrrrrrrr   ',
  ' rrrrrrRRRRRRRRRRRyy ',
  ' rrrrrrrrrrrrrrrrryy ',
  ' rrrrrrrrrrrrrrrrr   ',
  'dddddddddddddddddddd ',
]
const ENGINE_A = [...ENGINE, '  gggg   ggg   ggg dd', '  gwwg   gwg   gwg  d', '  gggg   ggg   ggg   ']
const ENGINE_B = [...ENGINE, '  gwwg   gwg   gwg dd', '  gggg   ggg   ggg  d', '  gwwg   gwg   gwg   ']
// A wagon loaded with the sign for "go on".
const WAGON = ['ccccccccccccc  ', 'ccwccccwccccc  ', 'ccwwcccwwcccc  ', 'ccwwwccwwwccc  ', 'ccwwcccwwcccc  ', 'ccwccccwccccc  ', 'ccccccccccccc  ', 'ddddddddddddddd']
const WAGON_A = [...WAGON, '  ggg   ggg    ', '  gwg   gwg    ', '  ggg   ggg    ']
const WAGON_B = [...WAGON, '  gwg   gwg    ', '  ggg   ggg    ', '  gwg   gwg    ']
const LOOP = [
  '    bbb  b ', '  bbbbbbbb ', ' bbb   bbb ', ' bb   bbbb ', 'bb         ', 'bb         ', 'bb       bb', ' bb     bb ', ' bbb   bbb ', '  bbbbbbb  ', '    bbb    ',
]
const TURTLE = ['    dddd       ', '  ddgddgdd     ', ' dgddggddgd ll ', ' ddggddggdd lkl', 'dddddddddddllll', '  lll    lll   ']
const TURTLE_A = [...TURTLE, '  ll      ll   ']
const TURTLE_B = [...TURTLE, '   ll    ll    ']
const NOTE = ['  mmmm', '  m  m', '  m  m', ' mm mm', ' mm mm']
const FACE = [
  '   yyyyy   ', ' yyyyyyyyy ', ' yyyyyyyyy ', 'yyyyyyyyyyy', 'yykkyyykkyy', 'yykkyyykkyy', 'yyyyyyyyyyy', 'yykyyyyykyy', ' yykkkkkyy ', ' yyyyyyyyy ', '   yyyyy   ',
]
const PLEADING = [
  '   yyyyy   ', ' yyyyyyyyy ', ' ykyyyyyky ', 'ykkkyyykkky', 'ykwkyyykwky', 'ykkkyyykkky', 'ypkwyyykwpy', 'yyyyyyyyyyy', ' yyyykyyyy ', ' yyykykyyy ', '   yyyyy   ',
]
const SHADES = ['kkkkkkkkkkkkk', ' kwkkk kwkkk ', '  kkk   kkk  ']
const FIRE_A = ['   r   ', '  rr   ', '  rrr r', 'r rorrr', 'rrroorr', 'rrooorr', 'rooyoor', 'roywyor', ' oywyo ']
const FIRE_B = ['    r  ', '   rr  ', 'r rrr  ', 'rrror r', 'rroorrr', 'rrooorr', 'rooyoor', 'royywor', ' oywyo ']
const BRUSH = ['       nn', '      nnn', '     nnn ', '    nnn  ', '   ssn   ', '  sss    ', ' hhs     ', 'hhhh     ', 'hhh      ', 'h        ']
const BULB = [' yyyyy ', 'yywwyyy', 'yywyyyy', 'yyyyyyy', ' yyyyy ', '  yyy  ', '  sss  ', '  sss  ', '   s   ']
const RAYS = ['y           y', ' y         y ', '             ', '             ', 'yy         yy', '             ', '             ', ' y         y ', 'y           y']

const ORANGE = { c: '#ff922b', d: '#e8590c', w: '#ffffff', k: '#171427' }
const FIRE = { r: '#f03e3e', o: '#ff922b', y: '#ffd43b', w: '#fff9db' }
const YELLOW = { y: '#ffd43b', k: '#343a40', w: '#ffffff', p: '#74c0fc' }
const TOOL = { s: '#868e96', n: '#a0692f' }
const RAINBOW = ['#ff6b6b', '#ff922b', '#ffd43b', '#51cf66', '#4dabf7', '#cc5de8']

const shackle = sprite(SHACKLE, { s: '#adb5bd' })
const lock = sprite(LOCK, { y: '#fcc419', Y: '#fff3bf', o: '#e67700', k: '#343a40' })
const corners = [CORNER, turned(CORNER), turned(turned(CORNER)), turned(turned(turned(CORNER)))]
  .map(rows => sprite(rows, { b: '#4dabf7' }))
const cross = sprite(CROSS, { r: '#fa5252' })
const check = sprite(CHECK, { g: '#40c057' })
const eraser = sprite(ERASER, { p: '#f783ac', w: '#dee2e6', b: '#4dabf7' })
const robot = [sprite([...ROBOT, '  dd   dd  '], ORANGE), sprite([...ROBOT.slice(0, 7), 'dddddddddd ', '  ddddddddd', '  ddddddd  ', '  dd   dd  '], ORANGE)]
const helmet = sprite(HELMET, { y: '#fcc419' })
const laptop = sprite(LAPTOP, { g: '#868e96' })
const sad = sprite(SAD, ORANGE)
const cloud = sprite(CLOUD, { g: '#adb5bd', d: '#868e96' })
const mallets = [HAMMER_UP, HAMMER_DOWN].map(rows => sprite(flipped(rows), TOOL))
const ship = sprite(ROCKET, { w: '#ced4da', r: '#ff6b6b', b: '#4dabf7' })
const flames = [FLAME_A, FLAME_B].map(rows => sprite(rows, FIRE))
const beetles = [BUG_A, BUG_B].map(rows => sprite(rows, { g: '#74b816', d: '#3b6d06', k: '#a9e34b' }))
const NET = { b: '#4dabf7', w: '#a5d8ff', n: '#a0692f' }
const netUp = sprite(NET_UP, NET)
const netDown = sprite(NET_DOWN, NET)
const pan = sprite(PAN, { k: '#5c6370', n: '#a0692f' })
const eggs = [EGG, EGG_OVER].map(rows => sprite(rows, { w: '#e9ecef', y: '#fcc419' }))
const METAL = { g: '#868e96', d: '#5c6370', w: '#e9ecef' }
const engine = [ENGINE_A, ENGINE_B].map(rows => sprite(rows, { ...METAL, r: '#fa5252', R: '#ff8787', b: '#a5d8ff', y: '#ffd43b' }))
const wagons = ['#4dabf7', '#ff922b', '#40c057'].map(c =>
  [WAGON_A, WAGON_B].map(rows => sprite(rows, { ...METAL, c, w: '#ffffff' })),
)
const loops = [LOOP, turned(LOOP), turned(turned(LOOP)), turned(turned(turned(LOOP)))]
  .map(rows => sprite(rows, { b: '#4dabf7' }))
const turtles = [TURTLE_A, TURTLE_B].flatMap(rows =>
  [rows, flipped(rows)].map(r => sprite(r, { d: '#2f9e44', g: '#8ce99a', l: '#94d82d', k: '#171427' })),
)
const notes = ['#cc5de8', '#22b8cf'].map(m => sprite(NOTE, { m }))
const face = sprite(FACE, YELLOW)
const pleading = sprite(PLEADING, { ...YELLOW, p: '#ffa8a8' })
const shades = sprite(SHADES, { k: '#4263eb', w: '#d0ebff' })
const fires = [FIRE_A, FIRE_B].map(rows => sprite(rows, FIRE))
const brushes = RAINBOW.map(h => sprite(BRUSH, { ...TOOL, h }))
const brain = sprite(BRAIN, { p: '#f783ac', q: '#c2255c' })
const bulb = sprite(BULB, { y: '#ffd43b', w: '#fff9db', s: '#868e96' })
const rays = sprite(RAYS, { y: '#fcc419' })
const hearts = ['#fa5252', '#f06595'].map(r => sprite(HEART, { r, w: '#ffffff' }))
const paper = RAINBOW.map(color => block(2, 2, color))
const lines = RAINBOW.map((color, i) => block(3 + (i % 3), 1, color))

const GOLDEN = 0.618

const many = <T>(count: number, make: (i: number) => T) =>
  Array.from({ length: count }, (_, i) => make(i))

const mod = (a: number, b: number) => ((a % b) + b) % b

// A jump `height` high over `length` steps, on the ground otherwise.
const jump = (t: number, length: number, height: number) =>
  t < 0 || t >= length ? 0 : Math.round(Math.sin((Math.PI * t) / length) * height)

// There and back again, with the way it is headed.
const stroll = (t: number, room: number) => {
  const at = mod(t, room * 2)

  return at < room ? { x: at, isBack: false } : { x: room * 2 - at, isBack: true }
}

const at = (list: readonly (readonly Run[])[], index: number) => list[mod(index, list.length)] ?? []

// Puts drawings on the ground by their height.
const stand = (x: number, height: number, runs: readonly Run[], lift = 0): Figure => ({ x, y: HEIGHT - height - lift, runs })

// Leaves out what hangs over either end of the chat box.
const within = (width: number, { x, y, runs }: Figure): Figure => ({
  x,
  y,
  runs: runs.flatMap(run => {
    const from = Math.max(run.x, -x)
    const to = Math.min(run.x + run.width, width - x)

    return to > from ? [{ ...run, x: from, width: to - from }] : []
  }),
})

// Sparks flying apart, `age` steps after the bang.
const burst = (x: number, y: number, age: number, colors: readonly string[]) =>
  many(10, i => ({
    x: Math.round(x + Math.cos(i * 0.63) * (2 + age * 2.2)),
    y: Math.round(y + Math.sin(i * 0.63) * (1 + age * 1.8)),
    runs: block(age < 2 ? 2 : 1, age < 2 ? 2 : 1, colors[i % colors.length] ?? ''),
  }))

type Scene = (t: number, width: number, focus: number) => readonly Figure[]

const SCENES: Record<string, Scene> = {
  // The view closes in on a padlock, which snaps shut.
  lockin: (t, _, focus) => {
    const now = t % 56
    const gap = Math.max(0, 16 - now)
    const isShut = now >= 18
    const shake = now >= 18 && now < 23 ? (now % 2) * 2 - 1 : 0
    const x = focus - 5 + shake
    const left = focus - 13 - gap
    const right = focus + 10 + gap

    return [
      stand(x, 14, shackle, isShut ? 0 : now >= 16 ? 2 : 5),
      stand(x, 8, lock),
      { x: left, y: 5, runs: at(corners, 0) },
      { x: right, y: 5, runs: at(corners, 1) },
      { x: right, y: HEIGHT - 5, runs: at(corners, 2) },
      { x: left, y: HEIGHT - 5, runs: at(corners, 3) },
      ...(now >= 18 && now < 26
        ? many(6, i => ({
            x: focus + Math.round(Math.cos(i * 1.05) * (now - 9)),
            y: 14 + Math.round(Math.sin(i * 1.05) * (now - 12)),
            runs: block(1, 1, '#ffd43b'),
          }))
        : []),
    ]
  },
  // An eraser rubs out the crosses and leaves check marks.
  gold: (t, _, focus) => {
    const x = (t % 70) * 2 - 68

    return [
      ...many(6, i => {
        const mark = i * 17 - 46

        return stand(focus + mark, 7, x > mark ? check : cross, x > mark && x < mark + 10 ? 2 : 0)
      }),
      ...(x < 62 ? [stand(focus + x + (t % 2), 11, eraser)] : []),
    ]
  },
  // A robot types away at its laptop, lines of code rising off it.
  claude: (t, _, focus) => [
    ...many(5, i => ({ x: focus + 7 + ((i * 4) % 9), y: HEIGHT - 9 - mod(Math.floor(t / 2) + i * 4, 18), runs: at(lines, i) })),
    stand(focus - 11, 11, at(robot, Math.floor(t / 2))),
    stand(focus + 1, 6, laptop),
  ],
  // A robot in a hard hat hammers up a wall, brick by brick.
  bau: (t, _, focus) => {
    const laid = Math.min(20, Math.floor((t % 104) / 4))

    return [
      stand(focus - 20, 11, at(robot, 0)),
      stand(focus - 20, 14, helmet),
      stand(focus - 7, laid < 20 && t % 4 < 2 ? 14 : 8, at(mallets, laid < 20 && t % 4 < 2 ? 0 : 1)),
      ...many(laid, i => {
        const row = Math.floor(i / 4)

        return stand(focus + 3 + (i % 4) * 7 + (row % 2) * 3, 4 + row * 4, block(6, 3, (i + row) % 3 === 0 ? '#e8590c' : '#d9480f'))
      }),
    ]
  },
  rakete: (t, width) => {
    const x = mod(t * 5, width + 60) - 30

    return [
      ...many(7, i => ({ x: x - 6 - i * 7 - (t % 3), y: 12 + ((i * 5 + t) % 4) - 1, runs: block(Math.max(1, 5 - i), Math.max(1, 4 - Math.floor(i / 2)), i < 2 ? '#ffd43b' : '#adb5bd') })),
      { x, y: 10, runs: at(flames, t) },
      { x: x + 5, y: 9, runs: ship },
    ]
  },
  // Let it cook: an egg is tossed in a pan over the flame.
  koch: (t, _, focus) => {
    const now = t % 30
    const lift = jump(now - 10, 16, 14)

    return [
      ...many(2, i => stand(focus - 9 + i * 6, 5, at([block(4, 2, '#ff922b'), block(3, 3, '#f03e3e')], t + i), -2)),
      stand(focus - 10, 9 - (now >= 8 && now < 10 ? 1 : 0), pan),
      stand(focus - 8, 12, at(eggs, lift > 0 && now < 18 ? 1 : 0), lift),
    ]
  },
  // On and on: a train rolls along the edge, setting out above the phrase.
  weiter: (t, width, focus) => {
    const length = 66
    const x = mod(focus + 10 + t * 3, width + length) - 21
    const turn = Math.floor(t / 2)

    return [
      stand(x, 12, at(engine, turn)),
      // The wagons rattle one after another.
      ...wagons.map((wagon, i) => stand(x - 15 * (i + 1), 11, at(wagon, turn + i), (t + i * 2) % 6 === 0 ? 1 : 0)),
    ].map(figure => within(width, figure))
  },
  // Once more: a repeat arrow rolls to and fro.
  nochmal: (t, _, focus) => {
    const { x, isBack } = stroll(t * 2, 50)

    return [stand(focus - 30 + x, 11, at(loops, (isBack ? -1 : 1) * Math.floor(x / 6)))]
  },
  // The robot runs after a bug with a net, and gets it.
  bug: (t, width, focus) => {
    const now = t % 74
    const run = Math.min(now, 40) * 2
    const x = focus - 24 + run
    const isCaught = now > 40
    const hop = isCaught ? jump((now - 43) % 9, 7, 5) : 0

    return [
      stand(x, 11, at(robot, isCaught ? 0 : Math.floor(t / 2)), now > 43 ? hop : 0),
      stand(isCaught ? x + 18 : x + 24 + Math.round(Math.sin(now / 3) * 4), 9, at(beetles, now), isCaught ? 0 : jump(now % 10, 5, 3)),
      isCaught ? stand(x + 12, 10, netDown) : stand(x + 9, 15, netUp, now % 4 < 2 ? 1 : 0),
      ...(isCaught && now < 47 ? burst(x + 23, HEIGHT - 8, now - 40, ['#ffd43b', '#ffffff']) : []),
    ].map(figure => within(width, figure))
  },
  // A sad robot in its own little rain.
  traurig: (t, _, focus) => {
    const drift = Math.round(Math.sin(t / 9) * 2)
    const puddle = Math.min(25, 7 + Math.floor(t / 5) * 2)
    // Two tears, each from an eye down the cheek to the ground.
    const tear = t % 14

    return [
      stand(focus - Math.floor(puddle / 2), 1, block(puddle, 1, '#4dabf7')),
      stand(focus - 5, 12, sad, t % 20 < 3 ? -1 : 0),
      ...many(8, i => {
        const x = [-8, -5, -3, -1, 1, 3, 6, 8][i] ?? 0
        // The robot's head keeps the middle drops off its feet.
        const fall = Math.abs(x) > 5 ? 18 : 7

        return { x: focus + x + drift, y: 6 + ((t * 2 + i * 5) % fall), runs: block(1, 2, '#74c0fc') }
      }),
      ...(tear < 11 ? [-5, 4].map(x => ({ x: focus + x, y: HEIGHT - 8 + Math.floor(tear * 0.6), runs: block(2, 2, '#4dabf7') })) : []),
      { x: focus - 8 + drift, y: 0, runs: cloud },
    ]
  },
  // Dot, dot, dot, and the bulb goes on.
  hirn: (t, _, focus) => {
    const now = t % 64

    return [
      stand(focus - 16, 10, brain, Math.floor(t / 4) % 2),
      ...(now < 34
        ? many(Math.min(3, Math.floor(now / 9)), i => ({ x: focus + 2 + i * 5, y: 12 - i * 2, runs: block(3, 3, '#b197fc') }))
        : [{ x: focus + 4, y: 7, runs: bulb }, ...(t % 8 < 5 ? [{ x: focus + 1, y: 6, runs: rays }] : [])]),
    ]
  },
  // No rush: a turtle.
  ruhe: (t, _, focus) => {
    const { x, isBack } = stroll(Math.floor(t / 3), 40)

    return [stand(focus - 28 + x, 7, at(turtles, (Math.floor(t / 6) % 2) * 2 + (isBack ? 1 : 0)))]
  },
  // The level bars of a song, with notes floating off.
  vibe: (t, _, focus) => [
    ...many(9, i => {
      const level = 3 + Math.round(6 + 6 * Math.sin(t / 2.2 + i * 1.7) * Math.cos(t / 5 + i))

      return stand(focus - 18 + i * 4, level, block(3, level, RAINBOW[i % 6] ?? ''))
    }),
    ...many(4, i => ({
      x: focus + (i % 2 === 0 ? -30 - i * 2 : 22 + i * 2) + Math.round(Math.sin(t / 4 + i) * 2),
      y: HEIGHT - mod(Math.floor(t / 2) + i * 8, HEIGHT + 5),
      runs: at(notes, i),
    })),
  ],
  // The shades come down.
  cool: (t, _, focus) => {
    const now = t % 60
    const y = Math.min(HEIGHT - 8, now - 4)

    return [stand(focus - 5, 11, face), ...(now > 2 ? [{ x: focus - 6, y, runs: shades }] : [])]
  },
  feuer: (t, _, focus) =>
    many(7, i => stand(focus - 28 + i * 8, 9, at(fires, Math.floor(t / 2) + i), -mod(Math.floor(t / 2) * 3 + i * 5, 4))),
  // A brush paints a rainbow along the edge.
  malen: (t, _, focus) => {
    const length = Math.min(90, (t % 64) * 2)

    return [
      { x: focus - 45, y: HEIGHT - 6, runs: length > 0 ? RAINBOW.map((color, y) => ({ x: 0, y, width: length, color })) : [] },
      { x: focus - 45 + length - 1, y: HEIGHT - 11 - (t % 4 < 2 ? 2 : 0), runs: at(brushes, Math.floor(t / 3)) },
    ]
  },
  party: (t, width) =>
    many(40, i => ({
      x: Math.floor(((i * GOLDEN + 0.07) % 1) * (width - 2)) + Math.round(Math.sin(t / 4 + i) * 2),
      y: mod(Math.floor((t * (3 + (i % 3))) / 4) + i * 7, HEIGHT + 4) - 3,
      runs: at(paper, i),
    })),
  // Big eyes, and a little bounce.
  bitte: (t, _, focus) => [stand(focus - 5, 11, pleading, jump(t % 24, 6, 3) + jump((t % 24) - 6, 6, 3))],
  liebe: (t, _, focus) =>
    many(9, i => ({
      x: focus - 38 + ((i * 29) % 72) + Math.round(Math.sin(t / 5 + i) * 2),
      y: HEIGHT - mod(Math.floor((t * (2 + (i % 3))) / 3) + i * 9, HEIGHT + 7),
      runs: at(hearts, i),
    })),
}

export const hasScene = (effect: string) => Object.hasOwn(SCENES, effect)

// The widest scene reaches this far to either side of the phrase.
const MARGIN = 26

export const frame = (effect: string, t: number, width: number, focus: number) =>
  SCENES[effect]?.(t, width, Math.round(Math.min(Math.max(focus, MARGIN), width - MARGIN))) ?? []
