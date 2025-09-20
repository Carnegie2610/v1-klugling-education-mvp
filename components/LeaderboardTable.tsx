"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, Coins } from "lucide-react"
import type { Student } from "@/types"

interface LeaderboardTableProps {
  students: (Student & { rank: number })[]
  currentUserId?: string
}

export function LeaderboardTable({ students, currentUserId }: LeaderboardTableProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-gray-600">#{rank}</span>
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const getTotalLevel = (student: Student) => {
    return student.progress.math.level + student.progress.german.level + student.progress.english.level
  }

  return (
    <div className="space-y-3">
      {students.map((student) => (
        <div
          key={student.id}
          className={`flex items-center p-4 rounded-lg border transition-colors ${
            student.id === currentUserId ? "bg-indigo-50 border-indigo-200" : "bg-white hover:bg-gray-50"
          }`}
        >
          {/* Rank */}
          <div className="flex items-center justify-center w-12 h-12 mr-4">{getRankIcon(student.rank)}</div>

          {/* Avatar */}
          <Avatar className="h-10 w-10 mr-4">
            <AvatarFallback className="bg-indigo-100 text-indigo-600 font-semibold">
              {getInitials(student.name)}
            </AvatarFallback>
          </Avatar>

          {/* Student Info */}
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-semibold text-gray-900">{student.name}</h3>
              {student.id === currentUserId && (
                <Badge variant="secondary" className="text-xs">
                  Du
                </Badge>
              )}
            </div>
            <div className="flex items-center space-x-3 text-sm text-gray-600">
              <span>Klasse {student.class}</span>
              <span>•</span>
              <span>Level {getTotalLevel(student)}</span>
            </div>
          </div>

          {/* Coins */}
          <div className="flex items-center space-x-1 bg-yellow-100 px-3 py-1 rounded-full">
            <Coins className="h-4 w-4 text-yellow-600" />
            <span className="font-semibold text-yellow-800">{student.coins}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
