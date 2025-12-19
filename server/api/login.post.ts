import { joinURL } from 'ufo'
import { appendResponseHeader, type H3Event } from 'h3'

type LoginTokenData = {
  access_token: string
  refresh_token?: string
  expires_in?: number
  refresh_expires_in?: number
  mqttToken?: string
  wfmV1Token?: string
}

type LoginResponseBody = {
  userId?: string
  tokenData?: LoginTokenData
}

// const ONE_WEEK = 60 * 60 * 24 * 7

export default defineEventHandler(async (event: H3Event) => {
  const config = useRuntimeConfig(event)
  if (!config.apiUrl) {
    throw createError({ statusCode: 500, statusMessage: 'Missing runtimeConfig.apiUrl' })
  }

  const body = await readBody<LoginSdi>(event)
  const loginUrl = joinURL(config.apiUrl, 'iam/auth/login')

  try {
    const response = await $fetch.raw<LoginResponseBody>(loginUrl, {
      method: 'POST',
      body,
    })
    const data = response._data

    // Forward any Set-Cookie headers from IAM to the client
    const setCookieHeader = typeof response.headers.getSetCookie === 'function'
      ? response.headers.getSetCookie()
      : response.headers.get('set-cookie')

    if (setCookieHeader) {
      const cookies = Array.isArray(setCookieHeader) ? setCookieHeader : [setCookieHeader]
      cookies.forEach(cookie => appendResponseHeader(event, 'set-cookie', cookie))
    }

    if (!data?.userId || !data.tokenData?.access_token) {
      throw createError({ statusCode: 401, statusMessage: 'Đăng nhập thất bại' })
    }

    const tokenData = data.tokenData
    await setUserSession(event, {
      user: {
        username: body.username,
        clientId: body.clientId,
      },
      /*secure: {
        accessToken: tokenData.access_token,
        mqttToken: tokenData.mqttToken,
        refreshToken: tokenData.refresh_token,
        wfmV1Token: tokenData.wfmV1Token,
      },*/
    })

    /*if (tokenData.refresh_token) {
      setCookie(event, 'refreshToken', tokenData.refresh_token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: Number(tokenData.refresh_expires_in) || ONE_WEEK,
      })
    }*/

    return {
      user: {
        username: body.username,
        clientId: body.clientId,
      },
      tokens: {
        accessToken: tokenData.access_token,
        refreshToken: tokenData.refresh_token,
        expiresIn: tokenData.expires_in,
        refreshExpiresIn: tokenData.refresh_expires_in,
        mqttToken: tokenData.mqttToken,
        wfmV1Token: tokenData.wfmV1Token,
      },
    }
  }
  catch (error: any) {
    throw createError({
      statusCode: error?.statusCode || error?.response?.status || 401,
      message: error?.data?.message || error?.response?._data?.message || 'Đăng nhập thất bại',
    })
  }
})
