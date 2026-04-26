import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Center, Clone, ContactShadows, Environment, useGLTF } from '@react-three/drei'
import { Suspense, useEffect, useRef, useState } from 'react'
import type { Group } from 'three'
import { useScroll, useTransform } from 'framer-motion'

// Convert a screen pixel position to Three.js 3D world coordinates
function screenToWorld(screenX: number, screenY: number, camera: any, canvasW: number, canvasH: number) {
  // Normalize to NDC (-1 to 1)
  const ndcX = (screenX / canvasW) * 2 - 1
  const ndcY = -(screenY / canvasH) * 2 + 1

  // At z=0 plane, unproject from NDC to world space
  const tanHalfFov = Math.tan((camera.fov * Math.PI) / 360)
  const worldY = ndcY * camera.position.z * tanHalfFov
  const worldX = ndcX * camera.position.z * tanHalfFov * (canvasW / canvasH)
  return { x: worldX, y: worldY }
}

function PinnedPizza(props: { pageX: number; pageY: number; scale?: number }) {
  const { scene } = useGLTF('/pizza.glb')
  const groupRef = useRef<Group>(null)
  const { camera, size } = useThree()

  useFrame(() => {
    if (!groupRef.current) return

    const screenY = props.pageY - window.scrollY
    const world = screenToWorld(props.pageX, screenY, camera, size.width, size.height)

    groupRef.current.position.x = world.x
    groupRef.current.position.y = world.y
    groupRef.current.position.z = 0

    const s = props.scale ?? 3
    groupRef.current.scale.set(s, s, s)
  })

  return (
    <group ref={groupRef}>
      <group rotation={[1.35, 0, 0]}>
        <Center>
          <Clone object={scene} />
        </Center>
      </group>
    </group>
  )
}
function Model() {
  const { scene } = useGLTF('/pizza.glb')
  const groupRef = useRef<Group>(null)
  const rotationRef = useRef<Group>(null)

  const { camera, size } = useThree()
  const [target3D, setTarget3D] = useState({ x: -8.5, y: -18.5 })
  const [target3D_3, setTarget3D_3] = useState({ x: -10.0, y: -28.0 })

  // Move the Spot 3 landing slightly left (negative X)
  const spot3LandingXOffset = -1.5

  // On mount: read exact pixel positions and convert to 3D world coordinates
  useEffect(() => {
    function readTarget(id: string, scrollAtLanding: number) {
      const el = document.getElementById(id)
      if (!el) return null
      const rect = el.getBoundingClientRect()
      const pageX = rect.left + window.scrollX
      const pageY = rect.top + window.scrollY
      const totalScroll = document.body.scrollHeight - window.innerHeight
      const screenYAtLanding = pageY - scrollAtLanding * totalScroll
      return screenToWorld(pageX, screenYAtLanding, camera, size.width, size.height)
    }

    const t2 = readTarget('pizza-target', 0.45)
    const t3 = readTarget('pizza-target-3', 0.7)
    if (t2) setTarget3D(t2)
    if (t3) setTarget3D_3(t3)
  }, [camera, size])

  // Raw scroll progress for absolute 1-to-1 control
  const { scrollYProgress } = useScroll()

  // Phase 1 (0→0.15):  Clockwise → Spot 1
  // Phase 2 (0.15→0.25): Pause at Spot 1 (counter-scrolls with page)
  // Phase 3 (0.25→0.45): Anti-clockwise → Spot 2 (697, 1764)
  // Phase 4 (0.45→0.55): Pause at Spot 2 (counter-scrolls with page)
  // Phase 5 (0.55→0.70): Clockwise → Spot 3 (523, 2738)
  const yPos = useTransform(
    scrollYProgress,
    [0, 0.15, 0.25, 0.45, 0.55, 0.7, 1],
    [-4.9, -8.5, 3.5, target3D.y, target3D.y + 12, target3D_3.y, target3D_3.y]
  )

  const xPos = useTransform(
    scrollYProgress,
    [0, 0.15, 0.25, 0.45, 0.55, 0.7, 1],
    [0, -13.5, -13.5, target3D.x, target3D.x, target3D_3.x + spot3LandingXOffset, target3D_3.x + spot3LandingXOffset]
  )

  const scale = useTransform(scrollYProgress, [0, 0.15, 0.55, 0.7, 1], [5.0, 6.5, 6.5, 2.5, 2.5])
  const zPos = useTransform(scrollYProgress, [0, 0.15, 1], [20, 60, 60])

  useFrame((state, delta) => {
    if (!rotationRef.current || !groupRef.current) return

    const progress = scrollYProgress.get()

    if (progress < 0.15) {
      // Phase 1: Clockwise
      rotationRef.current.rotation.y += delta * 0.8
    } else if (progress < 0.25) {
      // Phase 2: Frozen at Spot 1
    } else if (progress < 0.45) {
      // Phase 3: Anti-clockwise to Spot 2
      rotationRef.current.rotation.y -= delta * 0.8
    } else if (progress < 0.55) {
      // Phase 4: Frozen at Spot 2
    } else if (progress < 0.7) {
      // Phase 5: Clockwise to Spot 3
      rotationRef.current.rotation.y += delta * 0.8
    }

    // ─── ABSOLUTE HARD LOCK + PAGE GLUE ────────────────────────────────
    // After Spot 3: counter-scroll upward at the same speed as the page
    // so the pizza appears physically GLUED to page position (523, 2738)
    if (progress >= 0.7) {
      const overScroll = progress - 0.7 // how far past landing
      const counterY = overScroll * 130 // ~130 3D units per scroll unit
      groupRef.current.position.x = target3D_3.x + spot3LandingXOffset
      groupRef.current.position.y = target3D_3.y + counterY
      groupRef.current.scale.set(2.5, 2.5, 2.5)
      state.camera.position.z = 60
      return
    }

    groupRef.current.position.y = yPos.get()
    groupRef.current.position.x = xPos.get()

    const s = scale.get()
    groupRef.current.scale.set(s, s, s)

    state.camera.position.z = zPos.get()
  })

  return (
    <group ref={groupRef}>
      {/* Visual Tilt */}
      <group rotation={[1.35, 0, 0]}>
        {/* Animated Rotation */}
        <group ref={rotationRef}>
          <Center>
            <primitive object={scene} />
          </Center>
        </group>
      </group>
    </group>
  )
}

export default function PizzaModel() {
  return (
    <div className="fixed inset-0 w-full h-screen pointer-events-none z-40 overflow-visible">
      <Canvas camera={{ position: [0, 0, 20], fov: 25 }} shadows style={{ overflow: 'visible' }}>
        <ambientLight intensity={1.2} />
        <spotLight position={[0, 15, 0]} angle={0.3} penumbra={1} intensity={1.5} castShadow />
        <Suspense fallback={null}>
          <Model />
          <PinnedPizza pageX={285} pageY={1784} scale={6.59} />
          <PinnedPizza pageX={1120} pageY={1784} scale={6.59} />
          <Environment preset="city" />
          <ContactShadows position={[0, -0.05, 0]} opacity={0.6} scale={10} blur={2} far={1.5} />
        </Suspense>
      </Canvas>
    </div>
  )
}

