"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Lightbulb, CheckCircle, XCircle, Coins } from "lucide-react"
import { useI18n } from "@/lib/i18n-context"
import type { Exercise } from "@/types"

interface ExerciseCardProps {
  exercise: Exercise
  onAnswer: (correct: boolean) => void
  showFeedback: boolean
  isCorrect?: boolean
}

export function ExerciseCard({ exercise, onAnswer, showFeedback, isCorrect }: ExerciseCardProps) {
  const { t } = useI18n()
  const [showHint, setShowHint] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [textAnswer, setTextAnswer] = useState("")
  const [wrongAttempts, setWrongAttempts] = useState(0)
  const [coinBurst, setCoinBurst] = useState(false)
  const [hintUses, setHintUses] = useState(0)

  useEffect(() => {
    if (showFeedback && isCorrect) {
      setCoinBurst(true)
      const timer = setTimeout(() => setCoinBurst(false), 1200)
      return () => clearTimeout(timer)
    }
  }, [showFeedback, isCorrect])

  const handleAnswerClick = (answerIndex: number) => {
    if (showFeedback) return

    setSelectedAnswer(answerIndex)

    let correct = false
    if (exercise.type === "multiple_choice") {
      const expected = (exercise as any).correctAnswer ?? (exercise as any).correct_answer
      correct = answerIndex === expected
    } else if (exercise.type === "yes_no") {
      const isYes = answerIndex === 0
      const expected = (exercise as any).correctAnswer ?? (exercise as any).correct_answer
      correct = isYes === expected
    }

    onAnswer(correct)

    if (!correct) {
      setWrongAttempts((prev) => {
        const next = prev + 1
        if (next >= 3) {
          setShowHint(true)
          setHintUses((h) => h + 1)
        }
        return next
      })
    }
  }

  const handleTextSubmit = () => {
    if (showFeedback || !textAnswer.trim()) return

    // Simple text comparison (case insensitive, trimmed)
    const userAnswer = textAnswer.trim().toLowerCase()
    const expectedRaw = (exercise as any).correctAnswer ?? (exercise as any).correct_answer
    const correctAnswer = String(expectedRaw).trim().toLowerCase()
    
    const correct = userAnswer === correctAnswer
    onAnswer(correct)

    if (!correct) {
      setWrongAttempts((prev) => {
        const next = prev + 1
        if (next >= 3) {
          setShowHint(true)
          setHintUses((h) => h + 1)
        }
        return next
      })
    }
  }

  const getButtonVariant = (index: number) => {
    if (!showFeedback) return "outline"
    if (selectedAnswer === index) {
      return isCorrect ? "default" : "destructive"
    }
    return "outline"
  }

  const getButtonClassName = (index: number) => {
    let baseClass = "h-16 md:h-20 text-lg md:text-xl font-semibold transition-all duration-200 rounded-2xl"

    if (!showFeedback) {
      baseClass += " hover:scale-105"
    }

    if (showFeedback && selectedAnswer === index) {
      if (isCorrect) {
        baseClass += " bg-green-500 hover:bg-green-500 text-white"
      } else {
        baseClass += " bg-red-500 hover:bg-red-500 text-white"
      }
    }

    return baseClass
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl text-center text-balance">{exercise.question}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Answer Options */}
        {exercise.type === "text_input" ? (
          <div className="space-y-4">
            <div className="flex flex-col space-y-4">
              <Input
                type="text"
                placeholder="Gib deine Antwort ein..."
                value={textAnswer}
                onChange={(e) => setTextAnswer(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleTextSubmit()}
                disabled={showFeedback}
                className="text-lg h-14 md:h-16 rounded-2xl"
              />
              <Button
                onClick={handleTextSubmit}
                disabled={showFeedback || !textAnswer.trim()}
                className="bg-indigo-600 hover:bg-indigo-700 h-14 md:h-16 text-lg md:text-xl rounded-2xl"
              >
                Antwort abschicken
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exercise.options.map((option, index) => (
              <Button
                key={index}
                variant={getButtonVariant(index)}
                className={getButtonClassName(index)}
                onClick={() => handleAnswerClick(index)}
                disabled={showFeedback}
              >
                {option}
              </Button>
            ))}
          </div>
        )}

        {/* Feedback */}
        {showFeedback && (
          <div className="text-center space-y-4 relative">
            {isCorrect ? (
              <div className="flex items-center justify-center space-x-2 text-green-600">
                <CheckCircle className="h-8 w-8" />
                <div>
                  <p className="text-xl font-bold">{t("correct")}</p>
                  <div className="flex items-center justify-center space-x-1 text-yellow-600 mt-2">
                    <Coins className="h-5 w-5" />
                    <span className="font-semibold">{t("coinsEarned")}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2 text-red-600">
                <XCircle className="h-8 w-8" />
                <div>
                  <p className="text-xl font-bold">{t("incorrect")}</p>
                  {exercise.type === "text_input" ? (
                    <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-800">
                        <span className="font-medium">Richtige Antwort:</span> {(exercise as any).correctAnswer ?? (exercise as any).correct_answer}
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-600 mt-1">Versuche es nochmal!</p>
                  )}
                </div>
              </div>
            )}

            {isCorrect && coinBurst && (
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-x-0 -top-6 flex justify-center">
                  <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-800 text-sm font-extrabold animate-bounce">
                    +{(exercise as any).coinReward ?? 1} coins
                  </span>
                </div>
                <div className="absolute left-1/4 -top-3 animate-ping">
                  <Coins className="h-5 w-5 text-yellow-500" />
                </div>
                <div className="absolute right-1/4 -top-4 animate-ping [animation-delay:150ms]">
                  <Coins className="h-5 w-5 text-yellow-500" />
                </div>
                <div className="absolute left-1/2 -top-2 animate-ping [animation-delay:300ms]">
                  <Coins className="h-5 w-5 text-yellow-500" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Hint System: shows after first failed attempt; auto-reveals after 3 */}
        {!showFeedback && wrongAttempts >= 1 && (
          <div className="text-center animate-in fade-in duration-300">
            {!showHint && (
              <Button
                variant="ghost"
                onClick={() => {
                  setShowHint(true)
                  setHintUses((h) => h + 1)
                }}
                className="flex items-center space-x-2 mx-auto"
              >
                <Lightbulb className="h-4 w-4" />
                <span>Brauchst du einen Tipp?</span>
              </Button>
            )}

            {showHint && (
              <div className="mt-3 p-4 bg-yellow-50 border border-yellow-200 rounded-xl animate-in fade-in zoom-in-50 duration-300">
                <p className="text-sm text-yellow-800">{exercise.hint}</p>

                <div className="mt-3">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setShowHint(false)
                      setSelectedAnswer(null)
                      setTextAnswer("")
                    }}
                    className="h-10 rounded-xl"
                  >
                    Nochmal versuchen
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
