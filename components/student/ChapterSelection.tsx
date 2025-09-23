"use client"

import { Star, CheckCircle2 } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

export interface ChapterItem {
  title: string
  description?: string
  completed: number
  total: number
  difficulty?: 1 | 2 | 3 | 4 | 5
  isCompleted?: boolean
}

interface ChapterSelectionProps {
  chapters: ChapterItem[]
  onSelect: (index: number) => void
  disabled?: boolean
}

export default function ChapterSelection({ chapters, onSelect, disabled = false }: ChapterSelectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {chapters.map((chapter, idx) => {
        const progress = chapter.total > 0 ? (chapter.completed / chapter.total) * 100 : 0

        return (
          <button
            key={idx}
            type="button"
            onClick={() => !disabled && onSelect(idx)}
            disabled={disabled}
            className={`text-left rounded-2xl p-6 bg-white shadow-md border transition-all hover:shadow-lg hover:translate-y-[-1px] ${
              disabled ? "border-slate-200 cursor-not-allowed opacity-80" : "border-fuchsia-100"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-xl font-bold text-slate-900 truncate">{chapter.title}</h3>
                {chapter.description && (
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">{chapter.description}</p>
                )}
              </div>

              <div className="flex items-center gap-1 text-amber-500 shrink-0">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < (chapter.difficulty || 0) ? "fill-amber-400" : "fill-transparent"}`} />
                ))}
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>
                  {chapter.completed}/{chapter.total} abgeschlossen
                </span>
                <span className="font-semibold text-fuchsia-700">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <div className="mt-4 flex items-center gap-2">
              {chapter.isCompleted && (
                <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                  <CheckCircle2 className="h-4 w-4 mr-1" /> Abgeschlossen
                </Badge>
              )}
              {chapter.difficulty && (
                <Badge variant="outline">Schwierigkeit: {chapter.difficulty}/5</Badge>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
}



