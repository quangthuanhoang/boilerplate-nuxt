interface AppClient {
  id: string
  name: string
  description: string
  status: number
  masterClient: boolean
  code: string
  url: string
}

interface AppUser {
  userId: string
  birthday: string
  email: string
  userName: string
  fullName: string
  staffId: number
  mobile: string
  rqrChangePwd: boolean
  telegramId: string
  authorization: [
    {
      rsId: string
      rsCode: string
      type: string
      uri: string
    },
  ]
  listRole: [
    {
      id: string
      code: string
      name: string
      description: string
    },
  ]
}

interface LoginSdi {
  username: string
  password: string
  clientId: string
  otp: string
  deviceId: string
  deviceName: string
  socketId: string
  authenMethod: number
  transactionId: string
  secure: boolean
}

interface LogoutSdi {
  username: string
  refreshToken: string
  clientId: string
}
