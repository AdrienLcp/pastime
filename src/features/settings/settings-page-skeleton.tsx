import type React from 'react'

import { PageHeadSkeleton } from '@/presentation/components/page-head-skeleton'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import '@/presentation/components/segmented-choice.sass'
import '@/presentation/components/setting-switch.sass'
import './settings-page.sass'
import './settings-page-skeleton.sass'

const SwitchSkeleton: React.FC = () => (
  <div className='setting-switch'>
    <span className='switch-text'>
      <span className='bone switch-label-bone' />
      <span className='bone switch-prose-bone' />
    </span>
    <span className='switch-track' />
  </div>
)

const ChoiceSkeleton: React.FC = () => (
  <div className='segmented-choice'>
    <span className='bone segmented-label-bone' />
    <span className='bone segmented-options-bone' />
  </div>
)

/** The settings while their chunk loads: each row's place, the backup's head. */
export const SettingsPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <div className='settings-page settings-page-skeleton'>
      <PageHeadSkeleton title={translate('settings.title')} />
      <div className='settings-group'>
        <SwitchSkeleton />
        <SwitchSkeleton />
      </div>
      <div className='settings-group'>
        <ChoiceSkeleton />
        <ChoiceSkeleton />
      </div>
      <div className='settings-backup'>
        <p className='section-head'>{translate('settings.backup.title')}</p>
        <div className='backup-prose'>
          <span className='bone' />
          <span className='bone' />
        </div>
        <div className='backup-actions'>
          <span className='bone action-bone' />
          <span className='bone action-bone' />
        </div>
      </div>
    </div>
  )
}
