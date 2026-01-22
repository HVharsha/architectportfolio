"use client"

import React, { useRef, useMemo, Suspense } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Float, Environment, MeshTransmissionMaterial } from "@react-three/drei"
import * as THREE from "three"

/* ---------------- Blueprint Grid ---------------- */

function BlueprintGrid() {
  const gridRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!gridRef.current) return
    gridRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.02
    gridRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.1) * 0.02
  })

  const lines = useMemo(() => {
    const elements: React.ReactElement[] = []
    const size = 20
    const divisions = 20

    for (let i = 0; i <= divisions; i++) {
      const pos = (i / divisions - 0.5) * size

      // Horizontal
      elements.push(
        <line key={`h-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array([
                  -size / 2, 0, pos,
                   size / 2, 0, pos,
                ]),
                3,
              ]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#1e3a5f" transparent opacity={0.3} />
        </line>
      )

      // Vertical
      elements.push(
        <line key={`v-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[
                new Float32Array([
                  pos, 0, -size / 2,
                  pos, 0,  size / 2,
                ]),
                3,
              ]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#1e3a5f" transparent opacity={0.3} />
        </line>
      )
    }

    return elements
  }, [])

  return (
    <group ref={gridRef} position={[0, -3, 0]} rotation={[0, Math.PI / 4, 0]}>
      {lines}
    </group>
  )
}

/* ---------------- Floating Buildings ---------------- */

function FloatingBuilding({
  position,
  scale,
  rotationSpeed,
}: {
  position: [number, number, number]
  scale: number
  rotationSpeed: number
}) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * rotationSpeed
    ref.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.3
  })

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={ref} position={position} scale={scale}>
        <boxGeometry args={[1, 3, 1]} />
        <meshStandardMaterial
          color="#1a2a3a"
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.9}
        />
      </mesh>
    </Float>
  )
}

/* ---------------- Glass Object ---------------- */

function GlassStructure({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.y = state.clock.elapsedTime * 0.1
  })

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={ref} position={position}>
        <icosahedronGeometry args={[1.5, 1]} />
        <MeshTransmissionMaterial
          backside
          samples={16}
          thickness={0.5}
          chromaticAberration={0.1}
          anisotropy={0.3}
          distortion={0.2}
          distortionScale={0.5}
          temporalDistortion={0.1}
          color="#63b3ed"
        />
      </mesh>
    </Float>
  )
}

/* ---------------- Parametric Form ---------------- */

function ParametricStructure() {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.x = state.clock.elapsedTime * 0.05
    ref.current.rotation.z = state.clock.elapsedTime * 0.08
  })

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.3}>
      <mesh ref={ref} position={[3, 0, -2]}>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <meshStandardMaterial
          color="#2d3748"
          metalness={0.9}
          roughness={0.1}
          wireframe
        />
      </mesh>
    </Float>
  )
}

/* ---------------- Particles ---------------- */

function Particles() {
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(200 * 3)
    for (let i = 0; i < 200; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 30
      arr[i * 3 + 1] = (Math.random() - 0.5) * 30
      arr[i * 3 + 2] = (Math.random() - 0.5) * 30
    }
    return arr
  }, [])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#63b3ed" transparent opacity={0.6} />
    </points>
  )
}

/* ---------------- Camera ---------------- */

function CameraController() {
  const { camera } = useThree()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    camera.position.x = Math.sin(t * 0.1) * 0.5
    camera.position.y = Math.cos(t * 0.1) * 0.3 + 1
    camera.lookAt(0, 0, 0)
  })

  return null
}

/* ---------------- Scene ---------------- */

function Scene() {
  return (
    <>
      <CameraController />

      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={0.5} color="#63b3ed" />
      <directionalLight position={[-10, -10, -5]} intensity={0.3} color="#c4a35a" />

      <BlueprintGrid />

      <FloatingBuilding position={[-4, 0, -3]} scale={0.8} rotationSpeed={0.2} />
      <FloatingBuilding position={[4, 1, -4]} scale={1.2} rotationSpeed={-0.15} />

      <GlassStructure position={[-3, 2, 1]} />
      <ParametricStructure />
      <Particles />

      <Environment preset="night" />
      <fog attach="fog" args={["#0a0a12", 8, 30]} />
    </>
  )
}

/* ---------------- Export ---------------- */

export default function ArchitecturalScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas camera={{ position: [0, 1, 8], fov: 60 }}>
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
