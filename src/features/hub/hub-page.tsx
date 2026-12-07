import type React from 'react'

import { useUpdateAtRest } from '@/infrastructure/pwa/app-update'
import { AppNotices } from '@/presentation/app-notices'
import { Main } from '@/presentation/components/main'
import { DocumentTitle } from '@/presentation/head/document-title'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { ChapterCovers } from './chapter-covers'
import { readChapters } from './chapter-entries'
import { Masthead } from './masthead'

import './hub-page.sass'

/** The front page: the list of games. */
export const HubPage: React.FC = () => {
  const translate = useTranslate()
  const chapters = readChapters()
  useUpdateAtRest()

  return (
    <Main className='hub-page'>
      <DocumentTitle>{translate('app.name')}</DocumentTitle>
      <Masthead />
      <ChapterCovers chapters={chapters} />
      <AppNotices />
    </Main>
  )
}
