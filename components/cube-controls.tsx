"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { useCube } from "./cube-context"
import { useState } from "react"
import {
  RotateCw,
  RotateCcw,
  Shuffle,
  RotateCwIcon as RotateCounterClockwise,
  CheckCircle2,
  History,
  Zap,
  Play,
  Pause,
  Activity,
  Brain,
  Target,
  GraduationCap,
  Lightbulb,
  ArrowRight,
  BookOpen,
} from "lucide-react"

export default function CubeControls() {
  const {
    performMove,
    scrambleCube,
    resetCube,
    solveCube,
    moveHistory,
    isSolved,
    isAnimating,
    isSolving,
    currentMove,
    animationProgress,
    solutionMoves,
  } = useCube()
  const [moveSequence, setMoveSequence] = useState("")

  const moves = [
    { move: "U", label: "U", description: "Up clockwise", icon: RotateCw, color: "hover:bg-gray-100" },
    { move: "U'", label: "U'", description: "Up counter-clockwise", icon: RotateCcw, color: "hover:bg-gray-50" },
    { move: "D", label: "D", description: "Down clockwise", icon: RotateCw, color: "hover:bg-yellow-100" },
    { move: "D'", label: "D'", description: "Down counter-clockwise", icon: RotateCcw, color: "hover:bg-yellow-50" },
    { move: "R", label: "R", description: "Right clockwise", icon: RotateCw, color: "hover:bg-blue-100" },
    { move: "R'", label: "R'", description: "Right counter-clockwise", icon: RotateCcw, color: "hover:bg-blue-50" },
    { move: "L", label: "L", description: "Left clockwise", icon: RotateCw, color: "hover:bg-green-100" },
    { move: "L'", label: "L'", description: "Left counter-clockwise", icon: RotateCcw, color: "hover:bg-green-50" },
    { move: "F", label: "F", description: "Front clockwise", icon: RotateCw, color: "hover:bg-red-100" },
    { move: "F'", label: "F'", description: "Front counter-clockwise", icon: RotateCcw, color: "hover:bg-red-50" },
    { move: "B", label: "B", description: "Back clockwise", icon: RotateCw, color: "hover:bg-orange-100" },
    { move: "B'", label: "B'", description: "Back counter-clockwise", icon: RotateCcw, color: "hover:bg-orange-50" },
  ]

  const executeMoveSequence = async () => {
    if (!moveSequence.trim()) return

    const moves = moveSequence.trim().split(/\s+/)
    const validMoves = ["U", "U'", "D", "D'", "R", "R'", "L", "L'", "F", "F'", "B", "B'"]

    for (const move of moves) {
      if (validMoves.includes(move)) {
        performMove(move)
        await new Promise((resolve) => setTimeout(resolve, 900))
      }
    }

    setMoveSequence("")
  }

  return (
    <div className="p-6 space-y-6">
      {/* Status */}
      <Card className="border-2">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            {isSolved() ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className="text-green-600">Perfect! 🎉</span>
              </>
            ) : (
              <>
                <Activity className="w-5 h-5" />
                Cube Status
              </>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Status:</span>
              <Badge variant={isSolved() ? "default" : "secondary"} className={isSolved() ? "bg-green-600" : ""}>
                {isSolved() ? "✅ Solved" : "🔄 Scrambled"}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Moves:</span>
              <Badge variant="outline" className="font-mono">
                {moveHistory.length}
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">State:</span>
              <Badge variant="outline" className={currentMove ? "bg-blue-50" : ""}>
                {isSolving ? (
                  <>
                    <Brain className="w-3 h-3 mr-1 animate-pulse" />
                    AI Solving...
                  </>
                ) : currentMove ? (
                  <>
                    <Activity className="w-3 h-3 mr-1" />
                    {currentMove}
                  </>
                ) : isAnimating ? (
                  <>
                    <Pause className="w-3 h-3 mr-1" />
                    Animating...
                  </>
                ) : (
                  "Ready"
                )}
              </Badge>
            </div>

            {/* Animation Progress Bar */}
            {isAnimating && currentMove && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-gray-600">Animation Progress:</span>
                  <span className="text-xs text-gray-500">{Math.round(animationProgress * 100)}%</span>
                </div>
                <Progress value={animationProgress * 100} className="h-2" />
              </div>
            )}

            {/* Solution Info */}
            {solutionMoves.length > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-blue-600">AI Solution:</span>
                  <Badge variant="outline" className="text-xs">
                    {solutionMoves.length} moves
                  </Badge>
                </div>
                <div className="text-xs font-mono text-gray-600 bg-gray-50 p-2 rounded max-h-16 overflow-y-auto">
                  {solutionMoves.join(" ")}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* AI Solver Section */}
      <Card className="border-2 border-blue-200 bg-blue-50/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-blue-600" />
            AI Cube Solver
          </CardTitle>
          <CardDescription>Real algorithm that can solve any scrambled state</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="bg-white p-4 rounded-lg border">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Target className="w-4 h-4 text-green-600" />
              Layer-by-Layer Algorithm
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• ✅ Solves from ANY scrambled state</li>
              <li>• 🧠 Uses real-world solving logic</li>
              <li>• 🎯 7-step systematic approach</li>
              <li>• ⚡ Guaranteed solution in ~50-100 moves</li>
            </ul>
          </div>

          <Button
            onClick={solveCube}
            disabled={isAnimating || isSolving || isSolved()}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isSolving ? (
              <>
                <Brain className="w-4 h-4 mr-2 animate-pulse" />
                AI Solving...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" />
                Solve with AI Algorithm
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Learning Mode Section */}
      <Card className="border-2 border-purple-200 bg-purple-50/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-purple-600" />
            Learning Mode
          </CardTitle>
          <CardDescription>Practice solving with AI guidance and hints</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Button
              onClick={() => {
                /* Add hint functionality */
              }}
              disabled={isAnimating || isSolving || isSolved()}
              variant="outline"
              className="text-sm"
            >
              <Lightbulb className="w-4 h-4 mr-2" />
              Get Hint
            </Button>

            <Button
              onClick={() => {
                /* Add next step functionality */
              }}
              disabled={isAnimating || isSolving || isSolved()}
              variant="outline"
              className="text-sm"
            >
              <ArrowRight className="w-4 h-4 mr-2" />
              Next Step
            </Button>
          </div>

          <Button
            onClick={() => {
              /* Add practice mode */
            }}
            disabled={isAnimating || isSolving}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Practice Mode
          </Button>
        </CardContent>
      </Card>

      {/* Move Sequence Input */}
      <Card>
        <CardHeader>
          <CardTitle>Move Sequence</CardTitle>
          <CardDescription>Enter moves like: R U R&apos; U&apos; F R F&apos;</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <Label htmlFor="moves">Moves</Label>
            <Input
              id="moves"
              value={moveSequence}
              onChange={(e) => setMoveSequence(e.target.value)}
              placeholder="R U R' U' F R F'"
              disabled={isAnimating || isSolving}
              className="font-mono"
            />
          </div>
          <Button
            onClick={executeMoveSequence}
            disabled={!moveSequence.trim() || isAnimating || isSolving}
            className="w-full"
          >
            <Play className="w-4 h-4 mr-2" />
            Execute Sequence
          </Button>
        </CardContent>
      </Card>

      {/* Move Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Face Rotations</CardTitle>
          <CardDescription>Click to rotate each face with smooth physics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            {moves.map((moveData) => {
              const Icon = moveData.icon
              const isCurrentMove = currentMove === moveData.move
              return (
                <Button
                  key={moveData.move}
                  onClick={() => performMove(moveData.move)}
                  disabled={isAnimating || isSolving}
                  variant="outline"
                  className={`h-16 flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
                    isCurrentMove
                      ? "bg-blue-100 border-blue-300 scale-95 shadow-inner"
                      : "hover:scale-105 hover:shadow-md"
                  } ${moveData.color}`}
                >
                  <div className="flex items-center gap-1">
                    <Icon className={`w-5 h-5 ${isCurrentMove ? "animate-pulse text-blue-600" : ""}`} />
                    <span className="font-bold text-lg">{moveData.label}</span>
                  </div>
                  <span className="text-xs text-gray-500">{moveData.description}</span>
                  {isCurrentMove && (
                    <div className="w-full bg-blue-200 rounded-full h-1 mt-1">
                      <div
                        className="bg-blue-600 h-1 rounded-full transition-all duration-100"
                        style={{ width: `${animationProgress * 100}%` }}
                      />
                    </div>
                  )}
                </Button>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            onClick={scrambleCube}
            disabled={isAnimating || isSolving}
            className="w-full bg-transparent hover:bg-gray-50 transition-all duration-200"
            variant="outline"
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Scramble Cube
          </Button>

          <Button
            onClick={resetCube}
            disabled={isAnimating || isSolving}
            className="w-full bg-transparent hover:bg-gray-50 transition-all duration-200"
            variant="outline"
          >
            <RotateCounterClockwise className="w-4 h-4 mr-2" />
            Reset to Solved
          </Button>
        </CardContent>
      </Card>

      {/* Move History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="w-4 h-4" />
            Move History ({moveHistory.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-32">
            {moveHistory.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {moveHistory.map((move, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className={`text-xs font-mono transition-all duration-200 ${
                      index === moveHistory.length - 1 ? "bg-blue-100 border-blue-300 scale-110" : ""
                    }`}
                  >
                    {index + 1}. {move}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">No moves yet</p>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Algorithm Info */}
      <Card>
        <CardHeader>
          <CardTitle>Algorithm Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            • <strong>Method:</strong> Layer-by-Layer (Beginners Method)
          </p>
          <p>
            • <strong>Steps:</strong> 7 systematic solving phases
          </p>
          <p>
            • <strong>Complexity:</strong> O(n³) time, O(1) space
          </p>
          <p>
            • <strong>Moves:</strong> Typically 50-100 moves
          </p>
          <p>
            • <strong>Guarantee:</strong> Solves any valid 3x3 state
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
