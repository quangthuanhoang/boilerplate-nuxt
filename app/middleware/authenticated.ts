export default defineNuxtRouteMiddleware(async (to, _from) => {
  const allowPaths = ['/auth/login']
  if (allowPaths.includes(to.path)) return

  const { loggedIn } = useUserSession()
  // Chỉ user đã đăng nhập mới được truy cập vào app
  if (!loggedIn.value) {
    return navigateTo('/auth/login')
  }

  const { hasRole, getUser } = useAppAuth()
  await getUser()
  if (!hasRole(to.path)) {
    const err = createError({ statusCode: 403, statusMessage: 'Bạn không có quyền!' })
    showError(err) // forces Nuxt to render app/error.vue
    return abortNavigation(err)
  }
})
