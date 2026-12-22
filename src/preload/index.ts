import { clipboard, contextBridge, ipcRenderer } from 'electron'
import type { IpcApi } from '@shared/ipc'

const api: IpcApi = {
  auth: {
    login: (creds) => ipcRenderer.invoke('auth:login', creds),
    logout: () => ipcRenderer.invoke('auth:logout'),
    restoreSession: () => ipcRenderer.invoke('auth:restoreSession')
  },
  timesheets: {
    fetchGrouped: (range) => ipcRenderer.invoke('timesheets:fetchGrouped', range),
    fetchDefaultRange: () => ipcRenderer.invoke('timesheets:fetchDefaultRange'),
    fetchOpenTasks: () => ipcRenderer.invoke('timesheets:fetchOpenTasks')
  },
  standup: {
    generate: (input) => ipcRenderer.invoke('standup:generate', input)
  },
  settings: {
    get: () => ipcRenderer.invoke('settings:get'),
    set: (settings) => ipcRenderer.invoke('settings:set', settings)
  },
  history: {
    list: () => ipcRenderer.invoke('history:list'),
    add: (entry) => ipcRenderer.invoke('history:add', entry),
    clear: () => ipcRenderer.invoke('history:clear')
  }
}

contextBridge.exposeInMainWorld('api', api)
contextBridge.exposeInMainWorld('clipboard', {
  writeText: (text: string): void => clipboard.writeText(text)
})
