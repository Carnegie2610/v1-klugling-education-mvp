"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Header } from "@/components/Header"
import { UploadDropzone } from "@/components/UploadDropzone"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Trash2, Plus } from "lucide-react"
import { getFromLocalStorage, saveToLocalStorage, generateExerciseId } from "@/lib/utils"
import type { Exercise } from "@/types"
import { SUBJECT_CONFIG, SAMPLE_EXERCISES } from "@/lib/sampleData"

export default function CourseManagementPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const params = useParams()
  const subject = params.subject as "math" | "german" | "english"
  const className = params.class as string

  const [exercises, setExercises] = useState<Exercise[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== "admin") {
        router.push("/")
        return
      }

      // Load exercises for this subject
      const allExercises = getFromLocalStorage("exercises") || SAMPLE_EXERCISES
      const subjectExercises = allExercises.filter((ex: Exercise) => ex.subject === subject)
      setExercises(subjectExercises)
    }
  }, [user, loading, router, subject])

  const handleFileUpload = (file: File) => {
    setUploadedFile(file)
  }

  const handleGenerateExercises = async () => {
    if (!uploadedFile) return

    setIsGenerating(true)

    // Mock AI generation - in real app, this would call an API
    setTimeout(() => {
      const newExercises: Exercise[] = [
        {
          id: generateExerciseId(subject, 1),
          subject: subject,
          level: 1,
          type: "multiple_choice",
          question: `Neue ${SUBJECT_CONFIG[subject].name} Aufgabe aus PDF`,
          options: ["Option A", "Option B", "Option C", "Option D"],
          correct_answer: 0,
          hint: "Dies ist eine automatisch generierte Aufgabe.",
        },
        {
          id: generateExerciseId(subject, 2),
          subject: subject,
          level: 2,
          type: "yes_no",
          question: `Erweiterte ${SUBJECT_CONFIG[subject].name} Frage`,
          options: ["Ja", "Nein"],
          correct_answer: true,
          hint: "Denke an die Grundlagen.",
        },
      ]

      const allExercises = getFromLocalStorage("exercises") || []
      const updatedExercises = [...allExercises, ...newExercises]
      saveToLocalStorage("exercises", updatedExercises)

      const subjectExercises = updatedExercises.filter((ex: Exercise) => ex.subject === subject)
      setExercises(subjectExercises)
      setIsGenerating(false)
      setUploadedFile(null)
    }, 2000)
  }

  const deleteExercise = (exerciseId: string) => {
    const allExercises = getFromLocalStorage("exercises") || []
    const updatedExercises = allExercises.filter((ex: Exercise) => ex.id !== exerciseId)
    saveToLocalStorage("exercises", updatedExercises)

    const subjectExercises = updatedExercises.filter((ex: Exercise) => ex.subject === subject)
    setExercises(subjectExercises)
  }

  const handleBack = () => {
    router.push("/admin/dashboard")
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Lade Kurs...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={handleBack} className="flex items-center space-x-2 bg-transparent">
            <ArrowLeft className="h-4 w-4" />
            <span>Zurück</span>
          </Button>

          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">
              {SUBJECT_CONFIG[subject].name} - Klasse {className}
            </h1>
            <p className="text-gray-600">Aufgaben verwalten und generieren</p>
          </div>

          <div className="w-20"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Upload & Generate */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="h-5 w-5" />
                  <span>Neue Aufgaben generieren</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <UploadDropzone
                  onFileUpload={handleFileUpload}
                  onGenerateExercises={handleGenerateExercises}
                  isGenerating={isGenerating}
                />

                {isGenerating && (
                  <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                      <span className="text-blue-800 text-sm">KI generiert Aufgaben aus der PDF...</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Statistiken</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Gesamt Aufgaben:</span>
                    <span className="font-semibold">{exercises.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Level 1:</span>
                    <span className="font-semibold">{exercises.filter((ex) => ex.level === 1).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Level 2:</span>
                    <span className="font-semibold">{exercises.filter((ex) => ex.level === 2).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Level 3:</span>
                    <span className="font-semibold">{exercises.filter((ex) => ex.level === 3).length}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Current Exercises */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Aktuelle Aufgaben</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {exercises.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <p>Noch keine Aufgaben vorhanden.</p>
                      <p className="text-sm">Lade eine PDF hoch, um Aufgaben zu generieren.</p>
                    </div>
                  ) : (
                    exercises.map((exercise) => (
                      <div key={exercise.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <Badge variant="outline">Level {exercise.level}</Badge>
                              <Badge variant="secondary">{exercise.type}</Badge>
                            </div>
                            <p className="font-medium text-gray-900 mb-2">{exercise.question}</p>
                            <div className="text-sm text-gray-600">
                              <p>Optionen: {exercise.options.join(", ")}</p>
                            </div>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteExercise(exercise.id)}
                            className="text-red-600 hover:text-red-700 ml-4"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
