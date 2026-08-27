import { onINP, onCLS } from 'web-vitals'
import type { PerformanceDto, TrackerConfig } from '@en/common/tracker'
import { report } from "@/report";

export const reportPerformance = async (visitorId: string, config: TrackerConfig) => {
  // 性能上报接口
  let url = config.baseUrl + config.performance.api

  let fp = 0 // FP 首次绘制时间
  let fcp = 0 // FCP 首次内容绘制时间
  let lcp = 0 // LCP 最大内容绘制时间
  let inp = 0 // INP 交互性能指标
  let cls = 0 // CLS 累计布局偏移量

  // FP 和 FCP
  let performanceEntries = performance.getEntriesByType("paint")

  const fpEntry = performanceEntries.find((entry) => entry.name === 'first-paint')
  if (fpEntry) {
    fp = fpEntry.startTime
  }

  const fcpEntry = performanceEntries.find((entry) => entry.name === 'first-contentful-paint')
  if (fcpEntry) {
    fcp = fcpEntry.startTime
  }

  let lcpPromise = new Promise<{lcpTime: number, lcpObserver: PerformanceObserver}>((resolve) => {
    const lcpObserver = new PerformanceObserver((entryList) => {
      resolve({
        lcpTime: entryList.getEntries().at(-1).startTime || 0,
        lcpObserver,
      })
    })
    lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true }) // buffered 历史记录和新的 LCP 都会监听
  })
  const { lcpTime, lcpObserver } = await lcpPromise
  lcpObserver.disconnect()
  lcp = lcpTime

  // INP
  onINP((metric) => {
    inp = metric.value
  })

  // CLS
  onCLS((metric) => {
    cls = metric.value
  })

  window.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      const body: PerformanceDto = {
        visitorId,
        fp,
        fcp,
        lcp,
        inp,
        cls,
      }
      // 上报性能
      report(url, body)
    }
  }, { once: true })
}
