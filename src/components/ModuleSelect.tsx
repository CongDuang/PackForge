import MenuSelect from './ui/MenuSelect'
import TextField from './ui/TextField'

type ModuleSelectProps = {
  modules: string[]
  value: string
  parseWarning?: string
  disabled?: boolean
  onChange: (module: string) => void
}

export default function ModuleSelect({
  modules,
  value,
  parseWarning,
  disabled,
  onChange,
}: ModuleSelectProps) {
  const manual = modules.length === 0

  return (
    <div className="space-y-2">
      {manual ? (
        <TextField
          id="module-name"
          label="模块"
          value={value}
          placeholder="app"
          hint={parseWarning ?? '未能列出模块，请手动填写，例如 app 或 feature:login'}
          onChange={onChange}
        />
      ) : (
        <div className="space-y-1.5">
          <label htmlFor="module-select" className="block text-sm text-[var(--text-primary)]">
            模块
          </label>
          <MenuSelect
            id="module-select"
            value={value}
            options={modules.map((name) => ({ value: name, label: name }))}
            disabled={disabled}
            onChange={onChange}
          />
          {parseWarning ? (
            <p className="text-xs leading-5 text-[var(--warn)]">{parseWarning}</p>
          ) : (
            <p className="select-none text-xs leading-5 text-[var(--text-muted)]">
              任务将使用 :{value || 'app'}:assemble… / :{value || 'app'}:bundle…
            </p>
          )}
        </div>
      )}
    </div>
  )
}
