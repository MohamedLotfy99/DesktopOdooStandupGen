import { ipcMain } from 'electron'
import type { GroupedEntry } from '@shared/types'
import { getSettings } from '../services/settings/store'
import { createAiProvider, TemplateFallbackProvider } from '../services/ai'
import type { GroupedEntryWithUrl } from '../services/ai/types'
import { getActiveSession } from '../state/session'
import { buildTaskUrl } from '../services/odoo/taskUrl'

interface GenerateInput {
  yesterday: GroupedEntry[]
  todayFromTimesheet: GroupedEntry[]
  todayManualText: string
}

function withTaskUrls(entries: GroupedEntry[], baseUrl: string): GroupedEntryWithUrl[] {
  return entries.map((entry) => ({
    ...entry,
    taskUrl: entry.taskId ? buildTaskUrl(baseUrl, entry.taskId) : null
  }))
}

export function registerStandupHandlers(): void {
  ipcMain.handle(
    'standup:generate',
    async (_e, input: GenerateInput): Promise<{ text: string; usedAi: boolean; aiError?: string }> => {
      const settings = await getSettings()
      const provider = createAiProvider(settings.ai)
      const { session } = getActiveSession()
      const promptInput = {
        yesterday: withTaskUrls(input.yesterday, session.url),
        todayGrouped: withTaskUrls(input.todayFromTimesheet, session.url),
        todayManualText: input.todayManualText,
        promptTemplate: settings.ai.promptTemplate
      }

      if (!provider) {
        const text = await new TemplateFallbackProvider().generateStandup(promptInput)
        return { text, usedAi: false, aiError: 'No AI provider configured in Settings.' }
      }

      try {
        const text = await provider.generateStandup(promptInput)
        return { text, usedAi: true }
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err)
        console.error('AI generation failed, falling back to template:', message)
        const text = await new TemplateFallbackProvider().generateStandup(promptInput)
        return { text, usedAi: false, aiError: message }
      }
    }
  )
}
