"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Calculator, Book, Lightbulb } from "lucide-react"
import { useI18n } from "@/lib/i18n-context"
import { SUBJECT_CONFIG } from "@/lib/sampleData"

interface SubjectCardProps {
  subject: "math" | "german" | "english"
  level: number
  completedExercises: number
  totalExercises: number
  onContinue: () => void
}

const iconMap = {
  Calculator,
  Book,
  Lightbulb,
}

export function SubjectCard({ subject, level, completedExercises, totalExercises, onContinue }: SubjectCardProps) {
  const { t } = useI18n()
  const config = SUBJECT_CONFIG[subject]
  const IconComponent = iconMap[config.icon as keyof typeof iconMap]
  const progress = totalExercises > 0 ? (completedExercises / totalExercises) * 100 : 0

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200 min-h-40">
      <CardContent className="p-6">
        <div className={`${config.color} p-4 rounded-lg w-fit mb-4`}>
          <IconComponent className="h-8 w-8 text-white" />
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2">{t(subject as any)}</h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>
              {t("level")} {level}
            </span>
            <span>
              {completedExercises}/{totalExercises} {t("exercises")}
            </span>
          </div>

          <Progress value={progress} className="h-2" />

          <Button onClick={onContinue} className={`w-full h-12 ${config.color} hover:opacity-90 text-white`}>
            Weiter lernen
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
