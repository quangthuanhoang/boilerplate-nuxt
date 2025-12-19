export const iamService = {
  fetchClients: async () => {
    const { data } = await useOaFetch('/api/iam/clients')
    return data
  },
  login: async (payload: LoginSdi) => {
    const { data } = await useOaFetch('/api/iam/auth/login', {
      method: 'POST',
      body: payload,
    })
    console.log('Login success', data)
    return data
  },
  logout: async () => {
    const { data } = await useOaFetch('/api/iam/auth/logout', {
      method: 'POST'
    })
    return data
  },
  fetchUser: async () => {
    try {
      const rs = await useOaFetch('/api/iam/users/userInfo')
      return rs.data
    } catch (error) {
      console.log('Error fetching user', error)
    }
  },
}
