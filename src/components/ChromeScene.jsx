import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { siteConfig } from '../data/siteConfig'

const SOFTBOXES = [
  { pos: [-4, 1, 2], scale: [7, 9, 1], color: 0x0c477f, intensity: 6.0 },
  { pos: [-3.2, -0.8, -4], scale: [3.2, 6, 1], color: 0x17c1fe, intensity: 1.8 },
  { pos: [0, 4, 0.5], scale: [6, 2.5, 1], color: 0xffffff, intensity: 1.4 },
  { pos: [3, 0, 3], scale: [2.4, 6, 1], color: 0x0c477f, intensity: 2.8 },
  { pos: [2.5, -1, -4], scale: [2.5, 5, 1], color: 0x0c477f, intensity: 3.5 },
  { pos: [-1.3, 0.8, -5], scale: [4.5, 7, 1], color: 0xffffff, intensity: 2.0 },
  { pos: [2.7, -0.9, 5], scale: [3.5, 5, 1], color: 0x17c1fe, intensity: 2.2 },
]

function createSoftboxTextureMaterial(colorHex, intensity) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec2 vUv;
      void main() {
        vec2 edge = abs(vUv * 2.0 - 1.0);
        float falloff = (1.0 - smoothstep(0.4, 1.0, edge.x)) * (1.0 - smoothstep(0.55, 1.0, edge.y));
        gl_FragColor = vec4(uColor * uIntensity * falloff, 1.0);
      }
    `,
  })
}

export function ChromeScene({
  storyProgress = 0,
  orbitActive = false,
  orbitAriaLabel = 'Rotate 3D logo',
  style,
  className = '',
}) {
  const containerRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [dragging, setDragging] = useState(false)
  const progressRef = useRef(storyProgress)
  progressRef.current = storyProgress

  const orbitRef = useRef({
    yaw: 0,
    pitch: 0,
    targetYaw: 0,
    targetPitch: 0,
    pointerX: 0,
    pointerY: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
  })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let disposed = false
    let rafId = 0
    let renderer
    let cubeRT

    try {
      const fov = (2 * Math.atan(1.36 * Math.tan((16 * Math.PI) / 180)) * 180) / Math.PI
      const width = container.clientWidth || 500
      const height = container.clientHeight || 500

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        stencil: false,
        powerPreference: 'high-performance',
      })
      renderer.setClearColor(0x000000, 0)
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.1
      const dpr = window.devicePixelRatio || 1
      renderer.setPixelRatio(dpr <= 3 ? dpr : 2)
      renderer.setSize(width, height)
      container.appendChild(renderer.domElement)

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 30)
      const isMobile = window.innerWidth <= 800
      camera.position.set(0, 0, isMobile ? 6.4 : 6.1)

      // Procedural 7-plane studio environment map
      const envScene = new THREE.Scene()
      envScene.background = new THREE.Color(0x000000)
      const planeGeo = new THREE.PlaneGeometry(1, 1)
      SOFTBOXES.forEach((box) => {
        const mesh = new THREE.Mesh(
          planeGeo,
          createSoftboxTextureMaterial(box.color, box.intensity)
        )
        mesh.position.set(...box.pos)
        mesh.scale.set(...box.scale)
        mesh.lookAt(0, 0, 0)
        envScene.add(mesh)
      })

      cubeRT = new THREE.WebGLCubeRenderTarget(512, {
        type: THREE.HalfFloatType,
        generateMipmaps: true,
        minFilter: THREE.LinearMipmapLinearFilter,
      })
      const cubeCamera = new THREE.CubeCamera(0.1, 30, cubeRT)
      cubeCamera.update(renderer, envScene)

      const chromeMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 1,
        roughness: 0.1,
        envMap: cubeRT.texture,
        envMapIntensity: 1.2,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
      })

      const pivot = new THREE.Group()
      scene.add(pivot)

      const loader = new GLTFLoader()
      loader.load(
        siteConfig.brand.chromeModelUrl,
        (gltf) => {
          if (disposed) return
          const model = gltf.scene
          model.traverse((child) => {
            if (child.isMesh) {
              child.material = chromeMaterial
            }
          })
          const box = new THREE.Box3().setFromObject(model)
          const center = box.getCenter(new THREE.Vector3())
          const size = box.getSize(new THREE.Vector3())
          const maxAxis = Math.max(size.x, size.y, size.z) || 1
          const scale = 2 / maxAxis
          model.position.sub(center)
          pivot.add(model)
          pivot.scale.setScalar(scale)
          setReady(true)
        },
        undefined,
        () => {
          // Keep fallback visible on load failure
        }
      )

      const handleResize = () => {
        if (!container || !renderer) return
        const w = container.clientWidth || 500
        const h = container.clientHeight || 500
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setSize(w, h)
      }

      const handlePointerMove = (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1
        const ny = (e.clientY / window.innerHeight) * 2 - 1
        orbitRef.current.pointerX = nx
        orbitRef.current.pointerY = ny
      }

      window.addEventListener('resize', handleResize)
      window.addEventListener('pointermove', handlePointerMove, { passive: true })

      let lastTime = performance.now()
      let spin = 0

      const animate = (now) => {
        if (disposed) return
        try {
          const dt = Math.min((now - lastTime) / 1000, 0.05)
          lastTime = now

          const o = orbitRef.current
          o.yaw += (o.targetYaw - o.yaw) * 0.12
          o.pitch += (o.targetPitch - o.pitch) * 0.12

          const prog = progressRef.current
          if (prog > 0.0001 && !o.isDragging) {
            spin += ((2 * Math.PI) / 24) * dt
          } else if (prog <= 0.0001) {
            spin += (0 - spin) * 0.06
          }

          const mobile = window.innerWidth <= 800
          const baseZ = mobile ? 6.4 : 6.1
          camera.position.set(0.34 * o.pointerX, -0.2 * o.pointerY, baseZ)
          camera.lookAt(0, 0, 0)

          pivot.rotation.set(
            -0.139 + 0.035 * o.pointerY + o.pitch,
            0.729 + 0.055 * o.pointerX + spin + o.yaw,
            0
          )

          renderer.render(scene, camera)
          rafId = requestAnimationFrame(animate)
        } catch {
          disposed = true
        }
      }

      rafId = requestAnimationFrame(animate)

      return () => {
        disposed = true
        cancelAnimationFrame(rafId)
        window.removeEventListener('resize', handleResize)
        window.removeEventListener('pointermove', handlePointerMove)
        if (cubeRT) cubeRT.dispose()
        if (renderer) {
          renderer.dispose()
          renderer.domElement.remove()
        }
      }
    } catch {
      return undefined
    }
  }, [])

  const onPointerDown = (e) => {
    if (!orbitActive) return
    e.currentTarget.setPointerCapture(e.pointerId)
    orbitRef.current.isDragging = true
    orbitRef.current.lastX = e.clientX
    orbitRef.current.lastY = e.clientY
    setDragging(true)
  }

  const onPointerMove = (e) => {
    const o = orbitRef.current
    if (!o.isDragging) return
    const dx = e.clientX - o.lastX
    const dy = e.clientY - o.lastY
    o.lastX = e.clientX
    o.lastY = e.clientY
    o.targetYaw += dx * 0.01
    o.targetPitch = Math.max(-0.75, Math.min(0.75, o.targetPitch + dy * 0.01))
  }

  const onPointerUp = (e) => {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    orbitRef.current.isDragging = false
    setDragging(false)
  }

  const onKeyDown = (e) => {
    if (!orbitActive) return
    const o = orbitRef.current
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      o.targetYaw -= 0.25
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      o.targetYaw += 0.25
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      o.targetPitch = Math.max(-0.75, o.targetPitch - 0.15)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      o.targetPitch = Math.min(0.75, o.targetPitch + 0.15)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      o.targetYaw = 0
      o.targetPitch = 0
    }
  }

  return (
    <div className={`hero-chrome ${className}`.trim()} style={style}>
      <div className={`chrome-crop ${ready ? 'chrome-hidden' : ''}`}>
        <picture>
          <source
            media="(max-width: 800px)"
            srcSet={siteConfig.brand.chromeFallbackMobile}
          />
          <img src={siteConfig.brand.chromeFallbackDesktop} alt="" />
        </picture>
      </div>

      <div
        ref={containerRef}
        className={`chrome-model ${ready ? 'is-ready' : ''}`}
      />

      <button
        type="button"
        className={`chrome-orbit-control ${dragging ? 'is-dragging' : ''}`}
        aria-label={orbitAriaLabel}
        inert={!orbitActive ? true : undefined}
        tabIndex={orbitActive ? 0 : -1}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      />
    </div>
  )
}
