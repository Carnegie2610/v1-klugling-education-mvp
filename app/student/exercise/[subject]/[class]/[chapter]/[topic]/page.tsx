"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Header } from "@/components/Header"
import { ExerciseCard } from "@/components/ExerciseCard"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Trophy } from "lucide-react"
import { getFromLocalStorage, updateStudentCoins, updateStudentProgress } from "@/lib/utils"
import type { Exercise, Student } from "@/types"
import { SAMPLE_EXERCISES, SUBJECT_CONFIG } from "@/lib/sampleData"

export default function ExerciseRunnerPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const params = useParams<{ subject: string; class: string; chapter: string; topic: string }>()

  const subject = (params.subject as any) as "math" | "german" | "english"
  const classLevel = Number.parseInt(params.class as string)
  const chapter = params.chapter as string
  const topic = decodeURIComponent(params.topic as string)

  const [exercises, setExercises] = useState<Exercise[]>([])
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [student, setStudent] = useState<Student | null>(null)
  const [completedExercises, setCompletedExercises] = useState<string[]>([])

  const headerTitle = useMemo(() => {
    const subjName = SUBJECT_CONFIG[subject]?.name || subject
    return `${subjName} – Klasse ${classLevel} • ${chapter}`
  }, [subject, classLevel, chapter])

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== "student") {
        router.push("/")
        return
      }

      // Load exercises from storage or sample
      const allExercises = (getFromLocalStorage("exercises") || SAMPLE_EXERCISES) as any[]

      // Support new schema (class/chapter/topic) and legacy (level)
      const filtered = allExercises.filter((ex: any) => {
        const matchesSubject = ex.subject === subject
        const matchesClass = typeof ex.class === "number" ? ex.class === classLevel : ex.level === classLevel
        const matchesChapter = ex.chapter ? String(ex.chapter) === String(chapter) : true
        const matchesTopic = ex.topic ? String(ex.topic) === String(topic) : true
        return matchesSubject && matchesClass && matchesChapter && matchesTopic
      }) as Exercise[]

      setExercises(filtered)

      // Current student
      const students = getFromLocalStorage("students") || []
      const currentStudent = students.find((s: Student) => s.id === user.id)
      setStudent(currentStudent || null)
      if (currentStudent) {
        setCompletedExercises(currentStudent.progress[subject].completed)
      }
    }
  }, [user, loading, router, subject, classLevel, chapter, topic])

  const handleAnswer = (correct: boolean) => {
    setIsCorrect(correct)
    setShowFeedback(true)

    if (correct && student) {
      const currentExercise = exercises[currentExerciseIndex]
      const reward = (currentExercise as any).coinReward ?? 1
      updateStudentCoins(student.id, reward)

      if (!completedExercises.includes(currentExercise.id)) {
        updateStudentProgress(student.id, subject, currentExercise.id)
        setCompletedExercises([...completedExercises, currentExercise.id])
      }
    }

    setTimeout(() => {
      if (correct) {
        handleNextExercise()
      } else {
        setShowFeedback(false)
      }
    }, 2000)
  }

  const handleNextExercise = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1)
      setShowFeedback(false)
      setIsCorrect(false)
    } else {
      if (student) {
        updateStudentProgress(student.id, subject, "", classLevel + 1)
      }
      router.push("/student/dashboard")
    }
  }

  const handleBack = () => {
    router.push(`/student/exercise/${subject}/${classLevel}/${encodeURIComponent(chapter)}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Lade Aufgaben...</p>
        </div>
      </div>
    )
  }

  if (exercises.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Keine Aufgaben verfügbar</h1>
            <p className="text-gray-600 mb-6">
              Für {SUBJECT_CONFIG[subject]?.name || subject} – Klasse {classLevel} ({chapter} • {topic}) sind noch keine Aufgaben vorhanden.
            </p>
            <Button onClick={handleBack} className="flex items-center space-x-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Zurück</span>
            </Button>
          </div>
        </main>
      </div>
    )
  }

  const currentExercise = exercises[currentExerciseIndex]
  const progress = ((currentExerciseIndex + 1) / exercises.length) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={handleBack} className="flex items-center space-x-2 bg-transparent">
            <ArrowLeft className="h-4 w-4" />
            <span>Zurück</span>
          </Button>

          <div className="text-center">
            <h1 className="text-xl font-bold text-gray-900">
              {headerTitle}
            </h1>
            <p className="text-sm text-gray-600">
              Thema: {topic} • Aufgabe {currentExerciseIndex + 1} von {exercises.length}
            </p>
          </div>

          <div className="w-20"></div>
        </div>

        <div className="mb-8">
          <div className="bg-gray-200 rounded-full h-2">
            <div className="bg-indigo-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <ExerciseCard exercise={currentExercise} onAnswer={handleAnswer} showFeedback={showFeedback} isCorrect={isCorrect} />
      </main>
    </div>
  )
}


