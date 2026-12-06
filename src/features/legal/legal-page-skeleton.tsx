import type React from 'react'

import { PageHeadSkeleton } from '@/presentation/components/page-head-skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import './legal-page.sass'
import './legal-page-skeleton.sass'

const SECTION_HEADINGS = [
  'legal.publisher.heading',
  'legal.host.heading',
  'legal.storage.heading'
] as const

const ParagraphSkeleton: React.FC = () => (
  <span className='paragraph-bone'>
    <span className='bone' />
    <span className='bone' />
    <span className='bone' />
  </span>
)

/** The legal notice while its chunk loads: its head, then its first sections. */
export const LegalPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <div className='legal-page legal-page-skeleton'>
      <PageHeadSkeleton title={translate('legal.title')} />
      <div className='legal-intro'>
        <ParagraphSkeleton />
      </div>
      {SECTION_HEADINGS.map((heading) => (
        <div className='legal-section' key={heading}>
          <p className='section-head'>{translate(heading)}</p>
          <ParagraphSkeleton />
        </div>
      ))}
    </div>
  )
}
