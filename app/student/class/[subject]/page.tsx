"use client"

import { useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { ArrowLeft, Lock, Unlock } from "lucide-react"

export default function ClassSelectionPage() {
  const router = useRouter()
  const params = useParams<{ subject: string }>()
  const subject = (params?.subject as string) || "math"
  const { user } = useAuth()

  const currentLevel = useMemo(() => {
    if (user?.role === "student" && user.studentData) {
      const progress = user.studentData.progress as any
      if (progress && progress[subject]?.level) return progress[subject].level
    }
    return 1
  }, [user, subject])

  const classes = [1, 2, 3, 4, 5]

  const goBack = () => router.push("/student/dashboard")
  const goToClass = (classNum: number) => router.push(`/student/chapter/${subject}/${classNum}`)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={goBack}
          className="mb-6 inline-flex items-center space-x-2 text-sm font-medium text-slate-700 hover:text-slate-900"
          type="button"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Zurück</span>
        </button>

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-slate-900 capitalize">Wähle deine Klasse – {subject}</h1>
          <p className="mt-2 text-slate-600">Klassen 1 bis 5. Schalte mehr frei, indem du lernst!</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {classes.map((num) => {
            const unlocked = num <= currentLevel
            return (
              <button
                key={num}
                type="button"
                onClick={() => unlocked && goToClass(num)}
                className={`aspect-square rounded-3xl shadow-lg flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.02] ${
                  unlocked ? "bg-white hover:shadow-xl border-2 border-emerald-200" : "bg-slate-100 border-2 border-slate-200 cursor-not-allowed"
                }`}
                disabled={!unlocked}
              >
                <div className={`w-12 h-12 rounded-2xl mb-3 grid place-items-center ${
                  unlocked ? "bg-emerald-500 text-white" : "bg-slate-300 text-slate-600"
                }`}>
                  {unlocked ? <Unlock className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
                </div>
                <div className={`text-3xl font-extrabold ${unlocked ? "text-slate-900" : "text-slate-500"}`}>{num}</div>
                <div className={`mt-1 text-sm ${unlocked ? "text-emerald-700" : "text-slate-500"}`}>
                  {unlocked ? "Freigeschaltet" : "Gesperrt"}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}



