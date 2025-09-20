"use client"

import { Progress } from "@/components/ui/progress"

interface ProgressBarProps {
  label: string
  current: number
  total: number
  color?: string
}

export function ProgressBar({ label, current, total, color = "bg-indigo-600" }: ProgressBarProps) {
  const percentage = total > 0 ? (current / total) * 100 : 0

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-gray-700">{label}</span>
        <span className="text-gray-600">
          {current}/{total}
        </span>
      </div>
      <Progress value={percentage} className="h-2" />
    </div>
  )
}
