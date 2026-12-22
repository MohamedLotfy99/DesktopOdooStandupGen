import { app, BrowserWindow, session, shell } from 'electron'
import { join } from 'path'
import { is } from './lib/env'
import { registerIpcHandlers } from './ipc'

function applyContentSecurityPolicy(): void {
  // Dev needs 'unsafe-eval'/'unsafe-inline' for Vite's HMR client; production stays locked down.
  const policy = is.dev
    ? "default-src 'self' http://localhost:5173 ws://localhost:5173; script-src 'self' 'unsafe-eval' 'unsafe-inline' http://localhost:5173; style-src 'self' 'unsafe-inline'"
    : "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'"

  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [policy]
      }
    })
  })
}

function createWindow(): void {
  const win = new BrowserWindow({
    width: 1000,
    height: 720,
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  win.on('ready-to-show', () => win.show())

  if (is.dev) {
    win.webContents.on('render-process-gone', (_e, details) => {
      console.error('Renderer process gone:', details)
    })
    win.webContents.on('console-message', (event) => {
      if (event.level === 'error' || event.level === 'warning') {
        console.error(`[renderer] ${event.message} (${event.sourceId}:${event.lineNumber})`)
      }
    })
    win.webContents.openDevTools({ mode: 'right' })
  }

  win.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    win.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    win.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  applyContentSecurityPolicy()
  registerIpcHandlers()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
