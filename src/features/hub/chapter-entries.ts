import { GAMES } from '@/features/game-frame/game-registry'
import { readPlayRecordOrEmpty } from '@/features/game-frame/game-storage'
import { gameRecordOf, solvedCountOf } from '@/features/game-frame/play-record'

import type { ChapterEntry } from './chapter-covers'

const bestTimeOf = (
  variants: Record<string, { bestMs: number | null }>
): number | null =>
  Object.values(variants).reduce<number | null>(
    (best, { bestMs }) =>
      bestMs === null ? best : best === null ? bestMs : Math.min(best, bestMs),
    null
  )

/** Every game's cover as the device's record prints it: read by the page and its skeleton alike. */
export const readChapters = (): ChapterEntry[] => {
  const record = readPlayRecordOrEmpty()
  return GAMES.map((game) => ({
    bestMs: bestTimeOf(gameRecordOf(record, game.id).variants),
    game,
    solved: solvedCountOf(record, game.id)
  }))
}
