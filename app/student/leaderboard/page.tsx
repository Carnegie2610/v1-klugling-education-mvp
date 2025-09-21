"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Header } from "@/components/Header"
import { LeaderboardTable } from "@/components/LeaderboardTable"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trophy, Users, Award } from "lucide-react"
import { getLeaderboard, getFromLocalStorage } from "@/lib/utils"
import type { Student } from "@/types"
import { CLASS_OPTIONS, SAMPLE_STUDENTS } from "@/lib/sampleData"

export default function LeaderboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [leaderboard, setLeaderboard] = useState<(Student & { rank: number })[]>([])
  const [selectedClass, setSelectedClass] = useState<string>("all")
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null)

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

      // Get current student
      const students = getFromLocalStorage("students") || SAMPLE_STUDENTS
      const student = students.find((s: Student) => s.id === user.id)
      setCurrentStudent(student)

      // Set default class filter to current student's class
      if (student && selectedClass === "all") {
        setSelectedClass(student.class)
      }
    }
  }, [user, loading, router, selectedClass])

  useEffect(() => {
    // Update leaderboard when class filter changes
    const classFilter = selectedClass === "all" ? undefined : selectedClass
    const rankings = getLeaderboard(classFilter)
    setLeaderboard(rankings)
  }, [selectedClass])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Lade Rangliste...</p>
        </div>
      </div>
    )
  }

  const currentStudentRank = leaderboard.find((s) => s.id === user?.id)?.rank || 0

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-yellow-100 p-3 rounded-full">
              <Trophy className="h-8 w-8 text-yellow-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Rangliste</h1>
              <p className="text-gray-600">Sieh, wie du im Vergleich zu anderen abschneidest!</p>
            </div>
          </div>

          {currentStudentRank > 0 && (
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-indigo-100 p-2 rounded-full">
                    <Users className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-indigo-900">Dein aktueller Rang</p>
                    <p className="text-sm text-indigo-700">
                      {selectedClass === "all" ? "Schulweit" : `Klasse ${selectedClass}`}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-indigo-600">#{currentStudentRank}</p>
                  <p className="text-sm text-indigo-700">von {leaderboard.length}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                <span>Top Schüler</span>
              </CardTitle>

              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Klasse wählen" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Alle Klassen</SelectItem>
                  {CLASS_OPTIONS.map((className) => (
                    <SelectItem key={className} value={className}>
                      Klasse {className}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>

          <CardContent>
            {leaderboard.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Trophy className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p>Noch keine Schüler in dieser Klasse.</p>
              </div>
            ) : (
              <LeaderboardTable students={leaderboard} currentUserId={user?.id} />
            )}
          </CardContent>
        </Card>

        {/* Achievement Hints */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
            <CardContent className="p-4 text-center">
              <Trophy className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
              <h3 className="font-semibold text-yellow-800 mb-1">Gold Medaille</h3>
              <p className="text-xs text-yellow-700">Platz 1 erreichen</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200">
            <CardContent className="p-4 text-center">
              <div className="h-8 w-8 bg-gray-400 rounded-full mx-auto mb-2 flex items-center justify-center">
                <span className="text-white text-sm font-bold">2</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">Silber Medaille</h3>
              <p className="text-xs text-gray-700">Platz 2 erreichen</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
            <CardContent className="p-4 text-center">
              <Award className="h-8 w-8 text-amber-600 mx-auto mb-2" />
              <h3 className="font-semibold text-amber-800 mb-1">Bronze Medaille</h3>
              <p className="text-xs text-amber-700">Platz 3 erreichen</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
