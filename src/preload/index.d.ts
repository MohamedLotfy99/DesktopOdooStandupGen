import type { IpcApi } from '@shared/ipc'

declare global {
  interface Window {
    api: IpcApi
    clipboard: { writeText(text: string): void }
  }
}
