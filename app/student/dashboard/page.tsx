"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useI18n } from "@/lib/i18n-context"
import { Header } from "@/components/Header"
import { SubjectCard } from "@/components/SubjectCard"
import { getFromLocalStorage } from "@/lib/utils"
import type { Student } from "@/types"
import { SAMPLE_EXERCISES, SAMPLE_STUDENTS } from "@/lib/sampleData"

export default function StudentDashboard() {
  const { user, loading } = useAuth()
  const { t } = useI18n()
  const router = useRouter()
  const [student, setStudent] = useState<Student | null>(null)

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== "student") {
        router.push("/")
        return
      }

      // Initialize sample data if not exists
      const existingStudents = getFromLocalStorage("students")
      if (!existingStudents) {
        localStorage.setItem("students", JSON.stringify(SAMPLE_STUDENTS))
      }

      const existingExercises = getFromLocalStorage("exercises")
      if (!existingExercises) {
        localStorage.setItem("exercises", JSON.stringify(SAMPLE_EXERCISES))
      }

      // Get current student data
      const students = getFromLocalStorage("students") || SAMPLE_STUDENTS
      const currentStudent = students.find((s: Student) => s.id === user.id)
      setStudent(currentStudent || null)
    }
  }, [user, loading, router])

  const getExerciseStats = (subject: "math" | "german" | "english") => {
    if (!student) return { completed: 0, total: 0 }

    const exercises = getFromLocalStorage("exercises") || SAMPLE_EXERCISES
    const subjectExercises = exercises.filter(
      (ex: any) => ex.subject === subject && ex.level <= student.progress[subject].level,
    )

    return {
      completed: student.progress[subject].completed.length,
      total: subjectExercises.length,
    }
  }

  const handleContinueSubject = (subject: "math" | "german" | "english") => {
    if (!student) return
    const level = student.progress[subject].level
    router.push(`/student/exercise/${subject}/${level}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">{t("loading")}...</p>
        </div>
      </div>
    )
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Schülerdaten nicht gefunden.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t("welcomeBack")}, {student.name}!
          </h1>
          <p className="text-gray-600">Wähle ein Fach, um loszulegen.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(["math", "english"] as const).map((subject) => {
            const stats = getExerciseStats(subject)
            return (
              <div key={subject} className="transform transition-transform duration-200 hover:scale-[1.02]">
                <SubjectCard
                  subject={subject}
                  level={student.progress[subject].level}
                  completedExercises={stats.completed}
                  totalExercises={stats.total}
                  onContinue={() => handleContinueSubject(subject)}
                />
              </div>
            )
          })}

          {/* Science placeholder card */}
          <div className="group bg-white p-6 rounded-xl shadow-sm border border-green-100 hover:shadow-lg transform transition-all duration-200 hover:scale-[1.02]">
            <div className="bg-green-500 p-4 rounded-lg w-fit mb-4">
              {/* Simple science emoji/icon */}
              <span className="text-2xl" role="img" aria-label="science">🧪</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Science</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Level 1</span>
                <span>0/0 Aufgaben</span>
              </div>
              <div className="w-full h-2 rounded bg-gray-100 overflow-hidden">
                <div className="h-2 bg-green-400 w-0" />
              </div>
              <button
                disabled
                className="w-full h-12 rounded-md bg-gray-200 text-gray-500 cursor-not-allowed"
              >
                Bald verfügbar
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">{student.coins}</div>
            <p className="text-gray-600">{t("coins")}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {student.progress.math.completed.length +
                student.progress.german.completed.length +
                student.progress.english.completed.length}
            </div>
            <p className="text-gray-600">{t("exercisesCompleted")}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              {Math.max(student.progress.math.level, student.progress.german.level, student.progress.english.level)}
            </div>
            <p className="text-gray-600">{t("level")}</p>
          </div>
        </div>
      </main>
    </div>
  )
}
