"use client"

import { Star, Coins, CheckCircle2 } from "lucide-react"

export interface ExerciseTopicItem {
  title: string
  reward: number
  difficulty?: 1 | 2 | 3
  completed?: boolean
  description?: string
}

interface ExerciseSelectionProps {
  topics: ExerciseTopicItem[]
  onSelect: (index: number) => void
}

export default function ExerciseSelection({ topics, onSelect }: ExerciseSelectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {topics.map((t, idx) => (
        <button
          key={t.title}
          type="button"
          onClick={() => onSelect(idx)}
          className="text-left rounded-2xl p-6 bg-white/90 backdrop-blur shadow-lg border border-fuchsia-100 hover:shadow-xl hover:-translate-y-[1px] transition-all"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="text-xl font-bold text-slate-900 truncate">{t.title}</h3>
              {t.description && (
                <p className="mt-1 text-sm text-slate-600 line-clamp-2">{t.description}</p>
              )}
              <div className="mt-3 flex items-center gap-1 text-amber-500">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < (t.difficulty || 0) ? "fill-amber-400" : "fill-transparent"}`} />
                ))}
              </div>
            </div>

            <div className="flex flex-col items-end gap-2 shrink-0">
              <div className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                <Coins className="h-4 w-4" />
                +{t.reward}
              </div>
              {t.completed && (
                <span className="inline-flex items-center gap-1 text-emerald-700 text-sm font-semibold">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Abgeschlossen
                </span>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}



