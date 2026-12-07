import { WaitingStatus } from '@adrienlcp/react'
import type React from 'react'
import { ViewTransition } from 'react'
import { matchPath, type Params, useLocation } from 'react-router'

import { findGame } from '@/features/game-frame/game-registry'
import { GamePageSkeleton } from '@/features/game-frame/presentation/game-page-skeleton'
import { HubPageSkeleton } from '@/features/hub/hub-page-skeleton'
import { LegalPageSkeleton } from '@/features/legal/legal-page-skeleton'
import { SettingsPageSkeleton } from '@/features/settings/settings-page-skeleton'
import { AppShell } from '@/presentation/app-shell'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { localeParam, paths } from './navigation'

import './page-skeleton.sass'

type RoutedPath = (typeof paths)[keyof typeof paths]

/** Keyed by path like the pages, so a page with no skeleton fails to compile. */
const skeletonFor = {
  [paths.game]: ({ game = '' }: Params) =>
    findGame(game) === null ? null : <GamePageSkeleton gameId={game} />,
  [paths.hub]: () => <HubPageSkeleton />,
  [paths.legal]: () => <LegalPageSkeleton />,
  [paths.settings]: () => <SettingsPageSkeleton />
} satisfies Record<RoutedPath, (params: Params) => React.ReactNode>

const paramCount = (path: string): number => path.split(':').length

/** A named page wins over the game address, which takes any second segment. */
const skeletonsByRank = Object.entries(skeletonFor).toSorted(
  ([one], [other]) => paramCount(one) - paramCount(other)
)

const skeletonAt = (path: string): React.ReactNode => {
  for (const [pattern, skeleton] of skeletonsByRank) {
    const match = matchPath(pattern, path)
    if (match === null) continue
    // An address in no language is no page: it gets no page's skeleton.
    return localeParam(match.params.locale) === null
      ? null
      : skeleton(match.params)
  }
  return null
}

/**
 * The page on its way, drawn as its skeleton and said once the wait outlasts
 * a beat. An address whose page is not known yet — none matches it, or its
 * game is not one — says the wait in words instead, where the page will stand. `arrivesAfterABeat` fades it in a beat late, for a wait that starts
 * on a blank page rather than on the page being left.
 */
export const PageSkeleton: React.FC<{
  path: string
  arrivesAfterABeat?: boolean
}> = ({ arrivesAfterABeat = false, path }) => {
  const translate = useTranslate()
  const skeleton = skeletonAt(path)

  return (
    <div className='page-wait'>
      <div
        aria-hidden='true'
        className='page-skeleton'
        data-arrives-after-a-beat={arrivesAfterABeat || undefined}
      >
        {skeleton ?? (
          <p className='page-wait-words'>{translate('common.loading')}</p>
        )}
      </div>
      <WaitingStatus label={translate('common.loading')} />
    </div>
  )
}

/**
 * A cold load's wait, before the root route renders: the booklet's page with
 * the asked page's skeleton on it, cross-faded into the root route's. A view
 * transition only runs for one that stands above every element it removes.
 */
export const HydrateSkeleton: React.FC = () => {
  const { pathname } = useLocation()

  return (
    <ViewTransition default='none' exit='fade-leave'>
      <AppShell>
        <PageSkeleton arrivesAfterABeat path={pathname} />
      </AppShell>
    </ViewTransition>
  )
}
