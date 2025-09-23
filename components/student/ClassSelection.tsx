"use client"

import { Lock, Unlock } from "lucide-react"
import { Progress } from "@/components/ui/progress"

interface ClassStats {
  completed: number
  total: number
  unlocked: boolean
}

interface ClassSelectionProps {
  classes?: number[]
  getStats: (classNumber: number) => ClassStats
  onSelect: (classNumber: number) => void
}

export default function ClassSelection({ classes = [1, 2, 3, 4, 5], getStats, onSelect }: ClassSelectionProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
      {classes.map((num) => {
        const stats = getStats(num)
        const progress = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0

        return (
          <button
            key={num}
            type="button"
            onClick={() => stats.unlocked && onSelect(num)}
            disabled={!stats.unlocked}
            className={`aspect-square rounded-3xl shadow-lg flex flex-col items-center justify-center text-center transition-transform hover:scale-[1.02] border-2 ${
              stats.unlocked
                ? "bg-white hover:shadow-xl border-emerald-200"
                : "bg-slate-100 border-slate-200 cursor-not-allowed"
            }`}
          >
            <div className={`w-12 h-12 rounded-2xl mb-3 grid place-items-center ${
              stats.unlocked ? "bg-emerald-500 text-white" : "bg-slate-300 text-slate-600"
            }`}>
              {stats.unlocked ? <Unlock className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
            </div>
            <div className={`text-3xl font-extrabold ${stats.unlocked ? "text-slate-900" : "text-slate-500"}`}>{num}</div>
            <div className="mt-2 w-4/5">
              <div className="flex items-center justify-between text-[11px] text-slate-600 mb-1">
                <span>
                  {stats.completed}/{stats.total}
                </span>
                <span className="font-semibold">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </button>
        )
      })}
    </div>
  )
}



