import { ipcMain } from 'electron'
import type { OdooCredentials, OdooSession } from '@shared/types'
import { clearCredentials, loadCredentials, saveCredentials } from '../services/credentials/store'
import { login, logout } from '../state/session'

export function registerAuthHandlers(): void {
  ipcMain.handle('auth:login', async (_e, creds: OdooCredentials): Promise<OdooSession> => {
    const session = await login(creds)
    await saveCredentials(creds)
    return session
  })

  ipcMain.handle('auth:logout', async (): Promise<void> => {
    logout()
    await clearCredentials()
  })

  ipcMain.handle('auth:restoreSession', async (): Promise<OdooSession | null> => {
    const creds = await loadCredentials()
    if (!creds) return null
    try {
      return await login(creds)
    } catch {
      // Stored credentials no longer work (password changed, revoked key, etc).
      await clearCredentials()
      return null
    }
  })
}
