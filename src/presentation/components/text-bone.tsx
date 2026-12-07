import type React from 'react'

import './text-bone.sass'

/**
 * Words the screen to come already knows, laid out in its type and drawn as a
 * bone on every line they take: each line's block stands where, and as wide
 * as, the line will land.
 */
export const TextBone: React.FC<{ children: React.ReactNode }> = ({
  children
}) => <span className='text-bone'>{children}</span>
