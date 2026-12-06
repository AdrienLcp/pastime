import type React from 'react'

import './page-head.sass'
import './page-head-skeleton.sass'

/** A page's head before the page arrives: the way back as a block, its title. */
export const PageHeadSkeleton: React.FC<{ title: string }> = ({ title }) => (
  <div className='page-head page-head-skeleton'>
    <span className='page-back'>
      <span className='bone' />
    </span>
    <p className='page-title'>{title}</p>
  </div>
)
