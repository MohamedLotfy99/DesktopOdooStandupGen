import type { OdooCredentials, OdooSession } from '@shared/types'

export const authApi = {
  login: (creds: OdooCredentials): Promise<OdooSession> => window.api.auth.login(creds),
  logout: (): Promise<void> => window.api.auth.logout(),
  restoreSession: (): Promise<OdooSession | null> => window.api.auth.restoreSession()
}
