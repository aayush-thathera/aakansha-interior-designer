import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useLoader, useThree, type ThreeEvent } from '@react-three/fiber'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import bake from './camera.json'
import { lit, type LightUniforms } from '../shared/lightMaterial'

export interface SceneProps {
  day: boolean; lamps: boolean; active: boolean
  onReady: () => void; onLost: () => void; onLamps: () => void; onMaterial: (name: string) => void
}
const NAMES: Record<string, string> = {
  marble: 'Honed marble floor', walnut: 'Fluted walnut wall', boucle: 'Curved sofa in wool bouclé', umber: 'Lounge chair in umber wool', travertine: 'Travertine',
  linen: 'Sheer linen', plaster: 'Hand-finished plaster', rug: 'Hand-tufted wool rug', darkstone: 'Dark polished stone', bronze: 'Blackened bronze', brass: 'Brushed brass',
  opal: 'Opal pendants, select to switch the lamps', lampgeo: 'Floor lamp, select to switch the lamps', shade: 'Floor lamp, select to switch the lamps', pendant: 'Opal pendants, select to switch the lamps',
}
const LAMP_PARTS = new Set(['lampgeo', 'shade', 'pendant', 'opal'])
const GLOW = new Set(['opal', 'shade'])
const ZOOM = 0.9 // The live view sits inside the traced frame, leaving room to move.
const bitmap = (l: THREE.Loader) => (l as THREE.ImageBitmapLoader).setOptions({ imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' })

function Room({ day, lamps, active, onReady, onLamps, onMaterial }: Omit<SceneProps, 'onLost'>) {
  const { gl, scene, camera, size, invalidate } = useThree()
  const gltf = useLoader(GLTFLoader, '/hero/salon.glb')
  const [sunImg, lampImg] = useLoader(THREE.ImageBitmapLoader, ['/hero/light-sun.webp', '/hero/light-lamp.webp'], bitmap)
  const pointer = useRef({ x: 0, y: 0 })
  const now = useRef({ x: 0, y: 0, z: 0, day: day ? 1 : 0, lamp: lamps ? 1 : 0 })
  const lastPick = useRef(0)

  const { root, uniforms, mats, cam } = useMemo(() => {
    const tex = (img: ImageBitmap) => {
      const t = new THREE.Texture(img)
      t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true
      return t
    }
    const cam = new THREE.PerspectiveCamera(bake.fov, bake.aspect, 0.1, 30)
    cam.position.fromArray(bake.pos); cam.lookAt(new THREE.Vector3().fromArray(bake.target)); cam.updateMatrixWorld()
    const uniforms: LightUniforms = {
      uSun: { value: tex(sunImg) }, uLamp: { value: tex(lampImg) }, uDepth: { value: null },
      uBake: { value: cam.projectionMatrix.clone().multiply(cam.matrixWorldInverse) }, uDay: { value: 0 }, uLampOn: { value: 1 },
    }
    const root = gltf.scene.clone(true)
    const mats: THREE.Material[] = []
    root.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (!mesh.isMesh) return
      mesh.material = lit(mesh.material as THREE.MeshStandardMaterial, uniforms, GLOW.has(mesh.name)); mats.push(mesh.material)
      mesh.matrixAutoUpdate = false; mesh.updateMatrix()
    })
    return { root, uniforms, mats, cam }
  }, [gltf, sunImg, lampImg])

  // What the tracing camera could see, drawn once. Everything on the graphics card is released on leaving.
  useLayoutEffect(() => {
    const depth = new THREE.WebGLRenderTarget(1600, 900, { depthTexture: new THREE.DepthTexture(1600, 900, THREE.UnsignedIntType) })
    const plain = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false })
    const parent = root.parent, temp = new THREE.Scene()
    temp.overrideMaterial = plain; temp.add(root)
    gl.setRenderTarget(depth); gl.clear(); gl.render(temp, cam); gl.setRenderTarget(null)
    temp.remove(root); parent?.add(root); plain.dispose()
    uniforms.uDepth.value = depth.depthTexture
    invalidate()
    return () => {
      mats.forEach((m) => m.dispose()); depth.depthTexture?.dispose(); depth.dispose(); uniforms.uSun.value.dispose(); uniforms.uLamp.value.dispose()
      root.traverse((o) => (o as THREE.Mesh).geometry?.dispose())
    }
  }, [gl, root, cam, mats, uniforms, invalidate])
  useEffect(() => { invalidate() }, [day, lamps, active, invalidate])
  useLayoutEffect(() => {
    const cam = camera as THREE.PerspectiveCamera
    const aspect = size.width / size.height
    const v = Math.tan(THREE.MathUtils.degToRad(bake.fov / 2)) * ZOOM
    cam.fov = THREE.MathUtils.radToDeg(2 * Math.atan(aspect > bake.aspect ? (v * bake.aspect) / aspect : v))
    cam.aspect = aspect; cam.near = 0.1; cam.far = 30; cam.updateProjectionMatrix(); invalidate()
  }, [camera, size, invalidate])
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!active) return
      pointer.current = { x: (e.clientX / innerWidth) * 2 - 1, y: (e.clientY / innerHeight) * 2 - 1 }
      invalidate()
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [active, invalidate])

  const first = useRef(true)
  const base = useMemo(() => ({ pos: new THREE.Vector3().fromArray(bake.pos), look: new THREE.Vector3().fromArray(bake.target) }), [])
  useFrame((_, delta) => {
    const dt = Math.min(delta, 1 / 30), n = now.current, p = pointer.current
    const step = (from: number, to: number, rate: number) => (Math.abs(to - from) < 0.0008 ? to : from + (to - from) * (1 - Math.exp(-rate * dt)))
    n.x = step(n.x, p.x * 0.2, 2.6); n.y = step(n.y, -p.y * 0.06, 2.6)
    // The arrival: from the framed still, one slow step into the room as daylight comes.
    const arrive = day || n.z < 0 ? -0.42 : 0
    n.z = step(n.z, arrive, 1.1)
    n.day = step(n.day, day ? 1 : 0, 2.1); n.lamp = step(n.lamp, lamps ? 1 : 0, 6)
    camera.position.set(base.pos.x + n.x, base.pos.y + n.y, base.pos.z + n.z)
    camera.lookAt(base.look)
    uniforms.uDay.value = n.day * n.day * (3 - 2 * n.day); uniforms.uLampOn.value = n.lamp
    if (first.current) { first.current = false; requestAnimationFrame(() => requestAnimationFrame(onReady)) }
    // Ask for another frame only while something is still moving.
    if (n.x !== p.x * 0.2 || n.y !== -p.y * 0.06 || n.z !== arrive || n.day !== (day ? 1 : 0) || n.lamp !== (lamps ? 1 : 0)) invalidate()
  })

  useEffect(() => { scene.matrixAutoUpdate = false }, [scene])
  const pick = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    if (e.timeStamp - lastPick.current < 90) return
    lastPick.current = e.timeStamp
    onMaterial(NAMES[e.object.name] ?? '')
    gl.domElement.style.cursor = LAMP_PARTS.has(e.object.name) ? 'pointer' : ''
  }
  return (
    <>
      <hemisphereLight args={['#fff1dc', '#5b4a3a', 1.4]} />
      <directionalLight position={[5, 4, 1]} intensity={1.6} color="#ffd9ad" />
      <primitive object={root} dispose={null} onPointerMove={pick} onPointerOut={() => onMaterial('')}
        onClick={(e: ThreeEvent<MouseEvent>) => { if (LAMP_PARTS.has(e.object.name)) { e.stopPropagation(); onLamps() } }} />
    </>
  )
}

export default function SalonScene({ onLost, ...props }: SceneProps) {
  const weak = (navigator.hardwareConcurrency ?? 8) <= 4
  return (
    <Canvas flat frameloop={props.active ? 'demand' : 'never'} dpr={weak ? 1 : [1, 1.5]} gl={{ antialias: true, powerPreference: 'high-performance', alpha: false, stencil: false }}
      camera={{ position: bake.pos as [number, number, number], fov: bake.fov, near: 0.1, far: 30 }} resize={{ scroll: false }}
      onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })}>
      <Room {...props} />
    </Canvas>
  )
}
