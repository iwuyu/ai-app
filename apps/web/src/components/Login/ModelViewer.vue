<template>
  <div class="relative w-[600px] h-full bg-linear-to-br from-gray-800 to-gray-900">
    <canvas class="w-full h-full" ref="canvasRef"></canvas>
    <div class="absolute top-6 left-6">
      <div class="flex items-center gap-2">
        <div
          class="w-10 h-10 bg-linear-to-br from-indigo-500 to-purple-600 rounded-[10px] flex items-center justify-center">
          <span class="text-white font-bold text-xl">E</span>
        </div>
        <span class="text-white text-xl font-bold">English App</span>
      </div>
    </div>
    <!-- 登录/注册切换按钮 -->
    <div class="absolute top-6 right-6">
      <div class="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg p-1">
        <button @click="changeModel('login')" :class="loginClass">
          登录
        </button>
        <button @click="changeModel('register')" :class="registerClass">
          注册
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, useTemplateRef } from 'vue'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { LoginType } from './type'



const type = ref<LoginType>('login')

const canvasRef = useTemplateRef<HTMLCanvasElement>('canvasRef')

const loginClass = computed(() => {
  return type.value === 'login' ? 'bg-indigo-500 text-white shadow-lg px-4 py-2 rounded-md text-sm font-medium transition-all' : 'text-white/70 hover:text-white hover:bg-white/10 px-4 py-2 rounded-md text-sm font-medium transition-all'
})

const registerClass = computed(() => {
  return type.value === 'register' ? 'bg-indigo-500 text-white shadow-lg px-4 py-2 rounded-md text-sm font-medium transition-all' : 'text-white/70 hover:text-white hover:bg-white/10 px-4 py-2 rounded-md text-sm font-medium transition-all'
})

const emits = defineEmits(['changeType'])

const changeModel = (url: 'login' | 'register') => {
  type.value = url
  loadModel(url)
  emits('changeType', url)
}

// 创建场景
const scene = new THREE.Scene()

// 当前模型
let currentModel: THREE.Group | null = null

// 创建动画混合器
let mixer: THREE.AnimationMixer | null = null

// 创建定时器
const timer = new THREE.Timer()

// 加载模型
const loadModel = (url: LoginType) => { 
  const loader = new GLTFLoader()
  loader.load(`/models/${url}/scene.gltf`, (gltf) => {
    // 移除旧模型
    if (currentModel) {
      scene.remove(currentModel)
    }
    currentModel = gltf.scene
    scene.add(currentModel)
    scene.position.y = -0.8
    // 设置模型缩放
    currentModel.scale.set(0.8, 0.8, 0.8)

    // 模型动画
    if (gltf.animations && gltf.animations.length > 0) {
      mixer = new THREE.AnimationMixer(currentModel)
      gltf.animations.forEach(animation => {
        const action = mixer!.clipAction(animation)
        action.play()
      })
    }
  })
}

const initModel = () => {
  // 读取canvas宽高
  const canvas = canvasRef.value
  const width = canvas!.clientWidth
  const height = canvas!.clientHeight

  // 创建相机
  const camera = new THREE.PerspectiveCamera(65, width / height, 0.1, 1000)

  // 设置相机位置
  camera.position.set(1, 0.5, 1)

  // 创建渲染器
  const renderer = new THREE.WebGLRenderer({
    canvas: canvas!,
    antialias: true, // 开启抗锯齿
    alpha: true, // 开启透明通道
    precision: 'highp', // 高精度渲染
    powerPreference: 'high-performance', // 高性能渲染
  })

  // 加载模型
  loadModel(type.value)

  // 设置渲染器大小
  renderer.setSize(width, height)

  // 渲染场景
  renderer.render(scene, camera)

  // 创建轨道控制器
  const controls = new OrbitControls(camera, renderer.domElement)
  const animate = () => {
    requestAnimationFrame(animate)
    // 更新动画
    if (mixer) {
      mixer.update(timer.getDelta())
    }
    scene.rotation.y += 0.002
    controls.update()
    renderer.render(scene, camera)
  }
  animate()
}

onMounted(() => {
  initModel()
})

</script>