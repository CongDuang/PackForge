import { useCallback, useEffect, useState } from 'react'
import type { JdkInstall } from '../shared/types'
import { useWorkbenchStore } from '../store/workbenchStore'
import PathHeadClamp from './PathHeadClamp'
import Button from './ui/Button'
import IconButton from './ui/IconButton'

function packforgeApi() {
  return window.packforge
}

export default function JdkSettingsSection() {
  const [installs, setInstalls] = useState<JdkInstall[]>([])
  const [defaultId, setDefaultId] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    const api = packforgeApi()
    if (!api) {
      setLoadError('JDK 仅在桌面应用内可用')
      return
    }
    const listed = await api.listJdks()
    if (!listed.ok) {
      setLoadError(listed.error.message)
      return
    }
    setLoadError(null)
    setInstalls(listed.data.installs)
    setDefaultId(listed.data.defaultId)
    useWorkbenchStore.getState().setJdkCatalog({
      installs: listed.data.installs,
      defaultId: listed.data.defaultId,
      byProject: listed.data.byProject,
    })
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2000)
    return () => clearTimeout(timer)
  }, [toast])

  async function copyPath(homePath: string) {
    try {
      await navigator.clipboard.writeText(homePath)
      setToast('已复制路径')
    } catch {
      setToast('复制失败')
    }
  }

  async function importLocal() {
    const api = packforgeApi()
    if (!api) {
      setNotice({ kind: 'error', text: 'JDK 仅在桌面应用内可用' })
      return
    }
    const picked = await api.pickDirectory()
    if (!picked.ok) {
      setNotice({ kind: 'error', text: picked.error.message })
      return
    }
    if (!picked.data) return
    setBusy(true)
    try {
      const imported = await api.importJdk(picked.data)
      if (!imported.ok) {
        setNotice({ kind: 'error', text: `${imported.error.code}：${imported.error.message}` })
        return
      }
      setNotice({ kind: 'ok', text: `已导入 ${imported.data.name}` })
      await refresh()
    } finally {
      setBusy(false)
    }
  }

  async function makeDefault(id: string) {
    const api = packforgeApi()
    if (!api) return
    const result = await api.setDefaultJdk(id)
    if (!result.ok) {
      setNotice({ kind: 'error', text: `${result.error.code}：${result.error.message}` })
      return
    }
    setNotice({ kind: 'ok', text: '已设为默认' })
    await refresh()
  }

  async function removeFromList(id: string) {
    const confirmed = window.confirm('仅从列表移除该登记，不会删除磁盘上的 JDK 目录。确定移除？')
    if (!confirmed) return
    const api = packforgeApi()
    if (!api) return
    const result = await api.removeJdk(id)
    if (!result.ok) {
      setNotice({ kind: 'error', text: `${result.error.code}：${result.error.message}` })
      return
    }
    setNotice({ kind: 'ok', text: '已从列表移除，磁盘目录未改动' })
    await refresh()
  }

  return (
    <section
      id="settings-jdk"
      className="scroll-mt-4 space-y-3 rounded-md border border-[var(--border)] bg-[var(--bg-panel)] p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-sm font-medium text-[var(--text-primary)]">JDK</h2>
          <p className="mt-1 select-none text-xs leading-5 text-[var(--text-muted)]">
            导入本机已有 JDK 根目录，登记后供打包选用。移除只删登记，不碰磁盘文件。
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {notice ? (
            <p
              role="status"
              className={[
                'text-xs',
                notice.kind === 'ok' ? 'text-[var(--accent)]' : 'text-[var(--danger)]',
              ].join(' ')}
            >
              {notice.text}
            </p>
          ) : null}
          <Button variant="primary" disabled={busy} onClick={() => void importLocal()}>
            导入本机 JDK
          </Button>
        </div>
      </div>

      {loadError ? <p className="text-xs text-[var(--danger)]">{loadError}</p> : null}

      {installs.length === 0 ? (
        <p className="select-none text-xs leading-5 text-[var(--text-muted)]">
          还没有登记。请选择含 bin/java 的 JDK 根目录（macOS 也可选 .jdk 包）。
        </p>
      ) : (
        <table className="w-full table-fixed border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-xs text-[var(--text-muted)]">
                <th className="w-[22%] py-2 pr-3 font-medium">名称</th>
                <th className="w-[14%] py-2 pr-3 font-medium">版本</th>
                <th className="py-2 pr-3 font-medium">路径</th>
                <th className="w-14 py-2 pr-3 font-medium">默认</th>
                <th className="w-36 py-2 font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {installs.map((install) => {
                const isDefault = install.id === defaultId
                return (
                  <tr key={install.id} className="border-b border-[var(--border)] last:border-b-0">
                    <td className="truncate py-2.5 pr-3 text-[var(--text-primary)] select-none">{install.name}</td>
                    <td className="truncate py-2.5 pr-3 font-mono text-xs text-[var(--text-primary)] select-none">
                      {install.version}
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="flex min-w-0 items-start gap-2">
                        <IconButton
                          tone="plain"
                          icon="copy"
                          label="复制路径"
                          onClick={() => void copyPath(install.homePath)}
                        />
                        <PathHeadClamp text={install.homePath} className="min-w-0 flex-1 select-none" />
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 text-xs">
                      {isDefault ? <span className="text-[var(--accent)]">默认</span> : null}
                    </td>
                    <td className="py-2.5">
                      <div className="flex flex-wrap gap-2">
                        <Button disabled={isDefault} onClick={() => void makeDefault(install.id)}>
                          设为默认
                        </Button>
                        <IconButton
                          tone="danger"
                          icon="trash"
                          label="移除"
                          onClick={() => void removeFromList(install.id)}
                        />
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
      )}
      {toast ? (
        <p
          role="status"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-md border border-[var(--border)] bg-[var(--bg-panel)] px-3 py-2 text-sm text-[var(--text-primary)] shadow-md"
        >
          {toast}
        </p>
      ) : null}
    </section>
  )
}
