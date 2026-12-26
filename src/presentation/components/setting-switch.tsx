import type React from 'react'
import { SwitchButton, SwitchField } from 'react-aria-components'

import './setting-switch.sass'

type SettingSwitchProps = {
  label: string
  /** What the setting does, in a sentence under its name. */
  prose: string
  isOn: boolean
  onChange: (isOn: boolean) => void
}

/** A named setting and the printed box its knob slides across. */
export const SettingSwitch: React.FC<SettingSwitchProps> = ({
  isOn,
  label,
  onChange,
  prose
}) => (
  <SwitchField isSelected={isOn} onChange={onChange}>
    <SwitchButton className='setting-switch'>
      <span className='switch-text'>
        <span className='switch-label'>{label}</span>
        <span className='switch-prose'>{prose}</span>
      </span>
      <span aria-hidden='true' className='switch-track'>
        <span className='switch-knob' />
      </span>
    </SwitchButton>
  </SwitchField>
)
