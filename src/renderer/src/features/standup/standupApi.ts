import type { GroupedEntry } from '@shared/types'

export const standupApi = {
  generate: (input: {
    yesterday: GroupedEntry[]
    todayFromTimesheet: GroupedEntry[]
    todayManualText: string
  }): Promise<{ text: string; usedAi: boolean; aiError?: string }> => window.api.standup.generate(input)
}
