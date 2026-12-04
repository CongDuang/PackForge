import { useMemo } from 'react'
import { formatDateTime } from '../shared/formatDateTime'
import type { ArtifactItem } from '../shared/types'
import PathHeadClamp from './PathHeadClamp'
import Button from './ui/Button'
import IconButton from './ui/IconButton'

const revealLabel = /Windows/i.test(navigator.userAgent) ? '在资源管理器中显示' : '在访达中显示'

function formatSize(size: number): string {
  if (size < 1024) return `${size} B`
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
  return `${(size / (1024 * 1024)).toFixed(2)} MB`
}

type ArtifactsPanelProps = {
  items: ArtifactItem[]
  selectedPaths: string[]
  showAll: boolean
  busy?: boolean
  notice?: string
  onToggleShowAll: (next: boolean) => void
  onSelectionChange: (paths: string[]) => void
  onRefresh: () => void
  onCopyToFolder: () => void
  onReveal: (path: string) => void
  onInstall: (path: string) => void
}

export default function ArtifactsPanel({
  items,
  selectedPaths,
  showAll,
  busy,
  notice,
  onToggleShowAll,
  onSelectionChange,
  onRefresh,
  onCopyToFolder,
  onReveal,
  onInstall,
}: ArtifactsPanelProps) {
  const selected = useMemo(() => new Set(selectedPaths), [selectedPaths])

  function toggle(path: string) {
    const next = new Set(selected)
    if (next.has(path)) next.delete(path)
    else next.add(path)
    onSelectionChange([...next])
  }

  function selectAll() {
    onSelectionChange(items.map((item) => item.path))
  }

  function invert() {
    onSelectionChange(items.filter((item) => !selected.has(item.path)).map((item) => item.path))
  }

  const hasSelection = selectedPaths.length > 0

  return (
    <section className="flex min-h-0 flex-col rounded-md border border-[var(--border)] bg-[var(--bg-panel)] p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-sm font-medium text-[var(--text-primary)]">产物</h2>
          <p className="mt-1 select-none text-xs leading-5 text-[var(--text-muted)]">
            仅列出 APK / AAB / mapping.txt。勾选后可复制到文件夹。
          </p>
        </div>
        <IconButton disabled={busy} icon="refresh" label="刷新" onClick={onRefresh} />
      </div>

      <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs text-[var(--text-muted)] select-none">
        <input
          type="checkbox"
          checked={showAll}
          onChange={(e) => onToggleShowAll(e.target.checked)}
        />
        显示该模块全部产物
      </label>

      <div className="mt-2 flex gap-2">
        <IconButton tone="accent" icon="selectAll" label="全选" disabled={items.length === 0} onClick={selectAll} />
        <IconButton tone="warn" icon="invert" label="反选" disabled={items.length === 0} onClick={invert} />
        <IconButton
          tone="primary"
          icon="folderIn"
          label="复制到文件夹"
          disabled={!hasSelection}
          onClick={onCopyToFolder}
        />
      </div>

      <div className="mt-3 min-h-0 flex-1 space-y-2 overflow-auto">
        {items.length === 0 ? (
          <p className="select-none text-xs text-[var(--text-muted)]">暂无产物。构建成功后将自动扫描。</p>
        ) : (
          items.map((item) => (
            <label
              key={item.path}
              className={[
                'relative block cursor-pointer rounded-md border p-2.5 pl-8 text-xs',
                selected.has(item.path)
                  ? 'border-[var(--accent)]/70 bg-[color-mix(in_srgb,var(--accent)_10%,var(--bg-base))]'
                  : 'border-[var(--border)]/80 bg-[var(--bg-base)]/40',
              ].join(' ')}
            >
              <input
                type="checkbox"
                className="absolute top-2.5 left-2.5"
                checked={selected.has(item.path)}
                onChange={() => toggle(item.path)}
              />
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded bg-[var(--accent-dim)]/30 px-1.5 py-0.5 text-[10px] uppercase text-[var(--accent)]">
                    {item.type}
                  </span>
                  <span className="shrink-0 text-[11px] text-[var(--text-muted)]">{formatSize(item.size)}</span>
                </div>
                <p className="mt-1.5 break-all font-medium leading-5 text-[var(--text-primary)]">
                  {item.path.split(/[/\\]/).pop()}
                </p>
                <PathHeadClamp text={item.path} className="mt-1" />
                <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                  {formatDateTime(item.mtime)}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {item.type === 'apk' ? (
                    <Button
                      className="px-2.5 py-1.5 text-xs"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        onInstall(item.path)
                      }}
                    >
                      安装
                    </Button>
                  ) : null}
                  <Button
                    className="px-2.5 py-1.5 text-xs"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      onReveal(item.path)
                    }}
                  >
                    {revealLabel}
                  </Button>
                </div>
              </div>
            </label>
          ))
        )}
      </div>

      {notice ? <p className="mt-2 text-xs text-[var(--text-muted)]">{notice}</p> : null}
    </section>
  )
}
