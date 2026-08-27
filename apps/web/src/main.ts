import '@/assets/base.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import focusPlugin from './directives/focus'

import App from './App.vue'
import router from './router'

const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate) // 开启pinia持久化状态
app.use(pinia)
app.use(ElementPlus, {
  locale: zhCn,
})
app.use(router)
app.use(focusPlugin)

app.mount('#app')
