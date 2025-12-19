import { defineStore } from 'pinia'
import { iamService } from '~/services/iamService'

export const useAppAuthStore = defineStore('appAuthStore', () => {
  const user = ref(null)
  const isLoggedIn = ref(false)
  const authorization = ref(null)

  const fetchUser = async () => {
    const { loggedIn } = useUserSession()
    if (loggedIn.value) {
      const data = await iamService.fetchUser()
      // console.log('Data', data.value)
      if (data.value) {
        user.value = data.value
        isLoggedIn.value = true
        authorization.value = data.value.authorization.filter(item => item.type === 'web').map(item => item.uri)
        // console.log('authorization', authorization.value)
      }
    }
  }

  const logout =  () => {
    user.value = null
    isLoggedIn.value = false
    authorization.value = null
  }

  return {
    user,
    isLoggedIn,
    authorization,
    fetchUser,
    logout,
  }
})
