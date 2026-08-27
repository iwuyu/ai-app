import type { ErrorDto, TrackerConfig } from "@en/common/tracker";
import { report } from "@/report";

export const reportError = (visitorId: string, config: TrackerConfig) => {

  // 错误上报接口
  let url = config.baseUrl + config.error.api

  // 捕获全局js错误
  window.addEventListener('error', (e: ErrorEvent) => {
    const body: ErrorDto = {
      visitorId,
      error: 'js', // 错误类型
      message: e.message, // 错误信息
      stack: e.error.stack, // 错误堆栈
      url: e.filename, // 错误文件
    }
    // 上报js错误
    report(url, body)
  })

  // 捕获全局promise错误
  window.addEventListener('unhandledrejection', (e: PromiseRejectionEvent) => {
    const isError = e.reason instanceof Error
    const body: ErrorDto = {
      visitorId,
      error: 'promise', // 错误类型
      message: isError ? e.reason.message : JSON.stringify(e.reason), // 错误信息
      stack: isError ? e.reason.stack : 'Promise Rejection', // 错误堆栈
      url: window.location.href, // 当前页面URL
    }

    // 上报promise错误
    report(url, body)
  })
}