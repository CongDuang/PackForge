import MenuSelect, { type MenuOption } from './ui/MenuSelect'

export type CompactOption = string | { value: string; label: string }

type CompactSelectProps = {
  id: string
  label: string
  value: string
  options: CompactOption[]
  disabled?: boolean
  onChange: (value: string) => void
}

function toMenuOption(option: CompactOption): MenuOption {
  return typeof option === 'string' ? { value: option, label: option } : option
}

export default function CompactSelect({
  id,
  label,
  value,
  options,
  disabled,
  onChange,
}: CompactSelectProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm text-[var(--text-primary)]">
        {label}
      </label>
      <MenuSelect
        id={id}
        value={value}
        options={options.map(toMenuOption)}
        disabled={disabled}
        onChange={onChange}
      />
    </div>
  )
}
