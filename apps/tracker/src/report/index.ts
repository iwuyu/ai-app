export const report = async (url: string, body: any) => {
  const blob = new Blob([JSON.stringify(body)], { type: 'application/json' })
  navigator.sendBeacon(url, blob)
}

export const reportFetch = async (url: string, body: any) => {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    keepalive: true, // 保持连接，避免请求被取消
    body: JSON.stringify(body),
  })
  return response.json()
}