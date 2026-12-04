import { app, BrowserWindow, shell } from 'electron'
import { PROJECT_REPO_URL } from '../src/shared/about.ts'
import path from 'node:path'
import { existsSync } from 'node:fs'
import { registerIpcHandlers } from './ipc/register'
import { configureAppIdentity, installApplicationMenu } from './menu'
import { ensureGradleUserHomeFromLoginShell } from './services/env'

const isDev = Boolean(process.env.VITE_DEV_SERVER_URL) || !app.isPackaged

function resolveWindowIcon(): string | undefined {
  const candidates = [
    path.join(process.resourcesPath, 'icon.png'),
    path.join(__dirname, '../../resources/icon.png'),
  ]
  return candidates.find((item) => existsSync(item))
}

function createWindow(): void {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1080,
    minHeight: 680,
    title: '匠包 — 本地 Android 打包工作台',
    ...(resolveWindowIcon() ? { icon: resolveWindowIcon() } : {}),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  })

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url === PROJECT_REPO_URL) void shell.openExternal(PROJECT_REPO_URL)
    return { action: 'deny' }
  })
  win.webContents.on('will-navigate', (event, url) => {
    const devServer = process.env.VITE_DEV_SERVER_URL
    const inApp = devServer ? url.startsWith(devServer) : url.startsWith('file:')
    if (inApp) return
    event.preventDefault()
    if (url === PROJECT_REPO_URL) void shell.openExternal(PROJECT_REPO_URL)
  })

  win.webContents.on('preload-error', (_event, preloadPath, error) => {
    console.error(`[preload-error] ${preloadPath}`, error)
  })

  if (isDev) {
    const url = process.env.VITE_DEV_SERVER_URL ?? 'http://localhost:5173'
    void win.loadURL(url)
  } else {
    void win.loadFile(path.join(__dirname, '../../dist/index.html'))
  }
}

void app.whenReady().then(async () => {
  await ensureGradleUserHomeFromLoginShell()
  if (process.platform === 'win32') app.setAppUserModelId('com.packforge.app')
  configureAppIdentity()
  installApplicationMenu()
  registerIpcHandlers()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
