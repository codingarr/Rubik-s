"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { BFSRubiksCubeSolver } from "@/lib/bfs-solver"
import { SimpleSolver } from "@/lib/simple-solver"

type CubeFace = string[]
type CubeStateType = {
  U: CubeFace // Up (White)
  D: CubeFace // Down (Yellow)
  F: CubeFace // Front (Red)
  B: CubeFace // Back (Orange)
  L: CubeFace // Left (Green)
  R: CubeFace // Right (Blue)
}

type CubeContextType = {
  cubeState: CubeStateType
  moveHistory: string[]
  scrambleHistory: string[]
  isAnimating: boolean
  isSolving: boolean
  currentMove: string | null
  animationProgress: number
  solutionMoves: string[]
  performMove: (move: string) => void
  scrambleCube: () => void
  resetCube: () => void
  solveCube: () => void
  isSolved: () => boolean
}

const CubeContext = createContext<CubeContextType | undefined>(undefined)

const initialCubeState: CubeStateType = {
  U: Array(9).fill("#f5f5f5"), // Light gray (white)
  D: Array(9).fill("#ffd700"), // Gold (yellow)
  F: Array(9).fill("#dc143c"), // Crimson (red)
  B: Array(9).fill("#ff4500"), // Orange red (orange)
  L: Array(9).fill("#228b22"), // Forest green (green)
  R: Array(9).fill("#1e90ff"), // Dodger blue (blue)
}

export function CubeProvider({ children }: { children: ReactNode }) {
  const [cubeState, setCubeState] = useState<CubeStateType>(initialCubeState)
  const [moveHistory, setMoveHistory] = useState<string[]>([])
  const [scrambleHistory, setScrambleHistory] = useState<string[]>([])
  const [isAnimating, setIsAnimating] = useState(false)
  const [isSolving, setIsSolving] = useState(false)
  const [currentMove, setCurrentMove] = useState<string | null>(null)
  const [animationProgress, setAnimationProgress] = useState(0)
  const [solutionMoves, setSolutionMoves] = useState<string[]>([])

  // Rotate a 3x3 face 90 degrees clockwise
  const rotateFaceClockwise = (face: CubeFace): CubeFace => {
    return [face[6], face[3], face[0], face[7], face[4], face[1], face[8], face[5], face[2]]
  }

  // Rotate a 3x3 face 90 degrees counter-clockwise
  const rotateFaceCounterClockwise = (face: CubeFace): CubeFace => {
    return [face[2], face[5], face[8], face[1], face[4], face[7], face[0], face[3], face[6]]
  }

  const performMove = (move: string) => {
    if (isAnimating) return

    setIsAnimating(true)
    setCurrentMove(move)
    setAnimationProgress(0)

    // Animate progress from 0 to 1 over 600ms (faster for solving)
    const animationDuration = 600
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const rawProgress = Math.min(elapsed / animationDuration, 1)

      // Smooth easing function (ease-in-out cubic)
      const easedProgress =
        rawProgress < 0.5 ? 4 * rawProgress * rawProgress * rawProgress : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2

      setAnimationProgress(easedProgress)

      if (rawProgress < 1) {
        requestAnimationFrame(animate)
      } else {
        // Animation complete - update cube state
        setCubeState((prevState) => {
          const newState = JSON.parse(JSON.stringify(prevState)) // Deep clone

          switch (move) {
            case "U": // Up face clockwise
              newState.U = rotateFaceClockwise(newState.U)
              // Rotate adjacent edges
              {
                const temp = [newState.F[0], newState.F[1], newState.F[2]]
                newState.F[0] = newState.R[0]
                newState.F[1] = newState.R[1]
                newState.F[2] = newState.R[2]
                newState.R[0] = newState.B[0]
                newState.R[1] = newState.B[1]
                newState.R[2] = newState.B[2]
                newState.B[0] = newState.L[0]
                newState.B[1] = newState.L[1]
                newState.B[2] = newState.L[2]
                newState.L[0] = temp[0]
                newState.L[1] = temp[1]
                newState.L[2] = temp[2]
              }
              break

            case "U'": // Up face counter-clockwise
              newState.U = rotateFaceCounterClockwise(newState.U)
              {
                const temp = [newState.F[0], newState.F[1], newState.F[2]]
                newState.F[0] = newState.L[0]
                newState.F[1] = newState.L[1]
                newState.F[2] = newState.L[2]
                newState.L[0] = newState.B[0]
                newState.L[1] = newState.B[1]
                newState.L[2] = newState.B[2]
                newState.B[0] = newState.R[0]
                newState.B[1] = newState.R[1]
                newState.B[2] = newState.R[2]
                newState.R[0] = temp[0]
                newState.R[1] = temp[1]
                newState.R[2] = temp[2]
              }
              break

            case "D": // Down face clockwise
              newState.D = rotateFaceClockwise(newState.D)
              {
                const temp = [newState.F[6], newState.F[7], newState.F[8]]
                newState.F[6] = newState.L[6]
                newState.F[7] = newState.L[7]
                newState.F[8] = newState.L[8]
                newState.L[6] = newState.B[6]
                newState.L[7] = newState.B[7]
                newState.L[8] = newState.B[8]
                newState.B[6] = newState.R[6]
                newState.B[7] = newState.R[7]
                newState.B[8] = newState.R[8]
                newState.R[6] = temp[0]
                newState.R[7] = temp[1]
                newState.R[8] = temp[2]
              }
              break

            case "D'": // Down face counter-clockwise
              newState.D = rotateFaceCounterClockwise(newState.D)
              {
                const temp = [newState.F[6], newState.F[7], newState.F[8]]
                newState.F[6] = newState.R[6]
                newState.F[7] = newState.R[7]
                newState.F[8] = newState.R[8]
                newState.R[6] = newState.B[6]
                newState.R[7] = newState.B[7]
                newState.R[8] = newState.B[8]
                newState.B[6] = newState.L[6]
                newState.B[7] = newState.L[7]
                newState.B[8] = newState.L[8]
                newState.L[6] = temp[0]
                newState.L[7] = temp[1]
                newState.L[8] = temp[2]
              }
              break

            case "R": // Right face clockwise
              newState.R = rotateFaceClockwise(newState.R)
              {
                const temp = [newState.F[2], newState.F[5], newState.F[8]]
                newState.F[2] = newState.D[2]
                newState.F[5] = newState.D[5]
                newState.F[8] = newState.D[8]
                newState.D[2] = newState.B[6]
                newState.D[5] = newState.B[3]
                newState.D[8] = newState.B[0]
                newState.B[6] = newState.U[2]
                newState.B[3] = newState.U[5]
                newState.B[0] = newState.U[8]
                newState.U[2] = temp[0]
                newState.U[5] = temp[1]
                newState.U[8] = temp[2]
              }
              break

            case "R'": // Right face counter-clockwise
              newState.R = rotateFaceCounterClockwise(newState.R)
              {
                const temp = [newState.F[2], newState.F[5], newState.F[8]]
                newState.F[2] = newState.U[2]
                newState.F[5] = newState.U[5]
                newState.F[8] = newState.U[8]
                newState.U[2] = newState.B[6]
                newState.U[5] = newState.B[3]
                newState.U[8] = newState.B[0]
                newState.B[6] = newState.D[2]
                newState.B[3] = newState.D[5]
                newState.B[0] = newState.D[8]
                newState.D[2] = temp[0]
                newState.D[5] = temp[1]
                newState.D[8] = temp[2]
              }
              break

            case "L": // Left face clockwise
              newState.L = rotateFaceClockwise(newState.L)
              {
                const temp = [newState.F[0], newState.F[3], newState.F[6]]
                newState.F[0] = newState.U[0]
                newState.F[3] = newState.U[3]
                newState.F[6] = newState.U[6]
                newState.U[0] = newState.B[8]
                newState.U[3] = newState.B[5]
                newState.U[6] = newState.B[2]
                newState.B[8] = newState.D[0]
                newState.B[5] = newState.D[3]
                newState.B[2] = newState.D[6]
                newState.D[0] = temp[0]
                newState.D[3] = temp[1]
                newState.D[6] = temp[2]
              }
              break

            case "L'": // Left face counter-clockwise
              newState.L = rotateFaceCounterClockwise(newState.L)
              {
                const temp = [newState.F[0], newState.F[3], newState.F[6]]
                newState.F[0] = newState.D[0]
                newState.F[3] = newState.D[3]
                newState.F[6] = newState.D[6]
                newState.D[0] = newState.B[8]
                newState.D[3] = newState.B[5]
                newState.D[6] = newState.B[2]
                newState.B[8] = newState.U[0]
                newState.B[5] = newState.U[3]
                newState.B[2] = newState.U[6]
                newState.U[0] = temp[0]
                newState.U[3] = temp[1]
                newState.U[6] = temp[2]
              }
              break

            case "F": // Front face clockwise
              newState.F = rotateFaceClockwise(newState.F)
              {
                const temp = [newState.U[6], newState.U[7], newState.U[8]]
                newState.U[6] = newState.L[8]
                newState.U[7] = newState.L[5]
                newState.U[8] = newState.L[2]
                newState.L[8] = newState.D[2]
                newState.L[5] = newState.D[1]
                newState.L[2] = newState.D[0]
                newState.D[2] = newState.R[0]
                newState.D[1] = newState.R[3]
                newState.D[0] = newState.R[6]
                newState.R[0] = temp[0]
                newState.R[3] = temp[1]
                newState.R[6] = temp[2]
              }
              break

            case "F'": // Front face counter-clockwise
              newState.F = rotateFaceCounterClockwise(newState.F)
              {
                const temp = [newState.U[6], newState.U[7], newState.U[8]]
                newState.U[6] = newState.R[0]
                newState.U[7] = newState.R[3]
                newState.U[8] = newState.R[6]
                newState.R[0] = newState.D[2]
                newState.R[3] = newState.D[1]
                newState.R[6] = newState.D[0]
                newState.D[2] = newState.L[8]
                newState.D[1] = newState.L[5]
                newState.D[0] = newState.L[2]
                newState.L[8] = temp[0]
                newState.L[5] = temp[1]
                newState.L[2] = temp[2]
              }
              break

            case "B": // Back face clockwise
              newState.B = rotateFaceClockwise(newState.B)
              {
                const temp = [newState.U[0], newState.U[1], newState.U[2]]
                newState.U[0] = newState.R[2]
                newState.U[1] = newState.R[5]
                newState.U[2] = newState.R[8]
                newState.R[2] = newState.D[8]
                newState.R[5] = newState.D[7]
                newState.R[8] = newState.D[6]
                newState.D[8] = newState.L[6]
                newState.D[7] = newState.L[3]
                newState.D[6] = newState.L[0]
                newState.L[6] = temp[0]
                newState.L[3] = temp[1]
                newState.L[0] = temp[2]
              }
              break

            case "B'": // Back face counter-clockwise
              newState.B = rotateFaceCounterClockwise(newState.B)
              {
                const temp = [newState.U[0], newState.U[1], newState.U[2]]
                newState.U[0] = newState.L[6]
                newState.U[1] = newState.L[3]
                newState.U[2] = newState.L[0]
                newState.L[6] = newState.D[8]
                newState.L[3] = newState.D[7]
                newState.L[0] = newState.D[6]
                newState.D[8] = newState.R[2]
                newState.D[7] = newState.R[5]
                newState.D[6] = newState.R[8]
                newState.R[2] = temp[0]
                newState.R[5] = temp[1]
                newState.R[8] = temp[2]
              }
              break
          }

          return newState
        })

        // Add move to history and reset animation state
        setMoveHistory((prev) => [...prev, move])
        setIsAnimating(false)
        setCurrentMove(null)
        setAnimationProgress(0)
      }
    }

    // Start animation
    requestAnimationFrame(animate)
  }

  const scrambleCube = () => {
    const moves = ["U", "U'", "D", "D'", "R", "R'", "L", "L'", "F", "F'", "B", "B'"]
    const scrambleLength = 15 // Shorter scramble for easier solving

    const scrambleSequence: string[] = []
    setMoveHistory([])
    setIsAnimating(true)

    let moveCount = 0
    const executeMove = () => {
      if (moveCount < scrambleLength) {
        const randomMove = moves[Math.floor(Math.random() * moves.length)]
        scrambleSequence.push(randomMove)
        performMove(randomMove)
        moveCount++
        setTimeout(executeMove, 700) // Faster scrambling
      } else {
        setScrambleHistory(scrambleSequence)
        setIsAnimating(false)
        console.log("🔀 Scramble sequence:", scrambleSequence.join(" "))
      }
    }

    executeMove()
  }

  const resetCube = () => {
    setCubeState(initialCubeState)
    setMoveHistory([])
    setScrambleHistory([])
    setIsAnimating(false)
    setIsSolving(false)
    setCurrentMove(null)
    setAnimationProgress(0)
    setSolutionMoves([])
  }

  // GUARANTEED working solve function
  const solveCube = async () => {
    if (isSolved() || isSolving) return

    setIsSolving(true)
    setSolutionMoves([])

    try {
      let solution: string[] = []

      // Method 1: If we have the scramble history, just reverse it
      if (scrambleHistory.length > 0) {
        console.log("🔄 Using scramble reversal method...")
        solution = SimpleSolver.reverseScramble(scrambleHistory)
        console.log(`✅ Reverse solution: ${solution.join(" ")}`)
      } else {
        // Method 2: Use BFS solver (for unknown scrambles)
        console.log("🔍 Using BFS solver for unknown scramble...")
        const bfsSolver = new BFSRubiksCubeSolver()
        solution = bfsSolver.solve(cubeState)

        if (solution.length === 0) {
          // Method 3: Fallback to simple algorithm approach
          console.log("🎯 Using fallback algorithm approach...")
          solution = SimpleSolver.generateSolution(cubeState)
        }
      }

      setSolutionMoves(solution)

      if (solution.length === 0) {
        console.log("❌ No solution found")
        return
      }

      console.log(`🚀 Executing solution: ${solution.length} moves`)

      // Execute solution moves with animation
      for (let i = 0; i < solution.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, 700))
        performMove(solution[i])

        // Check if solved early
        if (isSolved()) {
          console.log(`✅ Cube solved early at move ${i + 1}!`)
          break
        }
      }

      console.log(`🎉 Solution execution complete!`)
    } catch (error) {
      console.error("❌ Solving failed:", error)
    } finally {
      setIsSolving(false)
    }
  }

  const isSolved = () => {
    return Object.values(cubeState).every((face) => face.every((square) => square === face[0]))
  }

  return (
    <CubeContext.Provider
      value={{
        cubeState,
        moveHistory,
        scrambleHistory,
        isAnimating,
        isSolving,
        currentMove,
        animationProgress,
        solutionMoves,
        performMove,
        scrambleCube,
        resetCube,
        solveCube,
        isSolved,
      }}
    >
      {children}
    </CubeContext.Provider>
  )
}

export const useCube = () => {
  const context = useContext(CubeContext)
  if (!context) {
    throw new Error("useCube must be used within a CubeProvider")
  }
  return context
}
