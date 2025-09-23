"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Header } from "@/components/Header"
import { ProgressBar } from "@/components/ProgressBar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Target, Award, Calculator, Book, Lightbulb, Flame } from "lucide-react"
import { getFromLocalStorage } from "@/lib/utils"
import type { Student, Exercise } from "@/types"
import { SAMPLE_STUDENTS, SAMPLE_EXERCISES, SUBJECT_CONFIG } from "@/lib/sampleData"

export default function ProgressPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [student, setStudent] = useState<Student | null>(null)
  const [exercises, setExercises] = useState<Exercise[]>([])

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

      // Get current student
      const students = getFromLocalStorage("students") || SAMPLE_STUDENTS
      const currentStudent = students.find((s: Student) => s.id === user.id)
      setStudent(currentStudent)

      // Get all exercises
      const allExercises = getFromLocalStorage("exercises") || SAMPLE_EXERCISES
      setExercises(allExercises)
    }
  }, [user, loading, router])

  const getSubjectProgress = (subject: "math" | "german" | "english") => {
    if (!student) return { completed: 0, total: 0, percentage: 0 }

    const subjectExercises = (exercises as any[]).filter((ex) => {
      const matchesSubject = ex.subject === subject
      const level = ex.class ?? ex.level
      return matchesSubject && level <= student.progress[subject].level
    })
    const completed = student.progress[subject].completed.length
    const total = subjectExercises.length
    const percentage = total > 0 ? (completed / total) * 100 : 0

    return { completed, total, percentage }
  }

  const getTotalProgress = () => {
    if (!student) return { completed: 0, total: 0, percentage: 0 }

    const mathProgress = getSubjectProgress("math")
    const germanProgress = getSubjectProgress("german")
    const englishProgress = getSubjectProgress("english")

    const completed = mathProgress.completed + germanProgress.completed + englishProgress.completed
    const total = mathProgress.total + germanProgress.total + englishProgress.total
    const percentage = total > 0 ? (completed / total) * 100 : 0

    return { completed, total, percentage }
  }

  const getAchievements = () => {
    if (!student) return []

    const achievements = []

    // Coin achievements
    if (student.coins >= 10)
      achievements.push({ title: "Erste 10 Münzen", icon: "🪙", description: "10 Münzen gesammelt" })
    if (student.coins >= 50)
      achievements.push({ title: "Münz-Sammler", icon: "💰", description: "50 Münzen gesammelt" })
    if (student.coins >= 100)
      achievements.push({ title: "Münz-Meister", icon: "👑", description: "100 Münzen gesammelt" })

    // Level achievements
    const maxLevel = Math.max(
      student.progress.math.level,
      student.progress.german.level,
      student.progress.english.level,
    )
    if (maxLevel >= 2) achievements.push({ title: "Level Up!", icon: "⬆️", description: "Level 2 erreicht" })
    if (maxLevel >= 3) achievements.push({ title: "Fortgeschritten", icon: "🎯", description: "Level 3 erreicht" })

    // Subject achievements
    if (student.progress.math.completed.length >= 5)
      achievements.push({ title: "Mathe-Fan", icon: "🧮", description: "5 Mathe-Aufgaben gelöst" })
    if (student.progress.german.completed.length >= 5)
      achievements.push({ title: "Wort-Künstler", icon: "📚", description: "5 Deutsch-Aufgaben gelöst" })
    if (student.progress.english.completed.length >= 5)
      achievements.push({ title: "English Star", icon: "⭐", description: "5 Englisch-Aufgaben gelöst" })

    return achievements
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Lade Fortschritt...</p>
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

  const totalProgress = getTotalProgress()
  const achievements = getAchievements()

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-green-100 p-3 rounded-full">
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Mein Fortschritt</h1>
              <p className="text-gray-600">Verfolge deine Lernerfolge und Achievements</p>
            </div>
          </div>
        </div>

        {/* Overall Progress */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-indigo-600" />
              <span>Gesamtfortschritt</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-600 mb-2">{Math.round(totalProgress.percentage)}%</div>
                <p className="text-gray-600">Abgeschlossen</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600 mb-2">{student.coins}</div>
                <p className="text-gray-600">Münzen</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">{totalProgress.completed}</div>
                <p className="text-gray-600">Aufgaben gelöst</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {Math.max(student.progress.math.level, student.progress.german.level, student.progress.english.level)}
                </div>
                <p className="text-gray-600">Höchstes Level</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subject Progress with visual bars and streak */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {(["math", "german", "english"] as const).map((subject) => {
            const progress = getSubjectProgress(subject)
            const IconComponent = subject === "math" ? Calculator : subject === "german" ? Book : Lightbulb
            const streak = Math.min(7, Math.floor(progress.percentage / 20))

            return (
              <Card key={subject}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <div className={`${SUBJECT_CONFIG[subject].color} p-2 rounded-lg`}>
                      <IconComponent className="h-5 w-5 text-white" />
                    </div>
                    <span>{SUBJECT_CONFIG[subject].name}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Aktuelles Level</span>
                    <Badge variant="outline">Level {student.progress[subject].level}</Badge>
                  </div>

                  <ProgressBar label="Aufgaben abgeschlossen" current={progress.completed} total={progress.total} />

                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 mb-1">{Math.round(progress.percentage)}%</div>
                    <p className="text-sm text-gray-600">Fortschritt</p>
                  </div>

                  <div className="flex items-center justify-center gap-1">
                    {Array.from({ length: streak }).map((_, i) => (
                      <Flame key={i} className="h-4 w-4 text-orange-500" />
                    ))}
                    {streak === 0 && <span className="text-xs text-gray-500">Kein Streak</span>}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="h-5 w-5 text-yellow-500" />
              <span>Achievements</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {achievements.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Award className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p>Noch keine Achievements freigeschaltet.</p>
                <p className="text-sm">Löse mehr Aufgaben, um Belohnungen zu erhalten!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="flex items-center p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg"
                  >
                    <div className="text-2xl mr-3">{achievement.icon}</div>
                    <div>
                      <h3 className="font-semibold text-yellow-800">{achievement.title}</h3>
                      <p className="text-sm text-yellow-700">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Continue Learning CTA */}
        <div className="mt-8 text-center">
          <button
            onClick={() => router.push("/student/dashboard")}
            className="inline-block px-8 py-4 text-lg font-extrabold text-white rounded-2xl shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99]"
            style={{ backgroundImage: "linear-gradient(135deg, #10B981 0%, #059669 50%, #047857 100%)" }}
          >
            Weiterlernen
          </button>
        </div>
      </main>
    </div>
  )
}
