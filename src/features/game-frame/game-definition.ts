import type React from 'react'

import type { PlainTranslationKey } from '@/presentation/i18n/translation'

import type { SealedGameModule } from './game-module'

/** A size or a difficulty: what a level is generated for. */
export type GameVariant = {
  readonly id: string
  readonly label: PlainTranslationKey
  /** What sets it apart, in a sentence, when its label alone does not say. */
  readonly note?: PlainTranslationKey
  /** A grid's side, for its empty grid to be shown while it is chosen. */
  readonly gridSize?: number
}

/**
 * What the hub and the frame know about a game before its chunk loads: enough
 * to print its cover and its header band.
 */
export type GameDefinition = {
  readonly id: string
  readonly name: PlainTranslationKey
  /** The rule in one sentence, printed on the chapter's cover. */
  readonly rule: PlainTranslationKey
  /** The chapter's process ink, a token from `_tokens.sass`. */
  readonly chapterInk: `--chapter-${string}`
  /** What the variants differ by, heading their choice: a size, a deal. */
  readonly variantChoice: PlainTranslationKey
  /** In the order they are offered: smallest or easiest first. */
  readonly variants: readonly [GameVariant, ...GameVariant[]]
  /**
   * Where a player who has never played the game starts: one of `variants`,
   * neither the easiest nor the hardest.
   */
  readonly defaultVariantId: string
  /** The tool that drops the level for a new one, when « new game » does not name it: a deal. */
  readonly newLevelLabel?: PlainTranslationKey
  /** Whether the win screen prints the moves: a card game's, not a grid's. */
  readonly countsMoves: boolean
  /** Whether the band prints points beside the clock: its engine keeps a score. */
  readonly keepsScore: boolean
  /**
   * The board's shape while its chunk loads, in the board's own classes; a
   * board that takes the height the page leaves it is drawn as one block.
   */
  readonly BoardSkeleton?: React.FC
  /** The chapter's mark, on its cover. */
  readonly Glyph: React.FC
  readonly load: () => Promise<SealedGameModule>
}
