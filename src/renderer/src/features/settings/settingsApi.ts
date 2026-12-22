import type { AppSettings } from '@shared/types'

export const settingsApi = {
  get: (): Promise<AppSettings> => window.api.settings.get(),
  set: (settings: AppSettings): Promise<void> => window.api.settings.set(settings)
}
