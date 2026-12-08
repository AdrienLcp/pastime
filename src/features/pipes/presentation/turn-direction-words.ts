import type { TurnDirection } from './use-tile-gestures'

/** The way a tap turns a tile when the board opens. */
export const FIRST_DIRECTION: TurnDirection = 'clockwise'

/** The turn press's words, read by the board and by its skeleton alike. */
export const DIRECTION_KEYS = {
  back: 'games.pipes.direction.back',
  clockwise: 'games.pipes.direction.clockwise'
} as const satisfies Record<TurnDirection, string>
