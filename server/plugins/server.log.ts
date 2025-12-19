import { randomUUID } from 'node:crypto'

export default defineNitroPlugin((nitroApp) => {
  // Chạy đầu mỗi request (API + page)
  nitroApp.hooks.hook('request', (event) => {

    const { req, res } = event.node

    // Chỉ log những request /api/*
    if (!event.path.startsWith("/api/")) return

    const requestId = (req.headers['x-request-id'] as string | undefined) || randomUUID()

    // Lưu context để dùng ở chỗ khác (API handler, afterResponse…)
    // Nếu dùng TS thì bạn có thể khai báo type mở rộng, ở đây mình dùng tạm @ts-ignore
    event.context.requestId = requestId
    event.context.startTime = Date.now()

    // Gửi lại cho client, tiện trace từ FE ↔ BE
    res.setHeader('x-request-id', requestId)
  })

  // Chạy sau khi response đã gửi xong (include API)
  nitroApp.hooks.hook('afterResponse', (event) => {
    const { req, res } = event.node

    // Chỉ API
    if (!event.path.startsWith("/api/") || event.path.startsWith("/api/_auth/")) return

    const requestId = event.context.requestId as string | undefined
    const startTime = event.context.startTime as number | undefined
    const durationMs = startTime ? Date.now() - startTime : undefined

    const log = {
      level: 'info',
      type: 'http_request',
      timestamp: new Date().toISOString(),
      requestId,
      method: req.method,
      path: event.path, // VD: /api/users
      statusCode: res.statusCode,
      durationMs,
      ip:
        (req.headers['x-forwarded-for'] as string | undefined)
        || req.socket.remoteAddress,
      userAgent: req.headers['user-agent'],
    }

    // Structured log dạng JSON – rất dễ grep / đưa lên log system
    console.log(JSON.stringify(log))
  })
})
