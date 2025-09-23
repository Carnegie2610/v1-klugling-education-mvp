"use client"

import { useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { CheckCircle2, Lock, ArrowLeft } from "lucide-react"

type SubjectKey = "math" | "english" | "science"

const SUBJECT_CHAPTERS: Record<SubjectKey, string[]> = {
  math: [
    "Chapter 1: Sets and Set Theory",
    "Chapter 2: Numbers and Operations",
    "Chapter 3: Patterns and Sequences",
    "Chapter 4: Shapes and Space",
    "Chapter 5: Measurement Basics",
  ],
  english: [
    "Chapter 1: Alphabet and Phonics",
    "Chapter 2: Simple Words",
    "Chapter 3: Short Sentences",
    "Chapter 4: Reading Stories",
    "Chapter 5: Fun with Rhymes",
  ],
  science: [
    "Chapter 1: Living and Nonliving",
    "Chapter 2: Our Senses",
    "Chapter 3: Weather and Seasons",
    "Chapter 4: Plants and Animals",
    "Chapter 5: Earth and Sky",
  ],
}

export default function ChapterSelectionPage() {
  const router = useRouter()
  const params = useParams<{ subject: string; class: string }>()
  const subject = (params?.subject as SubjectKey) || "math"
  const classLevel = Number(params?.class || 1)
  const { user } = useAuth()

  const unlocked = useMemo(() => {
    if (user?.role === "student" && user.studentData) {
      const progress = user.studentData.progress as any
      return progress?.[subject]?.level >= classLevel
    }
    return false
  }, [user, subject, classLevel])

  const chapters = SUBJECT_CHAPTERS[subject]

  const goBack = () => router.push(`/student/class/${subject}`)
  const goToExercises = (chapterIndex: number) => {
    if (!unlocked) return
    // Navigate to existing exercise route for this subject and chosen class level
    router.push(`/student/exercise/${subject}/${classLevel}`)
  }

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

        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 capitalize">{subject} – Klasse {classLevel}</h1>
          <p className="mt-2 text-slate-600">Wähle ein Kapitel, um die Übungen zu starten.</p>
        </div>

        {!unlocked && (
          <div className="mb-6 flex items-center gap-2 text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-3">
            <Lock className="h-5 w-5" />
            <span>Diese Klasse ist noch gesperrt. Lerne erst die vorherigen Klassen.</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {chapters.map((title, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToExercises(idx)}
              disabled={!unlocked}
              className={`text-left rounded-2xl p-6 bg-white shadow-md border transition-all hover:shadow-lg hover:translate-y-[-1px] ${
                unlocked ? "border-fuchsia-100" : "border-slate-200 cursor-not-allowed opacity-80"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-900">{title}</h3>
                <span className={`inline-flex items-center gap-1 text-sm font-semibold ${
                  unlocked ? "text-emerald-700" : "text-slate-500"
                }`}>
                  <CheckCircle2 className={`h-5 w-5 ${unlocked ? "text-emerald-500" : "text-slate-400"}`} />
                  {unlocked ? "Freigeschaltet" : "Gesperrt"}
                </span>
              </div>
              <p className="text-slate-600 text-sm">Kapitel {idx + 1}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}



