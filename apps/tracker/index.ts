import { reportPv } from '@/pv'
import { getFingerprint } from '@/uv'
import { reportEvent } from '@/event'
import { reportError } from '@/error'
import { reportPerformance } from '@/performance'
import type { TrackerConfig } from '@en/common/tracker'
import { reportFetch } from '@/report'

export class Tracker {
  private config: TrackerConfig
  private visitorId: string | null = null // 访客ID
  private initPromise: Promise<void> | null = null // 初始化Promise

  constructor(config: TrackerConfig) {
    this.config = config
    this.init() // 初始化
  }

  // protected 允许内部和子类调用
  protected async init() {
    if (this.initPromise) {
      return this.initPromise
    }
    this.initPromise = (async () => {
      let config = this.config

      // 获取指纹
      this.visitorId = await getFingerprint(config)

      // 事件上报
      reportEvent(this.visitorId, config)

      // 错误上报
      reportError(this.visitorId, config)

      // 页面上报
      reportPv(this.visitorId, config)

      // 性能上报
      reportPerformance(this.visitorId, config)
    })()
    return this.initPromise
  }

  public async setUserId(userId: string) {
    await this.init()
    let url = this.config.baseUrl + this.config.uv.updateApi
    await reportFetch(url, {
      visitorId: this.visitorId!,
      userId,
    })
  }
}
