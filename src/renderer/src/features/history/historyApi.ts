import type { StandupHistoryEntry } from '@shared/types'

export const historyApi = {
  list: (): Promise<StandupHistoryEntry[]> => window.api.history.list(),
  add: (entry: Omit<StandupHistoryEntry, 'id'>): Promise<StandupHistoryEntry> => window.api.history.add(entry),
  clear: (): Promise<void> => window.api.history.clear()
}
