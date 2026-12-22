import type { DateRange, GroupedEntry, OpenTask } from '@shared/types'

export const timesheetsApi = {
  fetchGrouped: (range: DateRange): Promise<GroupedEntry[]> => window.api.timesheets.fetchGrouped(range),
  fetchDefaultRange: (): Promise<DateRange> => window.api.timesheets.fetchDefaultRange(),
  fetchOpenTasks: (): Promise<OpenTask[]> => window.api.timesheets.fetchOpenTasks()
}
