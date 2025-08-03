"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment } from "@react-three/drei"
import { Suspense } from "react"
import RubiksCube from "@/components/rubiks-cube"
import CubeControls from "@/components/cube-controls"
import { CubeProvider } from "@/components/cube-context"
import { Badge } from "@/components/ui/badge"
import CubeSolvingContent from "@/components/cube-solving-content"

export default function CubeSolvingApp() {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <CubeProvider>
        <div className="flex h-full">
          {/* 3D Cube Visualization */}
          <div className="flex-1 relative">
            <Canvas camera={{ position: [6, 6, 6], fov: 45 }} shadows gl={{ antialias: true, alpha: false }}>
              <Suspense fallback={null}>
                <Environment preset="studio" />
                <ambientLight intensity={0.3} />
                <directionalLight
                  position={[10, 10, 5]}
                  intensity={1.2}
                  castShadow
                  shadow-mapSize-width={2048}
                  shadow-mapSize-height={2048}
                />
                <directionalLight position={[-5, 5, -5]} intensity={0.4} />
                <pointLight position={[0, 0, 10]} intensity={0.3} />
                <RubiksCube />
                <OrbitControls
                  enablePan={false}
                  minDistance={4}
                  maxDistance={12}
                  autoRotate={false}
                  enableDamping={true}
                  dampingFactor={0.05}
                />
              </Suspense>
            </Canvas>

            {/* Overlay Instructions */}
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm text-white p-4 rounded-lg max-w-sm border border-white/20">
              <h2 className="text-lg font-bold mb-2 text-blue-300">🎮 3D Rubik&apos;s Cube Solver</h2>
              <p className="text-sm mb-2">Use the controls on the right to rotate faces</p>
              <p className="text-xs text-gray-300">🖱️ Drag to rotate view • 🔍 Scroll to zoom</p>
              <div className="mt-3 flex gap-2">
                <Badge variant="secondary" className="text-xs">
                  Realistic Physics
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Smooth Animations
                </Badge>
              </div>
            </div>

            {/* Performance indicator */}
            <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs">
              🚀 WebGL Accelerated
            </div>
          </div>

          {/* Controls Panel */}
          <div className="w-96 bg-white shadow-2xl overflow-y-auto border-l border-gray-200">
            <CubeControls />
          </div>

          {/* Guide Panel */}
          <div className="w-96 bg-white shadow-2xl overflow-y-auto border-l border-gray-200">
            <CubeSolvingContent />
          </div>
        </div>
      </CubeProvider>
    </div>
  )
}
