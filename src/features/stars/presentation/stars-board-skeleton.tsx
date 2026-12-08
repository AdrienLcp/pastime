import type React from 'react'

import './stars-board.sass'

/**
 * The sheet as one block; the pencil note and the star count wait for the
 * level, their lines kept so the page below does not move when they land.
 */
export const StarsBoardSkeleton: React.FC = () => (
  <div className='stars-board'>
    <div className='stage'>
      <div className='sheet'>
        <span className='sheet-bone' />
      </div>
    </div>
    <p className='pencil-note' />
    <p className='star-count'>{'\u00a0'}</p>
  </div>
)
