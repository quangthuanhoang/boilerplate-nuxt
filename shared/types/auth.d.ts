// auth.d.ts
declare module '#auth-utils' {
  interface User {
    username: string
    memberCompanyId: string
    memberCompanyCode: string
  }

  interface UserSession {
    user: User
    secure: SecureSessionData
    loggedInAt: Date
  }

  interface SecureSessionData {
    crmV1Token: string
    wfmV1Token: string
    mqttToken: string
    accessToken: string
  }
}

export {}
