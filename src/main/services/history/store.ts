import { app } from 'electron'
import { mkdir, readFile, writeFile } from 'fs/promises'
import { dirname, join } from 'path'
import type { StandupHistoryEntry } from '@shared/types'

const MAX_ENTRIES = 100

function historyPath(): string {
  return join(app.getPath('userData'), 'history.json')
}

async function readAll(): Promise<StandupHistoryEntry[]> {
  try {
    const json = await readFile(historyPath(), 'utf-8')
    return JSON.parse(json) as StandupHistoryEntry[]
  } catch {
    return []
  }
}

async function writeAll(entries: StandupHistoryEntry[]): Promise<void> {
  const path = historyPath()
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, JSON.stringify(entries, null, 2), 'utf-8')
}

export async function listHistory(): Promise<StandupHistoryEntry[]> {
  const entries = await readAll()
  return entries.slice().sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function addHistoryEntry(entry: Omit<StandupHistoryEntry, 'id'>): Promise<StandupHistoryEntry> {
  const entries = await readAll()
  const withId: StandupHistoryEntry = { ...entry, id: crypto.randomUUID() }
  entries.push(withId)
  await writeAll(entries.slice(-MAX_ENTRIES))
  return withId
}

export async function clearHistory(): Promise<void> {
  await writeAll([])
}
