"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import type { Group, Mesh } from "three"
import { useCube } from "./cube-context"
import * as THREE from "three"

// Individual cube piece component with realistic materials
function CubePiece({
  position,
  colors,
  isAnimating,
  animationAxis,
  animationDirection,
  animationProgress,
}: {
  position: [number, number, number]
  colors: string[]
  isAnimating: boolean
  animationAxis?: "x" | "y" | "z"
  animationDirection?: number
  animationProgress: number
}) {
  const meshRef = useRef<Mesh>(null)
  const groupRef = useRef<Group>(null)

  // Apply realistic rotation based on animation progress
  if (groupRef.current) {
    if (isAnimating && animationAxis && animationDirection) {
      const rotation = animationProgress * (Math.PI / 2) * animationDirection

      // Reset all rotations first
      groupRef.current.rotation.set(0, 0, 0)

      // Apply rotation on the correct axis
      if (animationAxis === "x") {
        groupRef.current.rotation.x = rotation
      } else if (animationAxis === "y") {
        groupRef.current.rotation.y = rotation
      } else if (animationAxis === "z") {
        groupRef.current.rotation.z = rotation
      }
    } else {
      // Reset rotation when not animating
      groupRef.current.rotation.set(0, 0, 0)
    }
  }

  // Create materials with realistic properties
  const materials = useMemo(() => {
    return colors.map(
      (color) =>
        new THREE.MeshPhysicalMaterial({
          color: color,
          roughness: 0.15,
          metalness: 0.05,
          clearcoat: 0.9,
          clearcoatRoughness: 0.05,
          reflectivity: 0.95,
          ior: 1.4,
        }),
    )
  }, [colors])

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef} position={position} castShadow receiveShadow>
        <boxGeometry args={[0.98, 0.98, 0.98]} />
        {materials.map((material, index) => (
          <primitive key={index} object={material} attach={`material-${index}`} />
        ))}
        {/* Add subtle black edges for realism */}
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(0.98, 0.98, 0.98)]} />
          <lineBasicMaterial color="#000000" linewidth={1.5} opacity={0.8} transparent />
        </lineSegments>
      </mesh>
    </group>
  )
}

export default function RubiksCube() {
  const groupRef = useRef<Group>(null)
  const { cubeState, isAnimating, currentMove, animationProgress } = useCube()

  // Add subtle floating animation when not moving
  useFrame((state) => {
    if (groupRef.current && !isAnimating) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.02
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.01
    }
  })

  // Function to get colors for each cube piece based on position
  const getCubeColors = (x: number, y: number, z: number): string[] => {
    const colors = ["#1a1a1a", "#1a1a1a", "#1a1a1a", "#1a1a1a", "#1a1a1a", "#1a1a1a"] // Dark gray for hidden faces

    // Map 3D position to face indices
    const faceIndex = (row: number, col: number) => row * 3 + col

    // Top face (y = 1) - U face
    if (y === 1) {
      colors[2] = cubeState.U[faceIndex(2 - z, x + 1)] // Top face
    }

    // Bottom face (y = -1) - D face
    if (y === -1) {
      colors[3] = cubeState.D[faceIndex(z + 1, x + 1)] // Bottom face
    }

    // Front face (z = 1) - F face
    if (z === 1) {
      colors[4] = cubeState.F[faceIndex(1 - y, x + 1)] // Front face
    }

    // Back face (z = -1) - B face
    if (z === -1) {
      colors[5] = cubeState.B[faceIndex(1 - y, 1 - x)] // Back face
    }

    // Right face (x = 1) - R face (BLUE)
    if (x === 1) {
      colors[0] = cubeState.R[faceIndex(1 - y, 1 - z)] // Right face
    }

    // Left face (x = -1) - L face (GREEN)
    if (x === -1) {
      colors[1] = cubeState.L[faceIndex(1 - y, z + 1)] // Left face
    }

    return colors
  }

  // Determine which pieces should animate based on current move
  const shouldAnimate = (
    x: number,
    y: number,
    z: number,
  ): { animate: boolean; axis?: "x" | "y" | "z"; direction?: number } => {
    if (!isAnimating || !currentMove) return { animate: false }

    switch (currentMove) {
      case "U":
        return y === 1 ? { animate: true, axis: "y", direction: 1 } : { animate: false }
      case "U'":
        return y === 1 ? { animate: true, axis: "y", direction: -1 } : { animate: false }
      case "D":
        return y === -1 ? { animate: true, axis: "y", direction: -1 } : { animate: false }
      case "D'":
        return y === -1 ? { animate: true, axis: "y", direction: 1 } : { animate: false }
      case "R":
        return x === 1 ? { animate: true, axis: "x", direction: 1 } : { animate: false }
      case "R'":
        return x === 1 ? { animate: true, axis: "x", direction: -1 } : { animate: false }
      case "L":
        return x === -1 ? { animate: true, axis: "x", direction: -1 } : { animate: false }
      case "L'":
        return x === -1 ? { animate: true, axis: "x", direction: 1 } : { animate: false }
      case "F":
        return z === 1 ? { animate: true, axis: "z", direction: 1 } : { animate: false }
      case "F'":
        return z === 1 ? { animate: true, axis: "z", direction: -1 } : { animate: false }
      case "B":
        return z === -1 ? { animate: true, axis: "z", direction: -1 } : { animate: false }
      case "B'":
        return z === -1 ? { animate: true, axis: "z", direction: 1 } : { animate: false }
      default:
        return { animate: false }
    }
  }

  // Generate all 27 cube pieces
  const cubes = []
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        const colors = getCubeColors(x, y, z)
        const animationInfo = shouldAnimate(x, y, z)

        cubes.push(
          <CubePiece
            key={`${x}-${y}-${z}`}
            position={[x * 1.05, y * 1.05, z * 1.05]}
            colors={colors}
            isAnimating={animationInfo.animate}
            animationAxis={animationInfo.axis}
            animationDirection={animationInfo.direction}
            animationProgress={animationProgress}
          />,
        )
      }
    }
  }

  return (
    <group ref={groupRef}>
      {cubes}
      {/* Add ambient lighting for better visibility */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} castShadow />
      <directionalLight position={[-5, -5, -5]} intensity={0.3} />
    </group>
  )
}
