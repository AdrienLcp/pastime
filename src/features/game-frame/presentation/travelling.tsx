import type React from 'react'
import { ViewTransition } from 'react'

/**
 * The piece of a chapter that the hub shows and its game page shows again: the
 * cover that becomes the band, the name printed on both.
 */
export type TravellingPart = 'cover' | 'name'

type TravellingProps = {
  children: React.ReactNode
  gameId: string
  part: TravellingPart
}

/**
 * Names its child for a change of page alone: when the page left held the same
 * part of the same chapter, the browser grows the one into the other
 * (`travelling` in `globals.sass`) while the rest of the page changes around
 * it. Nothing else that happens to it moves through here (`default='none'`),
 * and React names only the pairs a change of page holds.
 */
export const Travelling: React.FC<TravellingProps> = ({
  children,
  gameId,
  part
}) => (
  <ViewTransition default='none' name={`${part}-${gameId}`} share='travelling'>
    {children}
  </ViewTransition>
)
