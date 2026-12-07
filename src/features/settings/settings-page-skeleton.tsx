import { THEME_PREFERENCES } from '@adrienlcp/theme-preference'
import type React from 'react'

import { PageHeadSkeleton } from '@/presentation/components/page-head-skeleton'
import { TextBone } from '@/presentation/components/text-bone'
import { useTranslate } from '@/presentation/i18n/i18n-provider'
import { LOCALES } from '@/presentation/i18n/locale'

import '@/presentation/components/pressable.sass'
import '@/presentation/components/segmented-choice.sass'
import '@/presentation/components/setting-switch.sass'
import './settings-page.sass'
import './settings-page-skeleton.sass'

const SwitchSkeleton: React.FC<{ label: string; prose: string }> = ({
  label,
  prose
}) => (
  <div className='setting-switch'>
    <span className='switch-text'>
      <span className='switch-label'>
        <TextBone>{label}</TextBone>
      </span>
      <span className='switch-prose'>
        <TextBone>{prose}</TextBone>
      </span>
    </span>
    <span className='switch-track' />
  </div>
)

const ChoiceSkeleton: React.FC<{ label: string; options: string[] }> = ({
  label,
  options
}) => (
  <div className='segmented-choice'>
    <span className='segmented-label'>
      <TextBone>{label}</TextBone>
    </span>
    <span className='segmented-options'>
      {options.map((option) => (
        <span className='segmented-option' key={option}>
          <TextBone>{option}</TextBone>
        </span>
      ))}
    </span>
  </div>
)

const ActionSkeleton: React.FC<{ label: string }> = ({ label }) => (
  <span className='pressable line' data-disabled>
    <span className='action-icon-bone' />
    <TextBone>{label}</TextBone>
  </span>
)

/** The settings while their chunk loads: every row in its words, as bones. */
export const SettingsPageSkeleton: React.FC = () => {
  const translate = useTranslate()

  return (
    <div className='settings-page settings-page-skeleton'>
      <PageHeadSkeleton title={translate('settings.title')} />
      <div className='settings-group'>
        <SwitchSkeleton
          label={translate('settings.sound.label')}
          prose={translate('settings.sound.prose')}
        />
        <SwitchSkeleton
          label={translate('settings.haptics.label')}
          prose={translate('settings.haptics.prose')}
        />
      </div>
      <div className='settings-group'>
        <ChoiceSkeleton
          label={translate('theme.label')}
          options={THEME_PREFERENCES.map((candidate) =>
            translate(`theme.${candidate}`)
          )}
        />
        <ChoiceSkeleton
          label={translate('settings.language')}
          options={LOCALES.map((candidate) =>
            translate(`settings.languages.${candidate}`)
          )}
        />
      </div>
      <div className='settings-backup'>
        <p className='section-head'>{translate('settings.backup.title')}</p>
        <p className='backup-prose'>
          <TextBone>{translate('settings.backup.prose')}</TextBone>
        </p>
        <div className='backup-actions'>
          <ActionSkeleton label={translate('settings.backup.export')} />
          <ActionSkeleton label={translate('settings.backup.import')} />
        </div>
        <div className='backup-outcome' />
      </div>
    </div>
  )
}
