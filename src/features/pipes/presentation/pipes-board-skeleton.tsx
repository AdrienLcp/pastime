import type React from 'react'

import { TextBone } from '@/presentation/components/text-bone'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { DIRECTION_KEYS, FIRST_DIRECTION } from './turn-direction-words'

import './pipes-board.sass'
import './pipes-board-skeleton.sass'

/**
 * The sheet as one block, and under it the turn press in its words; the water
 * count waits for the level, its line kept by the press beside it.
 */
export const PipesBoardSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <div className='pipes-board'>
      <div className='stage'>
        <div className='sheet'>
          <span className='sheet-bone' />
        </div>
      </div>
      <div className='status-line'>
        <p className='water-count' />
        <span className='pressable bare direction' data-disabled>
          <span className='bone' />
          <TextBone>{translate(DIRECTION_KEYS[FIRST_DIRECTION])}</TextBone>
        </span>
      </div>
    </div>
  )
}
