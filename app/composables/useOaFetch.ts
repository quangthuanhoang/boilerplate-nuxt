import { message } from 'ant-design-vue'

export async function useOaFetch<DataT, ErrorT>(
  url: string | Request | Ref<string | Request> | (() => string | Request),
  options?: UseFetchOptions<DataT>,
): Promise<AsyncData<DataT, ErrorT>> {
  const defaultOptions = {
    onRequest({ request, options }) {
      // Set the request headers
      // note that this relies on ofetch >= 1.4.0 - you may need to refresh your lockfile
      // options.headers.set('Authorization', '...')
    },
    onRequestError({ request, options, error }) {
      // message.error(error._data.message || error)
    },
    onResponse({ request, response, options }) {
      // Process the response data
      // localStorage.setItem('token', response._data.token)
      // console.log('response', response)
    },
    onResponseError({ response }) {
      message.error(response._data.message)
      // Handle the response  errors
      if (response.status === 401) {
        const { clear } = useUserSession()
        clear()
        return navigateTo('/auth/login')
      }
      console.log(response._data)
    },
  }
  return await useFetch(url, { ...defaultOptions, ...options })
}
