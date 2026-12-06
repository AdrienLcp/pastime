import type React from 'react'

import { GAMES } from '@/features/game-frame/game-registry'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './chapter-covers.sass'
import './hub-page.sass'
import './hub-page-skeleton.sass'
import './masthead.sass'

/** The front page while its chunk loads: the masthead and every cover, by name. */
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
        {GAMES.map((game) => (
          <li key={game.id}>
            <div
              className='chapter-cover'
              style={{ '--chapter': `var(${game.chapterInk})` }}
            >
              <span className='cover-title'>{translate(game.name)}</span>
              <span className='cover-rule'>
                <span className='bone' />
                <span className='bone' />
              </span>
              <span className='cover-glyph'>
                <span className='bone' />
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
