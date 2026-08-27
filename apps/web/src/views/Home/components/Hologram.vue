<template>
  <div class="hologram">
    <canvas class="bg-tras" ref="hologramRef">
    </canvas>
  </div>
</template>
<script setup lang="ts">
  import * as THREE from 'three'
  import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js' // gltf模型加载器
  import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js' // 轨道控制器
  import { useTemplateRef, onMounted, ref } from 'vue'

  const hologramRef = useTemplateRef<HTMLCanvasElement>('hologramRef')

  const initThree = () => {
    // 场景 -> 网格(几何 + 材质) + 相机 + 渲染器 + 灯光(可选)
    // 场景 -> 模型(obj、glb、gltf...) + 相机 + 渲染器 + 灯光(可选)
    // 创建场景
    const scene = new THREE.Scene()

    // 创建动画混合器
    let mixer: THREE.AnimationMixer | null = null

    // 创建时钟
    const clock = new THREE.Timer()

    // 创建相机
    // 75度视角，宽高比2/1，1米近裁剪，1000米远裁剪
    const camera = new THREE.PerspectiveCamera(75, 500 / 250, 0.1, 1000)
    // 相机位置
    // 相机位置在场景中心上方10米
    camera.position.set(0, 0, 10)

    // 创建模型加载器
    const loader = new GLTFLoader()
    // 加载模型
    loader.load('/models/hologram/scene.gltf', (gltf) => {
      scene.add(gltf.scene) // 添加模型到场景
      // 模型缩放
      gltf.scene.scale.set(4, 4, 4)
      if (gltf.animations && gltf.animations.length > 0) {
        // 创建动画混合器
        mixer = new THREE.AnimationMixer(gltf.scene)
        // 播放动画
        gltf.animations.forEach((clip) => {
          const action = mixer?.clipAction(clip)
          action?.play()
        })
      }
    })

    // 创建环境光
    const ambientLight = new THREE.AmbientLight(0xffffff, 1)
    scene.add(ambientLight)

    // 创建平行光
    const directionalLight = new THREE.DirectionalLight(0xffffff, 2)
    directionalLight.position.set(5, 10, 7.5)
    scene.add(directionalLight)

    // 创建渲染器
    const renderer = new THREE.WebGLRenderer({
      canvas: hologramRef.value!,
      antialias: true, // 开启抗锯齿
      alpha: true, // 开启透明通道
      precision: 'highp', // 高精度
      powerPreference: 'high-performance', // 高性能模式
    })
    renderer.setSize(500, 250) // 设置渲染器大小
    // 创建轨道控制器
    const controls = new OrbitControls(camera, renderer.domElement)
    const animate = () => {
      requestAnimationFrame(animate)
      const delta = clock.getDelta()
      mixer?.update(delta)
      scene.rotation.y += 0.002
      controls.update() // 更新轨道控制器
      renderer.render(scene, camera) // 渲染场景
    }
    animate()
  }

  onMounted(() => {
    initThree()
  })
</script>
