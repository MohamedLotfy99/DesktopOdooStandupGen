import type {
  AppSettings,
  DateRange,
  GroupedEntry,
  OdooCredentials,
  OdooSession,
  OpenTask,
  StandupHistoryEntry
} from './types'

/** Every renderer<->main call goes through one of these channels — never call Odoo/AI HTTP APIs from the renderer directly. */
export interface IpcApi {
  auth: {
    login(creds: OdooCredentials): Promise<OdooSession>
    logout(): Promise<void>
    restoreSession(): Promise<OdooSession | null>
  }
  timesheets: {
    fetchGrouped(range: DateRange): Promise<GroupedEntry[]>
    fetchDefaultRange(): Promise<DateRange>
    fetchOpenTasks(): Promise<OpenTask[]>
  }
  standup: {
    generate(input: {
      yesterday: GroupedEntry[]
      todayFromTimesheet: GroupedEntry[]
      todayManualText: string
    }): Promise<{ text: string; usedAi: boolean; aiError?: string }>
  }
  settings: {
    get(): Promise<AppSettings>
    set(settings: AppSettings): Promise<void>
  }
  history: {
    list(): Promise<StandupHistoryEntry[]>
    add(entry: Omit<StandupHistoryEntry, 'id'>): Promise<StandupHistoryEntry>
    clear(): Promise<void>
  }
}
