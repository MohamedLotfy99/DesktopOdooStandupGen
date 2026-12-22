import { app, safeStorage } from 'electron'
import { mkdir, readFile, rm, writeFile } from 'fs/promises'
import { dirname, join } from 'path'
import type { OdooCredentials } from '@shared/types'

function credentialsPath(): string {
  return join(app.getPath('userData'), 'credentials.enc')
}

/** Persists Odoo credentials encrypted with the OS-backed key (DPAPI on Windows via Electron's
 * safeStorage) — no native module, so packaging the .exe for teammates needs no ABI rebuild. */
export async function saveCredentials(creds: OdooCredentials): Promise<void> {
  if (!safeStorage.isEncryptionAvailable()) {
    throw new Error('OS credential encryption is not available on this machine.')
  }
  const encrypted = safeStorage.encryptString(JSON.stringify(creds))
  const path = credentialsPath()
  await mkdir(dirname(path), { recursive: true })
  await writeFile(path, encrypted)
}

export async function loadCredentials(): Promise<OdooCredentials | null> {
  try {
    const encrypted = await readFile(credentialsPath())
    const json = safeStorage.decryptString(encrypted)
    return JSON.parse(json) as OdooCredentials
  } catch {
    return null
  }
}

export async function clearCredentials(): Promise<void> {
  await rm(credentialsPath(), { force: true })
}
