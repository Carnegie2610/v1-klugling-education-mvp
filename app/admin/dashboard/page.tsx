"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useI18n } from "@/lib/i18n-context"
import { Header } from "@/components/Header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, GraduationCap, BookOpen, TrendingUp, Trash2 } from "lucide-react"
import { getFromLocalStorage, saveToLocalStorage } from "@/lib/utils"
import type { Student, Exercise } from "@/types"
import { SAMPLE_STUDENTS, SAMPLE_EXERCISES, CLASS_OPTIONS, SUBJECT_CONFIG } from "@/lib/sampleData"

export default function AdminDashboard() {
  const { user, loading } = useAuth()
  const { t } = useI18n()
  const router = useRouter()
  const [students, setStudents] = useState<Student[]>([])
  const [exercises, setExercises] = useState<Exercise[]>([])

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== "admin") {
        router.push("/")
        return
      }

      // Initialize sample data if not exists
      const existingStudents = getFromLocalStorage("students")
      if (!existingStudents) {
        localStorage.setItem("students", JSON.stringify(SAMPLE_STUDENTS))
        setStudents(SAMPLE_STUDENTS)
      } else {
        setStudents(existingStudents)
      }

      const existingExercises = getFromLocalStorage("exercises")
      if (!existingExercises) {
        localStorage.setItem("exercises", JSON.stringify(SAMPLE_EXERCISES))
        setExercises(SAMPLE_EXERCISES)
      } else {
        setExercises(existingExercises)
      }
    }
  }, [user, loading, router])

  const getClassStats = () => {
    const classCounts = CLASS_OPTIONS.reduce(
      (acc, className) => {
        acc[className] = students.filter((s) => s.class === className).length
        return acc
      },
      {} as Record<string, number>,
    )

    return classCounts
  }

  const getTotalStats = () => {
    const classCounts = CLASS_OPTIONS.reduce(
      (acc, className) => {
        acc[className] = students.filter((s) => s.class === className).length
        return acc
      },
      {} as Record<string, number>,
    )

    const totalClasses = Object.keys(classCounts).filter((c) => classCounts[c] > 0).length
    const totalStudents = students.length
    const totalExercises = exercises.length
    const avgScore =
      students.length > 0 ? Math.round(students.reduce((sum, s) => sum + s.coins, 0) / students.length) : 0

    return { totalClasses, totalStudents, totalExercises, avgScore }
  }

  const deleteExercise = (exerciseId: string) => {
    const updatedExercises = exercises.filter((ex) => ex.id !== exerciseId)
    setExercises(updatedExercises)
    saveToLocalStorage("exercises", updatedExercises)
  }

  const navigateToSubject = (subject: string, className: string) => {
    router.push(`/admin/course/${subject}/${className}`)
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

  const stats = getTotalStats()
  const classStats = getClassStats()

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t("adminDashboard")}</h1>
          <p className="text-gray-600">{t("manageClassesStudentsExercises")}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{t("classes")}</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalClasses}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-full">
                  <GraduationCap className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{t("students")}</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalStudents}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-orange-100 p-3 rounded-full">
                  <BookOpen className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{t("exercises")}</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalExercises}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="bg-purple-100 p-3 rounded-full">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{t("avgCoins")}</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.avgScore}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="classes" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="classes">{t("classes")}</TabsTrigger>
            <TabsTrigger value="students">{t("students")}</TabsTrigger>
            <TabsTrigger value="exercises">{t("exercises")}</TabsTrigger>
          </TabsList>

          <TabsContent value="classes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t("classOverview")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {CLASS_OPTIONS.map((className) => {
                    const studentCount = classStats[className] || 0
                    return (
                      <Card key={className} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="text-center">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                              {t("className")} {className}
                            </h3>
                            <p className="text-2xl font-bold text-indigo-600 mb-2">{studentCount}</p>
                            <p className="text-sm text-gray-600 mb-4">{t("students")}</p>

                            <div className="space-y-2">
                              {(["math", "german", "english"] as const).map((subject) => (
                                <Button
                                  key={subject}
                                  variant="outline"
                                  size="sm"
                                  className="w-full bg-transparent"
                                  onClick={() => navigateToSubject(subject, className)}
                                >
                                  {t(subject as any)}
                                </Button>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t("studentOverview")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">{t("name")}</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">{t("className")}</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">{t("coins")}</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">{t("level")}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student) => (
                        <tr key={student.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium text-gray-900">{student.name}</p>
                              <p className="text-sm text-gray-600">{student.email}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{student.class}</Badge>
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-semibold text-yellow-600">{student.coins}</span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex space-x-2">
                              <Badge className="bg-blue-100 text-blue-800">M: {student.progress.math.level}</Badge>
                              <Badge className="bg-orange-100 text-orange-800">
                                D: {student.progress.german.level}
                              </Badge>
                              <Badge className="bg-green-100 text-green-800">E: {student.progress.english.level}</Badge>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="exercises" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t("exerciseManagement")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {exercises.map((exercise) => (
                    <div key={exercise.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <Badge className={SUBJECT_CONFIG[exercise.subject].color}>{t(exercise.subject as any)}</Badge>
                          <Badge variant="outline">
                            {t("level")} {exercise.level}
                          </Badge>
                          <Badge variant="secondary">{exercise.type}</Badge>
                        </div>
                        <p className="text-gray-900 font-medium">{exercise.question}</p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteExercise(exercise.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
