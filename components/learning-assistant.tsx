"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCube } from "./cube-context"
import { Brain, Lightbulb, CheckCircle, AlertCircle, ArrowRight, BookOpen, Target, Zap } from "lucide-react"

export default function LearningAssistant() {
  const { cubeState, performMove, isSolved } = useCube()
  const [currentHint, setCurrentHint] = useState<string | null>(null)
  const [stepValidation, setStepValidation] = useState<{ step: string; status: string; message: string } | null>(null)

  // Analyze current cube state and determine what step user should work on
  const analyzeCurrentState = () => {
    if (isSolved()) {
      return { step: "Complete", status: "success", message: "🎉 Cube is solved! Great job!" }
    }

    // Check white cross (bottom layer edges)
    const whiteColor = "#f5f5f5"
    const whiteCrossComplete = [1, 3, 5, 7].every((pos) => cubeState.D[pos] === whiteColor)

    if (!whiteCrossComplete) {
      return {
        step: "White Cross",
        status: "working",
        message: "Focus on getting white edges to the bottom layer",
      }
    }

    // Check white corners (bottom layer corners)
    const whiteCornersComplete = [0, 2, 6, 8].every((pos) => cubeState.D[pos] === whiteColor)

    if (!whiteCornersComplete) {
      return {
        step: "White Corners",
        status: "working",
        message: "Use R U R' U' algorithm to position white corners",
      }
    }

    // Check middle layer
    const middleLayerComplete =
      cubeState.F[3] === cubeState.F[4] &&
      cubeState.R[3] === cubeState.R[4] &&
      cubeState.B[3] === cubeState.B[4] &&
      cubeState.L[3] === cubeState.L[4]

    if (!middleLayerComplete) {
      return {
        step: "Middle Layer",
        status: "working",
        message: "Position middle layer edges using right/left algorithms",
      }
    }

    // Check yellow cross
    const yellowColor = "#ffd700"
    const yellowCrossComplete = [1, 3, 5, 7].every((pos) => cubeState.U[pos] === yellowColor)

    if (!yellowCrossComplete) {
      return {
        step: "Yellow Cross",
        status: "working",
        message: "Use F R U R' U' F' algorithm to form yellow cross",
      }
    }

    // Check yellow corners orientation
    const yellowCornersOriented = [0, 2, 6, 8].every((pos) => cubeState.U[pos] === yellowColor)

    if (!yellowCornersOriented) {
      return {
        step: "Yellow Corners",
        status: "working",
        message: "Use R U R' U R U2 R' to orient yellow corners",
      }
    }

    return {
      step: "Final Layer",
      status: "working",
      message: "Use permutation algorithms to finish the cube",
    }
  }

  const getHintForCurrentStep = () => {
    const analysis = analyzeCurrentState()
    setStepValidation(analysis)

    // Provide specific hints based on current step
    switch (analysis.step) {
      case "White Cross":
        setCurrentHint(
          "Look for white edge pieces and use F2 or R2 moves to bring them to the bottom layer. Make sure the side colors match their centers!",
        )
        break
      case "White Corners":
        setCurrentHint(
          "Position a white corner above where it belongs, then use R U R' U' repeatedly until the white sticker faces down.",
        )
        break
      case "Middle Layer":
        setCurrentHint(
          "Find an edge piece in the top layer without yellow. Position it above its target, then use the right-hand or left-hand algorithm.",
        )
        break
      case "Yellow Cross":
        setCurrentHint(
          "Apply F R U R' U' F' algorithm. You might need to do it 1-3 times depending on your current pattern (dot, L-shape, or line).",
        )
        break
      case "Yellow Corners":
        setCurrentHint(
          "Position a corner that needs orienting in the front-right, then apply R U R' U R U2 R' until yellow faces up. Repeat for each corner.",
        )
        break
      case "Final Layer":
        setCurrentHint(
          "Use corner permutation (R' F R' B2 R F' R' B2 R2) and edge permutation (R U R' F' R U R' U' R' F R2 U' R') algorithms.",
        )
        break
      default:
        setCurrentHint("Great job! Your cube is solved! 🎉")
    }
  }

  const executeHintAlgorithm = () => {
    const analysis = analyzeCurrentState()

    // Execute the suggested algorithm for current step
    const algorithms: { [key: string]: string[] } = {
      "White Cross": ["F", "F"],
      "White Corners": ["R", "U", "R'", "U'"],
      "Middle Layer": ["U", "R", "U'", "R'", "U'", "F'", "U", "F"],
      "Yellow Cross": ["F", "R", "U", "R'", "U'", "F'"],
      "Yellow Corners": ["R", "U", "R'", "U", "R", "U", "U", "R'"],
      "Final Layer": ["R", "U", "R'", "F'", "R", "U", "R'", "U'", "R'", "F", "R", "R", "U'", "R'"],
    }

    const algorithm = algorithms[analysis.step]
    if (algorithm) {
      algorithm.forEach((move, index) => {
        setTimeout(() => performMove(move), index * 800)
      })
    }
  }

  const currentAnalysis = analyzeCurrentState()

  return (
    <div className="space-y-4">
      {/* Current Step Analysis */}
      <Card className="border-2 border-indigo-200 bg-indigo-50/30">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-600" />
            AI Learning Assistant
          </CardTitle>
          <CardDescription>Get personalized guidance based on your cube s current state</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Current Focus:</span>
            <Badge
              variant={currentAnalysis.status === "success" ? "default" : "secondary"}
              className={currentAnalysis.status === "success" ? "bg-green-600" : "bg-blue-600"}
            >
              {currentAnalysis.step}
            </Badge>
          </div>

          <div className="p-3 bg-white rounded-lg border">
            <div className="flex items-start gap-2">
              <Target className="w-4 h-4 text-blue-600 mt-0.5" />
              <p className="text-sm">{currentAnalysis.message}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button onClick={getHintForCurrentStep} variant="outline" size="sm" className="text-sm bg-transparent">
              <Lightbulb className="w-4 h-4 mr-2" />
              Get Hint
            </Button>

            <Button
              onClick={executeHintAlgorithm}
              variant="outline"
              size="sm"
              className="text-sm bg-transparent"
              disabled={currentAnalysis.step === "Complete"}
            >
              <Zap className="w-4 h-4 mr-2" />
              Show Algorithm
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Hint Display */}
      {currentHint && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-4">
            <div className="flex items-start gap-2">
              <Lightbulb className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-yellow-800 mb-1">💡 Hint:</h4>
                <p className="text-sm text-yellow-700">{currentHint}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step Validation */}
      {stepValidation && (
        <Card
          className={`border-2 ${
            stepValidation.status === "success" ? "border-green-200 bg-green-50" : "border-blue-200 bg-blue-50"
          }`}
        >
          <CardContent className="pt-4">
            <div className="flex items-start gap-2">
              {stepValidation.status === "success" ? (
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              )}
              <div>
                <h4
                  className={`font-medium mb-1 ${
                    stepValidation.status === "success" ? "text-green-800" : "text-blue-800"
                  }`}
                >
                  {stepValidation.step} Status:
                </h4>
                <p className={`text-sm ${stepValidation.status === "success" ? "text-green-700" : "text-blue-700"}`}>
                  {stepValidation.message}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Learning Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Learning Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              "Learn Notation",
              "White Cross",
              "White Corners",
              "Middle Layer",
              "Yellow Cross",
              "Yellow Corners",
              "Final Layer",
            ].map((step, index) => {
              const isCurrentStep = step === currentAnalysis.step
              const isCompleted = index < 6 // Simplified completion check

              return (
                <div
                  key={step}
                  className={`flex items-center gap-2 p-2 rounded ${
                    isCurrentStep ? "bg-blue-100 border border-blue-300" : ""
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : isCurrentStep ? (
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                  )}
                  <span
                    className={`text-sm ${
                      isCurrentStep ? "font-medium text-blue-800" : isCompleted ? "text-green-700" : "text-gray-600"
                    }`}
                  >
                    {step}
                  </span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
