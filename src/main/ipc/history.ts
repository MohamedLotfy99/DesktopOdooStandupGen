import { ipcMain } from 'electron'
import type { StandupHistoryEntry } from '@shared/types'
import { addHistoryEntry, clearHistory, listHistory } from '../services/history/store'

export function registerHistoryHandlers(): void {
  ipcMain.handle('history:list', async (): Promise<StandupHistoryEntry[]> => listHistory())
  ipcMain.handle(
    'history:add',
    async (_e, entry: Omit<StandupHistoryEntry, 'id'>): Promise<StandupHistoryEntry> => addHistoryEntry(entry)
  )
  ipcMain.handle('history:clear', async (): Promise<void> => clearHistory())
}
