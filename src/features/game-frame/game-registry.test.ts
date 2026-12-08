import { describe, expect, it } from 'vitest'

import { colorDotsEngine } from '@/features/color-dots/engine/color-dots-engine'
import { pipesEngine } from '@/features/pipes/engine/pipes-engine'
import { solitaireEngine } from '@/features/solitaire/engine/solitaire-engine'
import { starsEngine } from '@/features/stars/engine/stars-engine'

import { GAMES, type GameId } from './game-registry'

const keepsScoreByEngine: Record<GameId, boolean> = {
  'color-dots': colorDotsEngine.scoring !== undefined,
  pipes: pipesEngine.scoring !== undefined,
  solitaire: solitaireEngine.scoring !== undefined,
  stars: starsEngine.scoring !== undefined
}

describe('game registry', () => {
  it.each(GAMES)('[registry] $id starts on a variant it offers', (game) => {
    const offered = game.variants.map((variant) => variant.id)
    expect(offered, `${game.id} default`).toContain(game.defaultVariantId)
  })

  it.each(GAMES)(
    '[registry] $id says it keeps points as its engine does',
    (game) => {
      expect(game.keepsScore).toBe(keepsScoreByEngine[game.id])
    }
  )
})
