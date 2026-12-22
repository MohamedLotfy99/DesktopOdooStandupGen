import { registerAuthHandlers } from './auth'
import { registerTimesheetsHandlers } from './timesheets'
import { registerStandupHandlers } from './standup'
import { registerSettingsHandlers } from './settings'
import { registerHistoryHandlers } from './history'

/** Registers all ipcMain handlers — one module per domain (see docs/plan for the build order). */
export function registerIpcHandlers(): void {
  registerAuthHandlers()
  registerTimesheetsHandlers()
  registerStandupHandlers()
  registerSettingsHandlers()
  registerHistoryHandlers()
}
