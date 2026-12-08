import {
  THEME_PREFERENCES,
  type ThemePreference
} from '@adrienlcp/theme-preference'
import { useThemePreference } from '@adrienlcp/theme-preference/react'
import type React from 'react'
import { flushSync } from 'react-dom'

import { SegmentedChoice } from '@/presentation/components/segmented-choice'
import { useTranslate } from '@/presentation/i18n/i18n-provider'

import { themeStore } from './theme-store'

/**
 * The new scheme opens as a circle from the tab picked (`theme-turns` in
 * `_page-motion.sass`), found by its value: no other choice on the page
 * offers `system`, `light` or `dark`.
 */
const turnThemeFrom = ({
  picked,
  turn
}: {
  picked: ThemePreference
  turn: () => void
}): void => {
  const tab = document
    .querySelector(`.segmented-option input[value="${picked}"]`)
    ?.closest('.segmented-option')
  if (
    tab === null ||
    tab === undefined ||
    !('startViewTransition' in document)
  ) {
    turn()
    return
  }

  const { height, left, top, width } = tab.getBoundingClientRect()
  const root = document.documentElement
  root.style.setProperty('--press-x', `${left + width / 2}px`)
  root.style.setProperty('--press-y', `${top + height / 2}px`)
  root.dataset.themeTurns = ''
  const transition = document.startViewTransition(() => flushSync(turn))
  void transition.finished.finally(() => {
    delete root.dataset.themeTurns
  })
}

/** Day book, night book, or the device's own: three printed tabs, one pressed. */
export const ThemeSwitch: React.FC = () => {
  const translate = useTranslate()
  const { preference, setPreference } = useThemePreference(themeStore)

  return (
    <SegmentedChoice<ThemePreference>
      label={translate('theme.label')}
      onChange={(picked) =>
        turnThemeFrom({ picked, turn: () => setPreference(picked) })
      }
      options={THEME_PREFERENCES.map((candidate) => ({
        label: translate(`theme.${candidate}`),
        value: candidate
      }))}
      value={preference}
    />
  )
}
