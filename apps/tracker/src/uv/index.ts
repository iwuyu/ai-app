import FingerprintJS from '@fingerprintjs/fingerprintjs'
import { UAParser } from 'ua-parser-js'
import type { UvDto, TrackerConfig } from '@en/common/tracker'
import { reportFetch } from '@/report'

export const getBrowserInfo = () => {
  const ua = new UAParser()
  return {
    browser: ua.getBrowser().name,
    os: ua.getOS().name,
    device: ua.getDevice().type || 'desktop',
  }
}

export const getFingerprint = async (config: TrackerConfig) => {
  const browserInfo = getBrowserInfo()
  const fp = await FingerprintJS.load()
  const fpResult = await fp.get()
  const body: UvDto = {
    ...browserInfo,
    anonymousId: fpResult.visitorId,
  }
  // 上报给后端
  let url = config.baseUrl + config.uv.api
  const res = await reportFetch(url, body)
  return res.data // 返回后端返回的f访客ID
}