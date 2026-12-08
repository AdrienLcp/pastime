import type React from 'react'

import { Travelling } from '@/features/game-frame/presentation/travelling'
import { TextBone } from '@/presentation/components/text-bone'
import { formatClockTime } from '@/presentation/format/clock-time'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { readChapters } from './chapter-entries'

import './chapter-covers.sass'
import './hub-page.sass'
import './hub-page-skeleton.sass'
import './masthead.sass'

/**
 * The front page while its chunk loads: the masthead and every cover, by
 * name, its rule and its record laid as bones in their own words.
 */
export const HubPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <div className='hub-page hub-page-skeleton'>
      <div className='masthead'>
        <div className='masthead-top'>
          <div className='ink-bar'>
            <i className='ink pipes' />
            <i className='ink solitaire' />
            <i className='ink stars' />
            <i className='ink color-dots' />
            <i className='ink key' />
          </div>
          <span className='settings-link'>
            <span className='bone' />
          </span>
        </div>
        <p className='masthead-title'>{translate('app.name')}</p>
        <div className='masthead-rule' />
      </div>
      <ul className='chapter-covers'>
        {readChapters().map(({ bestMs, game, solved }) => (
          <li key={game.id}>
            <Travelling gameId={game.id} part='cover'>
              <div
                className='chapter-cover'
                style={{ '--chapter': `var(${game.chapterInk})` }}
              >
                <Travelling gameId={game.id} part='name'>
                  <span className='cover-title'>{translate(game.name)}</span>
                </Travelling>
                <span className='cover-rule'>
                  <TextBone>{translate(game.rule)}</TextBone>
                </span>
                {bestMs !== null && (
                  <span className='cover-meta'>
                    <TextBone>
                      {translate('hub.coverMeta', {
                        best: formatClockTime(bestMs),
                        count: solved
                      })}
                    </TextBone>
                  </span>
                )}
                <span className='cover-glyph'>
                  <span className='bone' />
                </span>
              </div>
            </Travelling>
          </li>
        ))}
      </ul>
    </div>
  )
}
