import type React from 'react'

import { TextBone } from '@/presentation/components/text-bone'
import { formatClockTime } from '@/presentation/format/clock-time'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { findGame } from '../game-registry'
import { Travelling } from './travelling'

import './game-band.sass'
import './game-clock.sass'
import './game-score.sass'
import './game-page-skeleton.sass'
import './game-tools.sass'
import './hint-note.sass'
import './play-session.sass'

/**
 * A game's page while its chunk loads or its puzzle is printed: the band under
 * its name with the score's and the clock's places, the board as its game
 * draws it, the tools. A game's own options come with its chunk, so the last
 * tool keeps its icon alone, its label unknown yet.
 */
export const GamePageSkeleton: React.FC<{ gameId: string }> = ({ gameId }) => {
  const translate = useTranslate()
  const game = findGame(gameId)
  if (game === null) return null
  const labels = [
    'frame.tools.undo',
    'frame.tools.hint',
    game.newLevelLabel ?? 'frame.tools.newLevel'
  ] as const

  return (
    <div
      className='play-session game-page-skeleton'
      style={{ '--chapter': `var(${game.chapterInk})` }}
    >
      <Travelling gameId={gameId} part='cover'>
        <div className='game-band'>
          <span className='band-back'>
            <span className='bone icon-bone' />
            <span className='band-back-label'>
              <TextBone>{translate('common.games')}</TextBone>
            </span>
          </span>
          <Travelling gameId={gameId} part='name'>
            <p className='band-title'>{translate(game.name)}</p>
          </Travelling>
          <p className='band-rule'>{translate(game.rule)}</p>
          <div className='band-end'>
            {game.keepsScore && (
              <p className='game-score'>
                <span className='score-label'>
                  {translate('frame.score.label')}{' '}
                </span>
                <span className='score-face'>
                  <TextBone>
                    {translate('frame.score.points', { points: 0 })}
                  </TextBone>
                </span>
                <span className='score-unit'>
                  <TextBone>{translate('frame.score.unit')}</TextBone>
                </span>
              </p>
            )}
            <div className='game-clock'>
              <span className='clock-label'>{translate('frame.clock')}</span>
              <span className='clock-face'>
                <TextBone>{formatClockTime(0)}</TextBone>
              </span>
              <span className='clock-toggle'>
                <span className='bone icon-bone' />
              </span>
            </div>
          </div>
        </div>
      </Travelling>
      <div className='stage-wrap'>
        <div className='board-area'>
          {game.BoardSkeleton === undefined ? (
            <div className='board-bone' data-fills-height />
          ) : (
            <game.BoardSkeleton />
          )}
        </div>
        <div className='hint-note-slot' />
      </div>
      <div className='play-panel'>
        <div className='game-tools'>
          {labels.map((label) => (
            <div className='tool' data-disabled key={label}>
              <span className='bone tool-icon' />
              <TextBone>{translate(label)}</TextBone>
            </div>
          ))}
          <div className='tool' data-disabled>
            <span className='bone tool-icon' />
          </div>
        </div>
      </div>
    </div>
  )
}
