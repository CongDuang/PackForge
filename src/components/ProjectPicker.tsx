import { useCallback, useEffect, useState } from 'react'
import type { ProjectRef, ProjectValidation } from '../shared/types'
import Button from './ui/Button'
import IconButton from './ui/IconButton'
import TextField from './ui/TextField'

function packforgeApi() {
  return window.packforge
}

function formatError(code: string, message: string): string {
  return `${code}：${message}`
}

/** 少于此数仍用垂直列表；达到后改成按宽度自动分列的卡片。 */
const RECENT_GRID_AT = 5

type ProjectPickerProps = {
  project?: ProjectValidation | null
  onProjectChange?: (project: ProjectValidation | null) => void
  onEditSigning?: () => void
}

export default function ProjectPicker({
  project = null,
  onProjectChange,
  onEditSigning,
}: ProjectPickerProps) {
  const [pathValue, setPathValue] = useState(project?.path ?? '')
  const [recent, setRecent] = useState<ProjectRef[]>([])
  const [current, setCurrent] = useState<ProjectValidation | null>(project)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)
  const [recentQuery, setRecentQuery] = useState('')

  useEffect(() => {
    setCurrent(project ?? null)
    if (project?.path) {
      setPathValue(project.path)
    }
  }, [project])

  const refreshRecent = useCallback(async () => {
    const api = packforgeApi()
    if (!api) return
    const listed = await api.listRecentProjects()
    if (listed.ok) setRecent(listed.data)
  }, [])

  useEffect(() => {
    const api = packforgeApi()
    if (!api) {
      setNotice({ kind: 'error', text: '请在桌面应用内选择项目' })
      return
    }
    void refreshRecent()
  }, [refreshRecent])

  async function openPath(raw: string) {
    const api = packforgeApi()
    if (!api) {
      setNotice({ kind: 'error', text: '请在桌面应用内选择项目' })
      return
    }
    const trimmed = raw.trim()
    if (!trimmed) {
      setNotice({ kind: 'error', text: '请先填写或选择工程目录' })
      return
    }
    setBusy(true)
    try {
      const opened = await api.openProject(trimmed)
      if (!opened.ok) {
        setCurrent(null)
        onProjectChange?.(null)
        setNotice({ kind: 'error', text: formatError(opened.error.code, opened.error.message) })
        return
      }
      setPathValue(opened.data.path)
      setCurrent(opened.data)
      onProjectChange?.(opened.data)
      setNotice({ kind: 'ok', text: `已识别 ${opened.data.wrapperKind}` })
      await refreshRecent()
    } finally {
      setBusy(false)
    }
  }

  async function browse() {
    const api = packforgeApi()
    if (!api) {
      setNotice({ kind: 'error', text: '请在桌面应用内选择项目' })
      return
    }
    const picked = await api.pickDirectory()
    if (!picked.ok) {
      setNotice({ kind: 'error', text: picked.error.message })
      return
    }
    if (!picked.data) return
    setPathValue(picked.data)
    await openPath(picked.data)
  }

  async function removeItem(item: ProjectRef) {
    const api = packforgeApi()
    if (!api) return
    const result = await api.removeRecentProject(item.id)
    if (!result.ok) {
      setNotice({ kind: 'error', text: result.error.message })
      return
    }
    if (current?.path === item.path) {
      setCurrent(null)
      onProjectChange?.(null)
    }
    await refreshRecent()
  }

  async function editSigningFor(item: ProjectRef) {
    if (current?.path !== item.path) {
      await openPath(item.path)
    }
    onEditSigning?.()
  }

  return (
    <section className="rounded-md border border-[var(--border)] bg-[var(--bg-panel)] p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-medium text-[var(--text-primary)]">项目</h2>
          <p className="mt-1.5 select-none text-xs leading-5 text-[var(--text-muted)]">
            选择或粘贴含 Gradle Wrapper 的工程目录。只用项目自带 gradlew / gradlew.bat。
          </p>
        </div>
        {notice ? (
          <p
            role="status"
            className={[
              'shrink-0 text-xs leading-5',
              notice.kind === 'ok' ? 'text-[var(--accent)]' : 'text-[var(--danger)]',
            ].join(' ')}
          >
            {notice.text}
          </p>
        ) : null}
      </div>

      <div className="mt-3 flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <TextField
            id="project-path"
            label="工程路径"
            value={pathValue}
            placeholder="/Users/you/AndroidProject"
            onChange={setPathValue}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                void openPath(pathValue)
              }
            }}
          />
        </div>
        <Button className="shrink-0" disabled={busy} onClick={() => void browse()}>
          选择项目…
        </Button>
        <Button variant="primary" className="shrink-0" disabled={busy} onClick={() => void openPath(pathValue)}>
          打开
        </Button>
      </div>

      {current ? (
        <p className="mt-2 font-mono text-xs leading-5 text-[var(--text-muted)]">
          {current.settingsFile} · {current.wrapperCommand}
        </p>
      ) : null}

      <RecentProjects
        items={recent}
        currentPath={current?.path}
        query={recentQuery}
        onQueryChange={setRecentQuery}
        onOpen={(item) => void openPath(item.path)}
        onEditSigning={(item) => void editSigningFor(item)}
        onRemove={(item) => void removeItem(item)}
      />
    </section>
  )
}

function RecentProjects({
  items,
  currentPath,
  query,
  onQueryChange,
  onOpen,
  onEditSigning,
  onRemove,
}: {
  items: ProjectRef[]
  currentPath?: string
  query: string
  onQueryChange: (value: string) => void
  onOpen: (item: ProjectRef) => void
  onEditSigning: (item: ProjectRef) => void
  onRemove: (item: ProjectRef) => void
}) {
  const needle = query.trim().toLowerCase()
  const dense = items.length >= RECENT_GRID_AT
  const shown = needle
    ? items.filter(
        (item) =>
          item.displayName.toLowerCase().includes(needle) ||
          item.path.toLowerCase().includes(needle),
      )
    : items

  return (
    <div className="@container mt-4">
      <h3 className="text-xs font-medium text-[var(--text-muted)]">最近打开</h3>
      {items.length === 0 ? (
        <p className="mt-2 select-none text-xs text-[var(--text-muted)]">还没有最近项目</p>
      ) : (
        <>
          {dense ? (
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="按名称或路径筛选"
              aria-label="筛选最近项目"
              className="mt-2 h-8 w-full rounded-md border border-[var(--border)] bg-[var(--bg-base)] px-2 text-xs text-[var(--text-primary)] outline-none focus:ring-1 focus:ring-[var(--accent)]"
            />
          ) : null}
          {shown.length === 0 ? (
            <p className="mt-2 select-none text-xs text-[var(--text-muted)]">没有匹配的项目</p>
          ) : (
            <ul
              className={
                dense
                  ? 'mt-2 grid grid-cols-1 gap-2 @min-[460px]:grid-cols-2 @min-[680px]:grid-cols-3 @min-[904px]:grid-cols-4'
                  : 'mt-2 space-y-1'
              }
            >
              {shown.map((item) => {
                const active = currentPath === item.path
                return (
                  <li
                    key={item.id}
                    className={[
                      dense
                        ? 'relative rounded-md border p-2'
                        : 'flex items-center gap-2 rounded-md border-l-2 px-2 py-1.5',
                      active
                        ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_16%,var(--bg-panel))]'
                        : dense
                          ? 'border-[var(--border)] hover:bg-[var(--bg-base)]'
                          : 'border-transparent hover:bg-[var(--bg-base)]',
                    ].join(' ')}
                  >
                    {dense ? (
                      <button
                        type="button"
                        title={item.path}
                        aria-label={`打开 ${item.displayName}`}
                        className="absolute inset-0 z-0 cursor-pointer rounded-md outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        onClick={() => onOpen(item)}
                      />
                    ) : (
                      <button
                        type="button"
                        title={item.path}
                        className="min-w-0 flex-1 cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        onClick={() => onOpen(item)}
                      >
                        <span className="block truncate text-sm text-[var(--text-primary)]">
                          {item.displayName}
                        </span>
                        <span className="block truncate font-mono text-[11px] text-[var(--text-muted)]">
                          {item.path}
                        </span>
                      </button>
                    )}
                    {dense ? (
                      <div className="pointer-events-none relative z-10">
                        <span className="block truncate text-sm text-[var(--text-primary)]">
                          {item.displayName}
                        </span>
                        <PathTail path={item.path} />
                      </div>
                    ) : null}
                    <div
                      className={
                        dense
                          ? 'pointer-events-none relative z-10 mt-1.5 flex items-center gap-1'
                          : 'flex shrink-0 items-center gap-1'
                      }
                    >
                      <Button
                        className="pointer-events-auto shrink-0 px-2 py-1 text-xs"
                        onClick={(event) => {
                          event.stopPropagation()
                          onEditSigning(item)
                        }}
                      >
                        编辑签名
                      </Button>
                      <IconButton
                        className="pointer-events-auto"
                        tone="danger"
                        icon="trash"
                        label="移除"
                        onClick={(event) => {
                          event.stopPropagation()
                          onRemove(item)
                        }}
                      />
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </>
      )}
    </div>
  )
}

/** 单行路径，放不下时省略开头，留下目录末尾。 */
function PathTail({ path }: { path: string }) {
  return (
    <span
      title={path}
      className="block overflow-hidden text-left font-mono text-[11px] leading-5 text-ellipsis whitespace-nowrap text-[var(--text-muted)]"
      style={{ direction: 'rtl' }}
    >
      <bdi style={{ direction: 'ltr', unicodeBidi: 'plaintext' }}>{path}</bdi>
    </span>
  )
}
