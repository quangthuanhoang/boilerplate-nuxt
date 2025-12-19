import { iamService } from '~/services/iamService'

export const useAppAuth = () => {
  const appAuthStore = useAppAuthStore()

  // Đăng xuất
  const logout = async () => {
    try {
      const { clear: clearSession } = useUserSession()
      await iamService.logout()
      await clearSession()
      appAuthStore.logout()
      return true
    } catch (e) {
      console.log(e)
      return false
    }
  }

  // Lấy thông tin user
  const getUser = async (): Promise<AppUser|null> => {
    if (!appAuthStore.isLoggedIn) {
      await appAuthStore.fetchUser()
    }
    return appAuthStore.user
  }

  // Check quyền
  const hasRole = (role: string) => {
    return role && appAuthStore.isLoggedIn && appAuthStore.authorization?.includes(role)
  }
  return {
    logout,
    getUser,
    hasRole,
  }
}
