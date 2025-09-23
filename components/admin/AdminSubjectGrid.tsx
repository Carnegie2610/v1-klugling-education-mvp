"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Users, LineChart } from "lucide-react"
import type { Student, Exercise } from "@/types"
import { SUBJECT_CONFIG } from "@/lib/sampleData"

type SubjectKey = "math" | "german" | "english"

interface AdminSubjectGridProps {
  students: Student[]
  exercises: Exercise[]
  onManage: (subject: SubjectKey) => void
}

export default function AdminSubjectGrid({ students, exercises, onManage }: AdminSubjectGridProps) {
  const getCounts = (subject: SubjectKey) => {
    const exerciseCount = exercises.filter((e: any) => e.subject === subject).length
    const studentCount = students.length
    // Simple performance preview: average completed per student for this subject
    const totalCompleted = students.reduce((sum, s) => sum + (s.progress as any)[subject].completed.length, 0)
    const avgCompleted = studentCount > 0 ? Math.round((totalCompleted / studentCount) * 10) / 10 : 0
    return { exerciseCount, studentCount, avgCompleted }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {(["math", "german", "english"] as SubjectKey[]).map((subject) => {
        const counts = getCounts(subject)
        return (
          <Card key={subject} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className={`${SUBJECT_CONFIG[subject].color} p-2 rounded-lg`}>
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <Button variant="outline" size="sm" onClick={() => onManage(subject)}>
                  Verwalten
                </Button>
              </div>

              <div className="text-lg font-semibold text-gray-900 mb-1">{SUBJECT_CONFIG[subject].name}</div>
              <div className="text-sm text-gray-600 mb-4">Schnellübersicht</div>

              <div className="grid grid-cols-3 gap-3 text-sm">
                <div className="bg-slate-50 p-3 rounded-lg border">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Users className="h-4 w-4" /> Schüler
                  </div>
                  <div className="mt-1 text-xl font-bold text-slate-900">{counts.studentCount}</div>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border">
                  <div className="flex items-center gap-2 text-slate-600">
                    <BookOpen className="h-4 w-4" /> Übungen
                  </div>
                  <div className="mt-1 text-xl font-bold text-slate-900">{counts.exerciseCount}</div>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border">
                  <div className="flex items-center gap-2 text-slate-600">
                    <LineChart className="h-4 w-4" /> ⌀ erledigt
                  </div>
                  <div className="mt-1 text-xl font-bold text-slate-900">{counts.avgCompleted}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}


