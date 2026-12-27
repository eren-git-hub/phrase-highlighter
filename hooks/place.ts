// Where a phrase stands in the chat box. The app does not tell, so this adds up
// letter widths of its font, in points.
const WIDE = /[mwMW@%]/
const NARROW = /[ijltfrI.,;:!'’|()[\] ]/
const CAPITAL = /[A-ZÄÖÜ]/

const widthOf = (text: string) =>
  [...text].reduce(
    (sum, c) => sum + (WIDE.test(c) ? 12 : NARROW.test(c) ? 4.4 : CAPITAL.test(c) ? 9.4 : 7.9),
    0,
  )

// A draft of one line starts beside the + button, a taller one at the edge.
const ONE_LINE = { left: 44, room: 590 }
const TALL = { left: 16, room: 690 }
const POINTS_A_PIXEL = 2.87

// The phrase's middle, in figure pixels from the box's left edge.
export const focusOf = (text: string, start: number, end: number) => {
  const isTall = text.includes('\n') || widthOf(text) > ONE_LINE.room
  const { left, room } = isTall ? TALL : ONE_LINE
  const line = text.lastIndexOf('\n', start - 1) + 1
  const before = widthOf(text.slice(line, start)) % room
  const middle = left + before + widthOf(text.slice(start, end)) / 2

  return Math.round(middle / POINTS_A_PIXEL)
}
