import { ipcMain } from 'electron'
import type { DateRange, GroupedEntry, OpenTask } from '@shared/types'
import { getActiveSession } from '../state/session'
import { fetchDefaultRange, fetchGroupedTimesheets } from '../services/odoo/timesheets'
import { fetchOpenTasks } from '../services/odoo/tasks'

export function registerTimesheetsHandlers(): void {
  ipcMain.handle('timesheets:fetchGrouped', async (_e, range: DateRange): Promise<GroupedEntry[]> => {
    const { client, session } = getActiveSession()
    return fetchGroupedTimesheets(client, session, range)
  })

  ipcMain.handle('timesheets:fetchDefaultRange', async (): Promise<DateRange> => {
    const { client, session } = getActiveSession()
    const today = new Date().toISOString().slice(0, 10)
    return fetchDefaultRange(client, session, today)
  })

  ipcMain.handle('timesheets:fetchOpenTasks', async (): Promise<OpenTask[]> => {
    const { client, session } = getActiveSession()
    return fetchOpenTasks(client, session)
  })
}
