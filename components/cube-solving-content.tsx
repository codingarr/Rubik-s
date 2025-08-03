"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { RotateCw, Eye, CheckCircle, Lightbulb } from 'lucide-react'
import { useCube } from "@/components/cube-context"
import LearningAssistant from "@/components/learning-assistant"

// Define types for cube state
type CubeStateType = {
  U: string[]
  D: string[]
  F: string[]
  B: string[]
  L: string[]
  R: string[]
}

export default function CubeSolvingContent() {
  const { cubeState } = useCube()
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState(new Set<number>())
  const [currentStepValidation, setCurrentStepValidation] = useState<string | null>(null)
  const [showDetailedGuide, setShowDetailedGuide] = useState(false)

  const markStepComplete = (stepIndex: number) => {
    setCompletedSteps((prev) => new Set([...prev, stepIndex]))
  }

  const steps = [
    "Learn the Notation",
    "White Cross",
    "White Corners",
    "Middle Layer",
    "Yellow Cross",
    "Yellow Corners",
    "Final Layer",
  ]

  const moveNotations = [
    { move: "U", description: "Up face clockwise", color: "bg-gray-100" },
    { move: "U'", description: "Up face counter-clockwise", color: "bg-gray-50" },
    { move: "D", description: "Down face clockwise", color: "bg-yellow-100" },
    { move: "D'", description: "Down face counter-clockwise", color: "bg-yellow-50" },
    { move: "R", description: "Right face clockwise", color: "bg-blue-100" },
    { move: "R'", description: "Right face counter-clockwise", color: "bg-blue-50" },
    { move: "L", description: "Left face clockwise", color: "bg-green-100" },
    { move: "L'", description: "Left face counter-clockwise", color: "bg-green-50" },
    { move: "F", description: "Front face clockwise", color: "bg-red-100" },
    { move: "F'", description: "Front face counter-clockwise", color: "bg-red-50" },
    { move: "B", description: "Back face clockwise", color: "bg-orange-100" },
    { move: "B'", description: "Back face counter-clockwise", color: "bg-orange-50" },
  ]

  const validateCurrentStep = (stepIndex: number) => {
    // Check if current step is completed correctly
    switch (stepIndex) {
      case 1: // White Cross
        const whiteCrossComplete = checkWhiteCross(cubeState)
        setCurrentStepValidation(whiteCrossComplete ? "✅ White cross complete!" : "❌ White cross needs work")
        break
      case 2: // White Corners
        const whiteCornersComplete = checkWhiteCorners(cubeState)
        setCurrentStepValidation(whiteCornersComplete ? "✅ White corners complete!" : "❌ White corners need work")
        break
      case 3: // Middle Layer
        setCurrentStepValidation("Validation not implemented")
        break
      case 4: // Yellow Cross
        setCurrentStepValidation("Validation not implemented")
        break
      case 5: // Yellow Corners
        setCurrentStepValidation("Validation not implemented")
        break
      case 6: // Final Layer
        setCurrentStepValidation("Validation not implemented")
        break
      default:
        setCurrentStepValidation(null)
    }
  }

  const getAIHintForStep = (stepIndex: number) => {
    // Get AI suggestion for current step
    console.log(`Getting AI hint for step ${stepIndex}`)
    // Implementation would analyze current state and suggest next moves
  }

  const checkWhiteCross = (state: CubeStateType) => {
    // Simple validation - check if white edges are in bottom layer
    const whiteColor = "#f5f5f5"
    return [1, 3, 5, 7].every((pos) => state.D[pos] === whiteColor)
  }

  const checkWhiteCorners = (state: CubeStateType) => {
    // Simple validation - check if white corners are in bottom layer
    const whiteColor = "#f5f5f5"
    return [0, 2, 6, 8].every((pos) => state.D[pos] === whiteColor)
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">🧩 Smart Learning Guide</h1>
        <p className="text-sm text-gray-600">AI-powered step-by-step guidance</p>
      </div>

      {/* AI Learning Assistant */}
      <LearningAssistant />

      {/* Original detailed guide - now collapsible */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">📚 Detailed Guide</CardTitle>
          <CardDescription>Complete step-by-step instructions</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => setShowDetailedGuide(!showDetailedGuide)} variant="outline" className="w-full">
            {showDetailedGuide ? "Hide" : "Show"} Detailed Instructions
          </Button>

          {showDetailedGuide && (
            <div className="mt-4">
              {/* Progress */}
              <div className="mb-6">
                <div className="flex flex-wrap justify-center gap-1 mb-3">
                  {steps.map((step, index) => (
                    <Button
                      key={index}
                      variant={currentStep === index ? "default" : completedSteps.has(index) ? "secondary" : "outline"}
                      size="sm"
                      onClick={() => setCurrentStep(index)}
                      className="text-xs h-8"
                    >
                      {completedSteps.has(index) && <CheckCircle className="w-3 h-3 mr-1 text-green-600" />}
                      {index + 1}
                    </Button>
                  ))}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-green-500 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${(completedSteps.size / steps.length) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-center text-gray-500 mt-2">
                  {completedSteps.size}/{steps.length} steps completed
                </p>
              </div>

              <Tabs value={currentStep.toString()} className="w-full">
                {/* Step 0: Learn the Notation */}
                <TabsContent value="0" className="space-y-4">
                  <Card className="border-blue-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <RotateCw className="w-5 h-5 text-blue-600" />
                        Step 1: Move Notation
                      </CardTitle>
                      <CardDescription>Learn the basic moves</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-2">
                        {moveNotations.slice(0, 6).map((notation, index) => (
                          <div key={index} className={`p-3 rounded-lg border ${notation.color}`}>
                            <div className="text-center">
                              <div className="text-lg font-bold text-gray-800 mb-1">{notation.move}</div>
                              <div className="text-xs text-gray-600">{notation.description}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <h4 className="font-semibold mb-2 text-blue-800">💡 Key Points:</h4>
                        <ul className="space-y-1 text-sm text-blue-700">
                          <li>
                            • <strong>No apostrophe:</strong> Clockwise rotation
                          </li>
                          <li>
                            • <strong>With apostrophe (&apos;):</strong> Counter-clockwise
                          </li>
                          <li>
                            • <strong>Practice:</strong> Try each move on the 3D cube
                          </li>
                        </ul>
                      </div>

                      <div className="flex justify-center">
                        <Button onClick={() => markStepComplete(0)} className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Got it!
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Step 1: White Cross */}
                <TabsContent value="1" className="space-y-4">
                  <Card className="border-green-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Eye className="w-5 h-5 text-green-600" />
                        Step 2: White Cross
                      </CardTitle>
                      <CardDescription>Create the foundation</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <h4 className="font-semibold mb-2 text-green-800">🎯 Goal:</h4>
                        <p className="text-sm text-green-700">
                          Make a white cross on the bottom face where all edge colors match their centers.
                        </p>
                      </div>

                      <div className="bg-white p-4 rounded-lg border">
                        <h4 className="font-semibold mb-2">Common Algorithm:</h4>
                        <div className="font-mono text-sm p-2 bg-gray-100 rounded">F2</div>
                        <p className="text-xs text-gray-600 mt-1">When white edge is above its matching center</p>
                      </div>

                      <div className="flex justify-center">
                        <Button onClick={() => markStepComplete(1)} className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Cross Complete!
                        </Button>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mt-4">
                        <h4 className="font-medium text-blue-800 mb-3">🤖 AI Assistant:</h4>
                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            onClick={() => validateCurrentStep(1)}
                            variant="outline"
                            size="sm"
                            className="text-xs"
                          >
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Check Progress
                          </Button>
                          <Button onClick={() => getAIHintForStep(1)} variant="outline" size="sm" className="text-xs">
                            <Lightbulb className="w-3 h-3 mr-1" />
                            Get Hint
                          </Button>
                        </div>
                        {currentStepValidation && (
                          <div className="mt-2 text-sm font-medium">{currentStepValidation}</div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Add more TabsContent for other steps as needed */}
              </Tabs>

              {/* Navigation */}
              <div className="flex justify-between mt-6 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  size="sm"
                >
                  ← Previous
                </Button>
                <Button
                  onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                  disabled={currentStep === steps.length - 1}
                  size="sm"
                >
                  Next →
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}