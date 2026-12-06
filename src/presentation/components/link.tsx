import { composeClassName } from '@adrienlcp/react-aria'
import type React from 'react'
import {
  Link as AriaLink,
  type LinkProps as AriaLinkProps
} from 'react-aria-components'

import { usePendingPath } from '@/infrastructure/router/navigation'

import type { PressVariant } from './press-variant'

import './pressable.sass'

export type LinkProps = AriaLinkProps & {
  variant?: PressVariant
}

/** `data-pending` while the page it leads to is on its way. */
export const Link: React.FC<LinkProps> = ({
  className,
  variant = 'bare',
  ...props
}) => {
  const pendingPath = usePendingPath()

  return (
    <AriaLink
      {...props}
      className={composeClassName(className, 'pressable', variant)}
      data-pending={
        (pendingPath !== null && pendingPath === props.href) || undefined
      }
    />
  )
}
