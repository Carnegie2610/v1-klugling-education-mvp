"use client"

import { useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { Coins, ArrowLeft, BookOpenCheck } from "lucide-react"

type SubjectKey = "math" | "english" | "science"

const TOPICS: Record<SubjectKey, Record<number, { title: string; reward: number }[]>> = {
  math: {
    1: [
      { title: "Intersection and Union", reward: 10 },
      { title: "Basic Operations", reward: 8 },
      { title: "Number Patterns", reward: 12 },
    ],
    2: [
      { title: "Fractions Basics", reward: 12 },
      { title: "Measurement Fun", reward: 10 },
    ],
    3: [
      { title: "Geometry Shapes", reward: 14 },
      { title: "Multiplication Tricks", reward: 12 },
    ],
    4: [
      { title: "Division Stories", reward: 14 },
      { title: "Perimeter & Area", reward: 16 },
    ],
    5: [
      { title: "Decimals", reward: 18 },
      { title: "Introduction to Variables", reward: 20 },
    ],
  },
  english: {
    1: [
      { title: "Sight Words", reward: 8 },
      { title: "Short Sentences", reward: 10 },
    ],
    2: [
      { title: "Story Reading", reward: 12 },
      { title: "Rhymes & Rhythm", reward: 10 },
    ],
    3: [
      { title: "Parts of Speech", reward: 14 },
      { title: "Comprehension", reward: 12 },
    ],
    4: [
      { title: "Paragraph Writing", reward: 14 },
      { title: "Vocabulary Builder", reward: 12 },
    ],
    5: [
      { title: "Summarizing", reward: 16 },
      { title: "Grammar Challenges", reward: 16 },
    ],
  },
  science: {
    1: [
      { title: "Living vs Nonliving", reward: 8 },
      { title: "Our Senses", reward: 10 },
    ],
    2: [
      { title: "Weather & Seasons", reward: 12 },
      { title: "Plants Around Us", reward: 12 },
    ],
    3: [
      { title: "Animal Habitats", reward: 14 },
      { title: "Human Body Basics", reward: 14 },
    ],
    4: [
      { title: "Simple Machines", reward: 16 },
      { title: "Water Cycle", reward: 14 },
    ],
    5: [
      { title: "Earth & Space", reward: 18 },
      { title: "Ecosystems", reward: 18 },
    ],
  },
}

export default function ExerciseTopicSelectionPage() {
  const router = useRouter()
  const params = useParams<{ subject: string; class: string; chapter: string }>()
  const subject = (params?.subject as SubjectKey) || "math"
  const classLevel = Number(params?.class || 1)
  const chapterIndex = Number(params?.chapter || 1)

  const topics = useMemo(() => TOPICS[subject]?.[classLevel] || [], [subject, classLevel])

  const goBack = () => router.push(`/student/chapter/${subject}/${classLevel}`)
  const startExercise = (topicTitle: string) => {
    // Navigate to existing exercise runner; pass topic as query for context
    router.push(`/student/exercise/${subject}/${classLevel}?topic=${encodeURIComponent(topicTitle)}&chapter=${chapterIndex}`)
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
          <p className="mt-2 text-slate-600">Kapitel {chapterIndex}: Wähle ein Thema, um zu starten.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((t) => (
            <button
              key={t.title}
              type="button"
              onClick={() => startExercise(t.title)}
              className="text-left rounded-2xl p-6 bg-white/90 backdrop-blur shadow-lg border border-fuchsia-100 hover:shadow-xl hover:-translate-y-[1px] transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{t.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">Motivierend und kindgerecht gestaltet.</p>
                </div>
                <div className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                  <Coins className="h-4 w-4" />
                  +{t.reward}
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-2 text-fuchsia-700 text-sm font-semibold">
                <BookOpenCheck className="h-4 w-4" />
                Übung starten
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}



