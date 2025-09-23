"use client"

import { useMemo } from "react"

type SubjectKey = "math" | "german" | "english"

interface ProgressBarProps {
  label?: string
  current: number
  total: number
  subject?: SubjectKey
  milestones?: number[] // percentages [20, 50, 80] etc.
}

const SUBJECT_COLORS: Record<SubjectKey, { bar: string; bg: string; text: string }> = {
  math: { bar: "bg-emerald-500", bg: "bg-emerald-100", text: "text-emerald-700" },
  german: { bar: "bg-fuchsia-500", bg: "bg-fuchsia-100", text: "text-fuchsia-700" },
  english: { bar: "bg-sky-500", bg: "bg-sky-100", text: "text-sky-700" },
}

export default function ProgressBar({ label, current, total, subject = "math", milestones = [25, 50, 75, 100] }: ProgressBarProps) {
  const pct = useMemo(() => (total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0), [current, total])
  const colors = SUBJECT_COLORS[subject]

  return (
    <div className="w-full">
      {label && (
        <div className="mb-1 flex items-center justify-between">
          <span className="text-sm text-slate-600">{label}</span>
          <span className={`text-sm font-semibold ${colors.text}`}>{pct}%</span>
        </div>
      )}

      <div className={`relative w-full h-3 rounded-full ${colors.bg} overflow-hidden`}>
        {/* Milestones */}
        {milestones.map((m) => (
          <span
            key={m}
            className={`absolute top-0 h-full w-[2px] ${pct >= m ? colors.bar : "bg-white/60"}`}
            style={{ left: `${m}%` }}
          />
        ))}

        {/* Animated fill */}
        <div
          className={`${colors.bar} h-full rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Legend for milestones */}
      <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-500">
        {milestones.map((m) => (
          <span key={`legend-${m}`} className={`inline-flex items-center gap-1 ${pct >= m ? colors.text : "text-slate-500"}`}>
            <span className={`inline-block h-2 w-2 rounded-full ${pct >= m ? colors.bar : "bg-slate-300"}`} />
            {m}%
          </span>
        ))}
      </div>
    </div>
  )
}


