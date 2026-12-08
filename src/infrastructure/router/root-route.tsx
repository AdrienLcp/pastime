import {
  AriaRouterProvider,
  NavigationStage,
  useSlowNavigation
} from '@adrienlcp/react-router'
import type React from 'react'
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  ViewTransition
} from 'react'
import {
  matchPath,
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigation
} from 'react-router'

import { AppShell } from '@/presentation/app-shell'
import { focusMain } from '@/presentation/components/main'
import { pageOpensNoLonger } from '@/presentation/components/press-origin'
import { DocumentCanonical } from '@/presentation/head/document-canonical'

import { paths } from './navigation'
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

const isPageOffTheHub = (pathname: string): boolean =>
  [paths.legal, paths.settings].some(
    (path) => matchPath(path, pathname) !== null
  )

/**
 * How the page on the stage arrives and will leave. A page off the hub opens
 * as a circle from the link pressed and closes back into it — its skeleton
 * too, which the page then fades in over rather than opening a second time.
 * Every other page cross-fades, a chapter's cover travelling on its own
 * (`Travelling`). How a page arrives is known from the press: this hook's
 * slow navigation lands a moment after the stage's own, which would draw a
 * skeleton off the hub with the hub's fade, over the page held for a circle.
 */
const useStageMotion = (): { enter: string; exit: string } => {
  const { pathname } = useLocation()
  const navigation = useNavigation()
  const slow = useSlowNavigation({ withReload: true })
  const [waitedFor, setWaitedFor] = useState<string | null>(null)

  if (slow !== null && waitedFor !== slow.pathname) {
    setWaitedFor(slow.pathname)
  } else if (slow === null && waitedFor !== null && waitedFor !== pathname) {
    setWaitedFor(null)
  }

  const shown = slow?.pathname ?? pathname
  const isOffTheHub = isPageOffTheHub(shown)
  const opensOffTheHub = isPageOffTheHub(navigation.location?.pathname ?? shown)
  const landsOnItsSkeleton = slow === null && waitedFor === pathname

  useLayoutEffect(() => {
    if (!isOffTheHub) pageOpensNoLonger()
  }, [isOffTheHub])

  return {
    enter:
      opensOffTheHub && !landsOnItsSkeleton ? 'open-from-press' : 'fade-reveal',
    exit: isOffTheHub && slow === null ? 'close-to-press' : 'fade-leave'
  }
}

export const RootRoute: React.FC = () => {
  useFocusMainOnNavigation()
  const { enter, exit } = useStageMotion()

  return (
    <AriaRouterProvider>
      <DocumentCanonical />
      <ViewTransition default='none' enter='fade-reveal'>
        <AppShell>
          <NavigationStage
            enter={enter}
            exit={exit}
            skeletonOf={({ pathname }) => <PageSkeleton path={pathname} />}
            withReload
          >
            <Outlet />
          </NavigationStage>
        </AppShell>
      </ViewTransition>
      <ScrollRestoration />
    </AriaRouterProvider>
  )
}
