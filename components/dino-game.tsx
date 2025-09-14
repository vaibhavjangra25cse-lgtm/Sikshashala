"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

type Question = {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  difficulty: "easy" | "medium" | "hard"
}

type GameState = "waiting" | "running" | "paused" | "gameOver" | "completed"

type GameStats = {
  obstaclesCleared: number
  questionsAnswered: number
  correctAnswers: number
  wrongAnswers: number
  currentStreak: number
  maxStreak: number
}

const sampleQuestions: Record<string, Question[]> = {
  english: [
    {
      id: "eng1",
      question: "What is the plural of 'child'?",
      options: ["childs", "children", "childes", "child"],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: "eng2",
      question: "Which word is a noun?",
      options: ["quickly", "beautiful", "happiness", "running"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: "eng3",
      question: "What is the past tense of 'go'?",
      options: ["goed", "went", "gone", "going"],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: "eng4",
      question: "Which sentence is correct?",
      options: ["She don't like apples", "She doesn't likes apples", "She doesn't like apples", "She not like apples"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: "eng5",
      question: "What is a synonym for 'happy'?",
      options: ["sad", "angry", "joyful", "tired"],
      correctAnswer: 2,
      difficulty: "hard",
    },
  ],
  maths: [
    {
      id: "math1",
      question: "What is 5 + 3?",
      options: ["6", "7", "8", "9"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: "math2",
      question: "What is 12 - 7?",
      options: ["4", "5", "6", "7"],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: "math3",
      question: "What is 6 × 4?",
      options: ["20", "22", "24", "26"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: "math4",
      question: "What is 48 ÷ 6?",
      options: ["6", "7", "8", "9"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: "math5",
      question: "What is 15% of 200?",
      options: ["25", "30", "35", "40"],
      correctAnswer: 1,
      difficulty: "hard",
    },
  ],
  science: [
    {
      id: "sci1",
      question: "What do plants need to make food?",
      options: ["Water only", "Sunlight only", "Water and sunlight", "Soil only"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: "sci2",
      question: "How many legs does a spider have?",
      options: ["6", "8", "10", "12"],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: "sci3",
      question: "What is the largest planet in our solar system?",
      options: ["Earth", "Mars", "Jupiter", "Saturn"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: "sci4",
      question: "What gas do plants absorb from the air?",
      options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: "sci5",
      question: "What is the chemical symbol for water?",
      options: ["H2O", "CO2", "O2", "NaCl"],
      correctAnswer: 0,
      difficulty: "hard",
    },
  ],
}

export type DinoGameProps = {
  subject: string
  classNum: number
  onGameComplete: (stats: any) => void
  onBack: () => void
  obstacleSpeed: number // <-- Add this line
}

export function DinoGame({ subject, classNum, onGameComplete, onBack, obstacleSpeed }: DinoGameProps) {
  const [gameState, setGameState] = useState<GameState>("waiting")
  const [currentObstacle, setCurrentObstacle] = useState(0)
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null)
  const [showQuestion, setShowQuestion] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isJumping, setIsJumping] = useState(false)
  const [dinoPosition, setDinoPosition] = useState(50)
  const [obstaclePosition, setObstaclePosition] = useState(800)
  const [gameStats, setGameStats] = useState<GameStats>({
    obstaclesCleared: 0,
    questionsAnswered: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    currentStreak: 0,
    maxStreak: 0,
  })

  const gameRef = useRef<HTMLDivElement>(null)
  const questions = sampleQuestions[subject] || sampleQuestions.english

  const getRandomQuestion = useCallback(() => {
    const availableQuestions = questions.filter((q) => {
      if (currentObstacle < 5) return q.difficulty === "easy"
      if (currentObstacle < 10) return q.difficulty === "medium"
      return q.difficulty === "hard"
    })
    return availableQuestions[Math.floor(Math.random() * availableQuestions.length)]
  }, [questions, currentObstacle])

  const handleJump = useCallback(() => {
    if (gameState !== "running" || isJumping || showQuestion) return

    setIsJumping(true)
    setShowQuestion(true)
    setCurrentQuestion(getRandomQuestion())

    setTimeout(() => {
      setIsJumping(false)
    }, 600)
  }, [gameState, isJumping, showQuestion, getRandomQuestion])

  const handleAnswerSelect = (answerIndex: number) => {
    if (!currentQuestion) return

    setSelectedAnswer(answerIndex)
    const isCorrect = answerIndex === currentQuestion.correctAnswer

    setTimeout(() => {
      setGameStats((prev) => {
        const newStats = {
          ...prev,
          questionsAnswered: prev.questionsAnswered + 1,
          correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
          wrongAnswers: prev.wrongAnswers + (isCorrect ? 0 : 1),
          currentStreak: isCorrect ? prev.currentStreak + 1 : 0,
          maxStreak: isCorrect ? Math.max(prev.maxStreak, prev.currentStreak + 1) : prev.maxStreak,
          obstaclesCleared: prev.obstaclesCleared + 1,
        }
        return newStats
      })

      setCurrentObstacle((prev) => prev + 1)
      setShowQuestion(false)
      setSelectedAnswer(null)
      setCurrentQuestion(null)

      if (currentObstacle + 1 >= 15) {
        setGameState("completed")
      }
    }, 1500)
  }

  const startGame = () => {
    setGameState("running")
    setCurrentObstacle(0)
    setDinoPosition(50)
    setObstaclePosition(800)
    setGameStats({
      obstaclesCleared: 0,
      questionsAnswered: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      currentStreak: 0,
      maxStreak: 0,
    })
  }

  const resetGame = () => {
    setGameState("waiting")
    setCurrentObstacle(0)
    setShowQuestion(false)
    setSelectedAnswer(null)
    setCurrentQuestion(null)
    setDinoPosition(50)
    setObstaclePosition(800)
  }

  // Game animation loop
  useEffect(() => {
    if (gameState !== "running") return

    const gameLoop = setInterval(() => {
      setObstaclePosition((prev) => {
        if (prev <= -100) {
          return 800 // Reset obstacle position
        }
        return prev - obstacleSpeed // <-- Use the prop here!
      })
    }, 50)

    return () => clearInterval(gameLoop)
  }, [gameState, obstacleSpeed]) // <-- Add obstacleSpeed to dependencies

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault()
        handleJump()
      }
    }

    if (gameState === "running") {
      window.addEventListener("keydown", handleKeyPress)
    }

    return () => {
      window.removeEventListener("keydown", handleKeyPress)
    }
  }, [gameState, handleJump])

  useEffect(() => {
    if (gameState === "completed") {
      onGameComplete(gameStats)
    }
  }, [gameState, gameStats, onGameComplete])

  if (gameState === "waiting") {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="p-8 bg-white/80 backdrop-blur-sm text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center shadow-2xl">
              <div className="text-6xl animate-bounce">🦕</div>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to have fun! 🎮</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Jump over 15 obstacles and answer questions to complete the game! 🚀
            </p>
            <div className="bg-muted p-4 rounded-lg mb-6">
              <h3 className="font-semibold text-foreground mb-2">How to Play: 📋</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Press SPACE or click the jump button to jump and get a question ❓</li>
                <li>• Answer the question that appears every time you jump 🤔</li>
                <li>• Complete all 15 questions to win the game 🏆</li>
                <li>• Questions get harder as you progress 📈</li>
              </ul>
            </div>
          </div>
          <div className="space-y-4">
            <Button
              onClick={startGame}
              size="lg"
              className="px-8 py-3 text-lg bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
            >
              Start Game 🎯
            </Button>
            <div>
              <Button variant="outline" onClick={onBack}>
                Back to Subject Selection
              </Button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Game Stats */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-6">
            <div className="text-sm">
              <span className="text-muted-foreground">Questions:</span>
              <span className="font-bold text-foreground ml-2">{currentObstacle}/15</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">Correct:</span>
              <span className="font-bold text-green-600 ml-2">{gameStats.correctAnswers}</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">Streak:</span>
              <span className="font-bold text-blue-600 ml-2">{gameStats.currentStreak}</span>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={resetGame}>
            Reset Game
          </Button>
        </div>
        <Progress value={(currentObstacle / 15) * 100} className="h-3" />
      </div>

      <Card
        className="relative overflow-hidden bg-gradient-to-b from-sky-200 to-green-200 border-4 border-red-300 shadow-2xl"
        style={{ height: "400px" }}
      >
        {/* Sky background with clouds */}
        <div className="absolute inset-0">
          <div className="absolute top-8 left-16 text-4xl opacity-60 animate-float">☁️</div>
          <div className="absolute top-12 right-24 text-3xl opacity-50 animate-float" style={{ animationDelay: "1s" }}>
            ☁️
          </div>
          <div className="absolute top-6 right-48 text-2xl opacity-40 animate-float" style={{ animationDelay: "2s" }}>
            ☁️
          </div>
        </div>

        {/* Ground */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-r from-green-400 via-green-500 to-green-600 border-t-4 border-green-700"></div>

        {/* Ground pattern */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-r from-yellow-600 to-orange-600"></div>

        <div
          className={`absolute transition-all duration-300 ease-out z-20`}
          style={{
            left: `${dinoPosition}px`,
            // Increased jump height from 120px to 180px for higher jumps
            bottom: isJumping ? "180px" : "64px",
            transform: isJumping ? "rotate(-10deg) scale(1.1)" : "rotate(0deg) scale(1)",
          }}
        >
          <div className="relative">
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 via-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-2xl border-4 border-green-800">
              <span className="text-3xl">🦕</span>
            </div>
            {/* Dino shadow */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-3 bg-black/20 rounded-full blur-sm"></div>
          </div>
        </div>

        {gameState === "running" && (
          <div
            className="absolute transition-all duration-75 ease-linear z-10"
            style={{
              left: `${obstaclePosition}px`,
              bottom: "64px",
            }}
          >
            <div className="relative">
              <div className="w-12 h-20 bg-gradient-to-t from-red-600 via-red-500 to-red-400 rounded-lg flex items-center justify-center shadow-2xl border-4 border-red-800">
                <span className="text-2xl">🌵</span>
              </div>
              {/* Obstacle shadow */}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-8 h-3 bg-black/20 rounded-full blur-sm"></div>
            </div>
          </div>
        )}

        {/* Game controls */}
        <div className="absolute bottom-6 right-6 z-30">
          <Button
            onClick={handleJump}
            disabled={isJumping || showQuestion}
            size="lg"
            className="px-6 py-3 text-lg font-bold bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-xl border-2 border-red-700 transform hover:scale-105 transition-all"
          >
            JUMP (SPACE) 🦘
          </Button>
        </div>

        {/* Instructions */}
        <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-xl border-2 border-red-200 z-30">
          <p className="text-sm font-bold text-red-700">Press SPACE to jump and get a question! 🎯</p>
          <p className="text-xs text-red-600 mt-1">Every jump = New question! 📚</p>
        </div>

        {/* Score display */}
        <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-lg shadow-xl border-2 border-green-200 z-30">
          <p className="text-lg font-bold text-green-700">Score: {gameStats.correctAnswers} ✨</p>
          <p className="text-sm text-green-600">Streak: {gameStats.currentStreak} 🔥</p>
        </div>
      </Card>

      {/* Question Modal */}
      {showQuestion && currentQuestion && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl p-8 bg-white shadow-2xl border-4 border-red-200">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-foreground mb-2">Question {currentObstacle + 1} 🤔</h3>
              <div className="text-sm text-muted-foreground mb-4">
                Difficulty: <span className="capitalize font-medium">{currentQuestion.difficulty}</span>
                {currentQuestion.difficulty === "easy" && " 🟢"}
                {currentQuestion.difficulty === "medium" && " 🟡"}
                {currentQuestion.difficulty === "hard" && " 🔴"}
              </div>
              <p className="text-lg text-foreground font-medium">{currentQuestion.question}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={selectedAnswer !== null}
                  variant={
                    selectedAnswer === null
                      ? "outline"
                      : selectedAnswer === index
                        ? index === currentQuestion.correctAnswer
                          ? "default"
                          : "destructive"
                        : index === currentQuestion.correctAnswer
                          ? "default"
                          : "outline"
                  }
                  className="p-4 h-auto text-left justify-start hover:scale-105 transition-all"
                >
                  <span className="font-semibold mr-2">{String.fromCharCode(65 + index)}.</span>
                  {option}
                </Button>
              ))}
            </div>

            {selectedAnswer !== null && (
              <div className="mt-6 text-center">
                <p
                  className={`text-lg font-semibold ${
                    selectedAnswer === currentQuestion.correctAnswer ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {selectedAnswer === currentQuestion.correctAnswer ? "Correct! 🎉" : "Wrong Answer 😔"}
                </p>
                {selectedAnswer !== currentQuestion.correctAnswer && (
                  <p className="text-sm text-muted-foreground mt-2">
                    The correct answer was: {currentQuestion.options[currentQuestion.correctAnswer]} ✅
                  </p>
                )}
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}
