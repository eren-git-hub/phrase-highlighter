import type { ClientSurface } from 'claude-code'

import { frame, HEIGHT } from './figures'

// One pixel in cells: a square of 2.9 points in the app's 7.2 by 16.3 cell.
const PIXEL = { columns: 0.4, rows: 0.176 }
const TICK_MS = 90
// The frame shown to someone who asked for less motion.
const STILL = 26

// Where the chat box lies in the region. The surface tells it as the shape
// that cuts the region's foot; until it does, the usual place.
const chatBoxOf = ({ beneath, columns, rows }: ClientSurface<number>) => {
  const [box] = beneath
    .filter(b => b.kind === 'interface' && b.y > rows / 2 && b.columns > 24)
    .sort((a, b) => b.columns - a.columns)

  if (box !== undefined) return box

  const width = Math.min(columns - 2, 100)

  return { x: columns - 1.3 - width, y: rows - 1, columns: width }
}

export default function Critters(
  { effect, focus }: { effect: string; focus: number },
  surface: ClientSurface<number>,
) {
  const { Box } = surface.elements

  if (surface.state === undefined) {
    surface.setState(0)
    surface.every(TICK_MS, () => {
      if (surface.isWindowFocused && !surface.isMotionReduced) {
        surface.setState((surface.state ?? 0) + 1)
      }
    })
  }

  // Not laid out yet: the next call has the size.
  if (surface.columns < 26) return <Box />

  const t = surface.isMotionReduced ? STILL : (surface.state ?? 0)
  const box = chatBoxOf(surface)
  const width = Math.floor(box.columns / PIXEL.columns)
  const top = box.y - HEIGHT * PIXEL.rows

  return (
    <Box position="relative" width="100%" height="100%">
      {frame(effect, t, width, focus).map(({ x, y, runs }) => (
        <Box
          position="absolute"
          left={box.x + x * PIXEL.columns}
          top={top + y * PIXEL.rows}
        >
          {runs.map(run => (
            <Box
              position="absolute"
              left={run.x * PIXEL.columns}
              top={run.y * PIXEL.rows}
              width={run.width * PIXEL.columns}
              height={PIXEL.rows}
              backgroundColor={run.color}
            />
          ))}
        </Box>
      ))}
    </Box>
  )
}
