import type React from 'react'

import { PageHeadSkeleton } from '@/presentation/components/page-head-skeleton'
import { TextBone } from '@/presentation/components/text-bone'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { RichText } from '@/presentation/i18n/rich-text'

import { HOST, PUBLISHER } from './legal-details'
import { STORED_KEYS } from './stored-keys'

import './legal-page.sass'

const linkBone = (children: string): React.ReactNode => (
  <span className='legal-link'>{children}</span>
)

/**
 * The legal notice while its chunk loads: its head, then its sections in
 * their own words, as bones, down past any screen's fold.
 */
export const LegalPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <div className='legal-page legal-page-skeleton'>
      <PageHeadSkeleton title={translate('legal.title')} />
      <p className='legal-intro'>
        <TextBone>{translate('legal.intro')}</TextBone>
      </p>
      <div className='legal-section'>
        <p className='section-head'>{translate('legal.publisher.heading')}</p>
        <p>
          <TextBone>
            <RichText
              parts={translate.rich('legal.publisher.body', {
                contact: linkBone,
                name: PUBLISHER.name
              })}
            />
          </TextBone>
        </p>
        <p className='legal-aside'>
          <TextBone>{translate('legal.publisher.address')}</TextBone>
        </p>
      </div>
      <div className='legal-section'>
        <p className='section-head'>{translate('legal.host.heading')}</p>
        <p>
          <TextBone>{translate('legal.host.body')}</TextBone>
        </p>
        <address className='host-address'>
          {[HOST.name, ...HOST.addressLines].map((line) => (
            <span key={line}>
              <TextBone>{line}</TextBone>
            </span>
          ))}
        </address>
      </div>
      <div className='legal-section'>
        <p className='section-head'>{translate('legal.storage.heading')}</p>
        <p>
          <TextBone>{translate('legal.storage.device')}</TextBone>
        </p>
        <dl className='stored-keys'>
          {STORED_KEYS.map(({ key, purpose }) => (
            <div className='stored-key' key={key}>
              <dt>
                <code>
                  <TextBone>{key}</TextBone>
                </code>
              </dt>
              <dd>
                <TextBone>
                  {translate(`legal.storage.keys.${purpose}`)}
                </TextBone>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
