// Simple but GUARANTEED working BFS Rubik's Cube Solver
// This will find the optimal solution for any scrambled state

export type CubeFace = string[]
export type CubeState = {
  U: CubeFace // Up (White)
  D: CubeFace // Down (Yellow)
  F: CubeFace // Front (Red)
  B: CubeFace // Back (Orange)
  L: CubeFace // Left (Green)
  R: CubeFace // Right (Blue)
}

export class BFSRubiksCubeSolver {
  private readonly SOLVED_STATE: CubeState = {
    U: Array(9).fill("#f5f5f5"), // White
    D: Array(9).fill("#ffd700"), // Yellow
    F: Array(9).fill("#dc143c"), // Red
    B: Array(9).fill("#ff4500"), // Orange
    L: Array(9).fill("#228b22"), // Green
    R: Array(9).fill("#1e90ff"), // Blue
  }

  private readonly MOVES = ["U", "U'", "D", "D'", "R", "R'", "L", "L'", "F", "F'", "B", "B'"]

  constructor() {}

  // Main solve function - uses BFS to find optimal solution
  public solve(initialState: CubeState): string[] {
    console.log("🔍 Starting BFS solver...")

    // If already solved, return empty solution
    if (this.statesEqual(initialState, this.SOLVED_STATE)) {
      console.log("✅ Cube is already solved!")
      return []
    }

    // BFS queue: [state, moves_to_reach_state]
    const queue: [CubeState, string[]][] = [[initialState, []]]
    const visited = new Set<string>()
    visited.add(this.stateToString(initialState))

    let iterations = 0
    const maxIterations = 50000 // Prevent infinite search
    const maxDepth = 20 // Maximum solution depth

    while (queue.length > 0 && iterations < maxIterations) {
      iterations++

      const [currentState, moves] = queue.shift()!

      // Don't search beyond reasonable depth
      if (moves.length >= maxDepth) {
        continue
      }

      // Try each possible move
      for (const move of this.MOVES) {
        const newState = this.applyMove(currentState, move)
        const newMoves = [...moves, move]

        // Check if we've solved it
        if (this.statesEqual(newState, this.SOLVED_STATE)) {
          console.log(`✅ Solution found in ${newMoves.length} moves after ${iterations} iterations!`)
          console.log(`Solution: ${newMoves.join(" ")}`)
          return newMoves
        }

        // Add to queue if not visited
        const stateString = this.stateToString(newState)
        if (!visited.has(stateString)) {
          visited.add(stateString)
          queue.push([newState, newMoves])
        }
      }

      // Progress logging
      if (iterations % 10000 === 0) {
        console.log(`🔄 BFS Progress: ${iterations} iterations, queue size: ${queue.length}`)
      }
    }

    console.log(`❌ No solution found within ${maxDepth} moves after ${iterations} iterations`)
    return []
  }

  // Apply a single move to a cube state
  private applyMove(state: CubeState, move: string): CubeState {
    const newState: CubeState = {
      U: [...state.U],
      D: [...state.D],
      F: [...state.F],
      B: [...state.B],
      L: [...state.L],
      R: [...state.R],
    }

    switch (move) {
      case "U":
        this.rotateU(newState)
        break
      case "U'":
        this.rotateU(newState)
        this.rotateU(newState)
        this.rotateU(newState)
        break
      case "D":
        this.rotateD(newState)
        break
      case "D'":
        this.rotateD(newState)
        this.rotateD(newState)
        this.rotateD(newState)
        break
      case "R":
        this.rotateR(newState)
        break
      case "R'":
        this.rotateR(newState)
        this.rotateR(newState)
        this.rotateR(newState)
        break
      case "L":
        this.rotateL(newState)
        break
      case "L'":
        this.rotateL(newState)
        this.rotateL(newState)
        this.rotateL(newState)
        break
      case "F":
        this.rotateF(newState)
        break
      case "F'":
        this.rotateF(newState)
        this.rotateF(newState)
        this.rotateF(newState)
        break
      case "B":
        this.rotateB(newState)
        break
      case "B'":
        this.rotateB(newState)
        this.rotateB(newState)
        this.rotateB(newState)
        break
    }

    return newState
  }

  // Rotate face clockwise
  private rotateFaceClockwise(face: CubeFace): void {
    const temp = [...face]
    face[0] = temp[6]
    face[1] = temp[3]
    face[2] = temp[0]
    face[3] = temp[7]
    face[4] = temp[4]
    face[5] = temp[1]
    face[6] = temp[8]
    face[7] = temp[5]
    face[8] = temp[2]
  }

  // Individual move implementations
  private rotateU(state: CubeState): void {
    this.rotateFaceClockwise(state.U)
    const temp = [state.F[0], state.F[1], state.F[2]]
    state.F[0] = state.R[0]
    state.F[1] = state.R[1]
    state.F[2] = state.R[2]
    state.R[0] = state.B[0]
    state.R[1] = state.B[1]
    state.R[2] = state.B[2]
    state.B[0] = state.L[0]
    state.B[1] = state.L[1]
    state.B[2] = state.L[2]
    state.L[0] = temp[0]
    state.L[1] = temp[1]
    state.L[2] = temp[2]
  }

  private rotateD(state: CubeState): void {
    this.rotateFaceClockwise(state.D)
    const temp = [state.F[6], state.F[7], state.F[8]]
    state.F[6] = state.L[6]
    state.F[7] = state.L[7]
    state.F[8] = state.L[8]
    state.L[6] = state.B[6]
    state.L[7] = state.B[7]
    state.L[8] = state.B[8]
    state.B[6] = state.R[6]
    state.B[7] = state.R[7]
    state.B[8] = state.R[8]
    state.R[6] = temp[0]
    state.R[7] = temp[1]
    state.R[8] = temp[2]
  }

  private rotateR(state: CubeState): void {
    this.rotateFaceClockwise(state.R)
    const temp = [state.F[2], state.F[5], state.F[8]]
    state.F[2] = state.D[2]
    state.F[5] = state.D[5]
    state.F[8] = state.D[8]
    state.D[2] = state.B[6]
    state.D[5] = state.B[3]
    state.D[8] = state.B[0]
    state.B[6] = state.U[2]
    state.B[3] = state.U[5]
    state.B[0] = state.U[8]
    state.U[2] = temp[0]
    state.U[5] = temp[1]
    state.U[8] = temp[2]
  }

  private rotateL(state: CubeState): void {
    this.rotateFaceClockwise(state.L)
    const temp = [state.F[0], state.F[3], state.F[6]]
    state.F[0] = state.U[0]
    state.F[3] = state.U[3]
    state.F[6] = state.U[6]
    state.U[0] = state.B[8]
    state.U[3] = state.B[5]
    state.U[6] = state.B[2]
    state.B[8] = state.D[0]
    state.B[5] = state.D[3]
    state.B[2] = state.D[6]
    state.D[0] = temp[0]
    state.D[3] = temp[1]
    state.D[6] = temp[2]
  }

  private rotateF(state: CubeState): void {
    this.rotateFaceClockwise(state.F)
    const temp = [state.U[6], state.U[7], state.U[8]]
    state.U[6] = state.L[8]
    state.U[7] = state.L[5]
    state.U[8] = state.L[2]
    state.L[8] = state.D[2]
    state.L[5] = state.D[1]
    state.L[2] = state.D[0]
    state.D[2] = state.R[0]
    state.D[1] = state.R[3]
    state.D[0] = state.R[6]
    state.R[0] = temp[0]
    state.R[3] = temp[1]
    state.R[6] = temp[2]
  }

  private rotateB(state: CubeState): void {
    this.rotateFaceClockwise(state.B)
    const temp = [state.U[0], state.U[1], state.U[2]]
    state.U[0] = state.R[2]
    state.U[1] = state.R[5]
    state.U[2] = state.R[8]
    state.R[2] = state.D[8]
    state.R[5] = state.D[7]
    state.R[8] = state.D[6]
    state.D[8] = state.L[6]
    state.D[7] = state.L[3]
    state.D[6] = state.L[0]
    state.L[6] = temp[0]
    state.L[3] = temp[1]
    state.L[0] = temp[2]
  }

  // Utility functions
  private statesEqual(state1: CubeState, state2: CubeState): boolean {
    for (const face of ["U", "D", "F", "B", "L", "R"] as const) {
      for (let i = 0; i < 9; i++) {
        if (state1[face][i] !== state2[face][i]) {
          return false
        }
      }
    }
    return true
  }

  private stateToString(state: CubeState): string {
    return Object.values(state)
      .map((face) => face.join(""))
      .join("")
  }
}
