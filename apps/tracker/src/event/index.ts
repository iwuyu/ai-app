import type { EventDto, TrackerConfig } from '@en/common/tracker'
import { report } from "@/report";

export const reportEvent = async (visitorId: string, config: TrackerConfig) => {
  const ButttonName = 'BUTTON'
  const SpanName = 'SPAN'

  // 事件上报接口
  let url = config.baseUrl + config.event.api

  document.addEventListener('click', (e: MouseEvent) => {
    const target = e.target as HTMLElement
    const sendEvent = () => {
      const rect = target.getBoundingClientRect()
      const body: EventDto = {
        visitorId, // 访客ID
        event: e.type, // 事件类型
        payload: {
          x: rect.left.toFixed(2), // 点击位置X坐标
          y: rect.top.toFixed(2), // 点击位置Y坐标
          width: rect.width.toFixed(2), // 元素宽度
          height: rect.height.toFixed(2), // 元素高度
          text: target.textContent, // 元素文本
        },
        url: window.location.href, // 当前页面URL
      }
      // 上报事件
      report(url, body)
    }
    if (target.nodeName === ButttonName || (target.nodeName === SpanName && target.parentElement?.nodeName === ButttonName)) {
      sendEvent()
    }
  })
}
