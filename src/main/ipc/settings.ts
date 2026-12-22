import { ipcMain } from 'electron'
import type { AppSettings } from '@shared/types'
import { getSettings, setSettings } from '../services/settings/store'

export function registerSettingsHandlers(): void {
  ipcMain.handle('settings:get', async (): Promise<AppSettings> => getSettings())
  ipcMain.handle('settings:set', async (_e, settings: AppSettings): Promise<void> => setSettings(settings))
}
