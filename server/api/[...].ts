import { defineEventHandler, proxyRequest } from 'h3'
import { joinURL } from 'ufo'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const prefix = '/api/'

  const baseURL = config.apiUrl
  if (!baseURL) {
    throw new Error('apiURL is not configured')
  }

  // Bỏ phần prefix (/api/) khỏi event.path
  const path = event.path.startsWith(prefix) ? event.path.slice(prefix.length) : event.path
  const target = joinURL(baseURL, path)

  const headers: Record<string, string> = {
    'Content-Type': 'application/json;charset=UTF-8',
  }

  // Trường hợp upload file
  if (event.node.req.headers['content-type']?.startsWith('multipart/form-data')) {
    headers['Content-Type'] = event.node.req.headers['content-type']
  }

  // Loại bỏ nuxt-session khỏi cookie trước khi gửi cho proxy
  if (event.node.req.headers.cookie && event.node.req.headers.cookie.includes('nuxt-session=')) {
    const cookies = event.node.req.headers.cookie
        .split(';')
        .map((c: string) => c.trim())
        .filter((c: string) => !c.startsWith('nuxt-session='))
    headers['Cookie'] = cookies.join('; ')
  }
  // console.log('Headers:', headers)
  return await proxyRequest(event, target, {
    fetchOptions: {
      headers: headers,
    },
  })
})
