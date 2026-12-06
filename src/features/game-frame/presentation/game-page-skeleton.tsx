import type React from 'react'

import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { findGame } from '../game-registry'

import './game-band.sass'
import './game-page-skeleton.sass'
import './game-tools.sass'
import './play-session.sass'

/** The four tools of `GameTools`, in its order. */
const TOOLS = ['undo', 'hint', 'new-level', 'variant'] as const

/**
 * A game's page while its chunk loads or its puzzle is printed: the band under
 * its name, the board as one block, the tools drawn without their labels.
 */
export const GamePageSkeleton: React.FC<{ gameId: string }> = ({ gameId }) => {
  const translate = useTranslate()
  const game = findGame(gameId)
  if (game === null) return null
  const isGrid = game.variants.some((variant) => variant.gridSize !== undefined)

  return (
    <div
      className='play-session game-page-skeleton'
      style={{ '--chapter': `var(${game.chapterInk})` }}
    >
      <div className='game-band'>
        <span className='band-back'>
          <span className='bone' />
        </span>
        <p className='band-title'>{translate(game.name)}</p>
        <p className='band-rule'>{translate(game.rule)}</p>
        <div className='band-end'>
          <span className='bone' />
        </div>
      </div>
      <div className='stage-wrap'>
        <div className='board-area'>
          <div
            className='board-bone'
            data-fills-height={!isGrid || undefined}
          />
        </div>
      </div>
      <div className='play-panel'>
        <div className='game-tools'>
          {TOOLS.map((tool) => (
            <div className='tool' data-disabled key={tool}>
              <span className='bone tool-icon' />
              <span className='bone tool-label' />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
