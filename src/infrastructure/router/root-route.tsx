import { WAITING_STATUS_DELAY_MS } from '@adrienlcp/react'
import { AriaRouterProvider } from '@adrienlcp/react-router'
import type React from 'react'
import {
  startTransition,
  useEffect,
  useRef,
  useState,
  ViewTransition
} from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'

import { AppShell } from '@/presentation/app-shell'
import { focusMain } from '@/presentation/components/main'
import { DocumentCanonical } from '@/presentation/head/document-canonical'

import { usePendingPath } from './navigation'
import { PageSkeleton } from './page-skeleton'

/**
 * A client-side navigation leaves focus on the link that started it: the new
 * page is announced by nothing. Focus moves to the new page instead; the first
 * render is a full load, where it starts at the top on its own.
 */
const useFocusMainOnNavigation = (): void => {
  const { pathname } = useLocation()
  const previousPathname = useRef(pathname)

  useEffect(() => {
    if (previousPathname.current === pathname) {
      return
    }

    previousPathname.current = pathname
    focusMain({ preventScroll: true })
  }, [pathname])
}

/**
 * The page on its way once the wait outlasts a beat, `null` before: a quick
 * page leaves the one being left on screen, and the press shows it pending.
 */
const useSlowPendingPath = (): string | null => {
  const pendingPath = usePendingPath()
  const [slowPath, setSlowPath] = useState<string | null>(null)

  useEffect(() => {
    if (pendingPath === null) {
      setSlowPath(null)
      return
    }
    const timer = window.setTimeout(() => {
      startTransition(() => setSlowPath(pendingPath))
    }, WAITING_STATUS_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [pendingPath])

  return slowPath === pendingPath ? slowPath : null
}

export const RootRoute: React.FC = () => {
  const { pathname } = useLocation()
  const slowPath = useSlowPendingPath()
  useFocusMainOnNavigation()

  return (
    <AriaRouterProvider>
      <DocumentCanonical />
      <ViewTransition default='none' enter='auto'>
        <AppShell>
          <ViewTransition
            default='none'
            enter='auto'
            exit='auto'
            key={slowPath === null ? pathname : `waiting ${slowPath}`}
          >
            {slowPath === null ? <Outlet /> : <PageSkeleton path={slowPath} />}
          </ViewTransition>
        </AppShell>
      </ViewTransition>
      <ScrollRestoration />
    </AriaRouterProvider>
  )
}
