export interface Options {
  rate?: number // 语速 0-1
  volume?: number // 音量 0-1
  pitch?: number // 语调 0-2
  lang?: string // 语言
}

let instance: SpeechSynthesisUtterance | null = null

const getInstance = (options: Options) => {
  if (!instance) {
    instance = new SpeechSynthesisUtterance()
  }
  const { rate = 0.8, volume = 1, pitch = 0.9, lang = 'zh-CN' } = options
  instance.rate = rate
  instance.volume = volume
  instance.pitch = pitch
  instance.lang = lang

  return instance
}

export const useAudio = (options: Options) => {
  const pronounce = getInstance(options)

  const playAudio = (word: string) => {
    pronounce.text = word
    speechSynthesis.speak(pronounce)
  }

  return {
    playAudio
  }
}