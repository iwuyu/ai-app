import type { PvDto, TrackerConfig } from '@en/common/tracker'
import { report } from "@/report";

const reportView = (visitorId: string, config: TrackerConfig) => {
  // 页面上报接口
  let url = config.baseUrl + config.pv.api
  const isHash = window.location.href.includes('#')
  const body: PvDto = {
    visitorId,
    url: window.location.protocol + '//' + window.location.host,
    referrer: document.referrer,
    path: isHash ? '/' + window.location.hash : window.location.pathname,
  }
  // 上报页面访问
  report(url, body)
}

export const reportPv = (visitorId: string, config: TrackerConfig) => {
  // 初始化时上报一次
  reportView(visitorId, config)

  // 路由的模式 hash history
  window.addEventListener('hashchange', (e) => {
    reportView(visitorId, config)
  })

  // popstate 前进和后退
  // 但 router.push 和 router.replace 不会触发 popstate 事件
  window.addEventListener('popstate', (e) => {
    reportView(visitorId, config)
  })

  // 获取原始的 pushState 方法
  const originalPushState = history.pushState
  // 重写 pushState 方法
  history.pushState = function () {
    originalPushState.apply(this, arguments)
    reportView(visitorId, config)
  }

  // 获取原始的 replaceState 方法
  const originalReplaceState = history.replaceState
  // 重写 replaceState 方法
  history.replaceState = function () {
    originalReplaceState.apply(this, arguments)
    reportView(visitorId, config)
  }
}