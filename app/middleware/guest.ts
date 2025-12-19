export default defineNuxtRouteMiddleware(async (to, _from) => {
    const {loggedIn} = useUserSession()
    // Chỉ user chua login moi pass
    if (loggedIn.value) {
        return navigateTo('/')
    }
})
