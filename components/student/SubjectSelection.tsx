"use client"

import { Calculator, Book, Lightbulb } from "lucide-react"
import { Progress } from "@/components/ui/progress"

type SubjectKey = "math" | "english" | "science"

interface SubjectSelectionProps {
  getStats: (subject: SubjectKey) => { completed: number; total: number; level?: number }
  onSelect: (subject: SubjectKey) => void
}

const SUBJECTS: Array<{
  key: SubjectKey
  name: string
  color: string
  icon: (props: { className?: string }) => JSX.Element
}> = [
  { key: "math", name: "Mathe", color: "bg-emerald-500", icon: (p) => <Calculator {...p} /> },
  { key: "english", name: "Englisch", color: "bg-sky-500", icon: (p) => <Book {...p} /> },
  { key: "science", name: "Science", color: "bg-green-500", icon: (p) => <Lightbulb {...p} /> },
]

export default function SubjectSelection({ getStats, onSelect }: SubjectSelectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {SUBJECTS.map(({ key, name, color, icon: Icon }) => {
        const stats = getStats(key)
        const progress = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0

        return (
          <button
            key={key}
            type="button"
            onClick={() => onSelect(key)}
            className="group text-left rounded-2xl p-6 bg-white/90 backdrop-blur shadow-lg border border-transparent hover:border-fuchsia-200 transform transition-all duration-200 hover:scale-[1.02]"
          >
            <div className={`${color} p-4 rounded-lg w-fit mb-4 shadow-md`}> 
              <Icon className="h-8 w-8 text-white" />
            </div>

            <div className="mb-3">
              <h3 className="text-2xl font-extrabold text-slate-900">{name}</h3>
              {typeof stats.level === "number" && (
                <p className="text-sm text-slate-600 mt-1">Level {stats.level}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>{stats.completed}/{stats.total} Aufgaben</span>
                <span className="font-semibold text-fuchsia-700">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </button>
        )
      })}
    </div>
  )
}



