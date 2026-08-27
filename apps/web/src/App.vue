<template>
  <RouterView></RouterView>
  <Search />
  <Login />
</template>
<script setup lang="ts">
import { provide, ref, watch } from 'vue'
import { RouterView } from 'vue-router'
import Search from '@/components/Search/index.vue'
import Login from '@/components/Login/index.vue'
import { IS_SHOW_LOGIN } from '@/components/Login/type'
import { useSocket } from '@/hooks/useSocket'
import { useUserStore } from '@/stores/user'
import { Tracker } from '@en/tracker'
const tracker = new Tracker({
  baseUrl: '/api/v1',
  uv: {
    api: '/tracker/uv',
    updateApi: '/tracker/update-uv',
  },
  pv: {
    api: '/tracker/pv',
  },
  event: {
    api: '/tracker/event',
  },
  error: {
    api: '/tracker/error',
  },
  performance: {
    api: '/tracker/performance', 
  },
})

provide(IS_SHOW_LOGIN, ref(false))

const { connect, disconnect } = useSocket()
const userStore = useUserStore()

watch(() => userStore.user?.id, (newUser) => {
  if (newUser) {
    tracker.setUserId(newUser)
    connect()
  } else {
    disconnect()
  }
}, { immediate: true })
</script>
