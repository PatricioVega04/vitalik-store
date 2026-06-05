export default defineNuxtRouteMiddleware(() => {
  
  const user = useSupabaseUser()
  const route = useRoute()

  if (
    !user.value &&
    route.path.startsWith('/admin') &&
    route.path !== '/admin/login'
  ) {
    return navigateTo('/admin/login')
  }
})