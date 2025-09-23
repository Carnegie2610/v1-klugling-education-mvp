"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, Coins, Crown } from "lucide-react"
import type { Student } from "@/types"

interface LeaderboardTableProps {
  students: (Student & { rank: number })[]
  currentUserId?: string
}

export function LeaderboardTable({ students, currentUserId }: LeaderboardTableProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-white text-sm font-bold bg-gradient-to-r from-yellow-500 to-amber-500">
            <Crown className="h-4 w-4" /> 1st
          </span>
        )
      case 2:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-white text-sm font-bold bg-gradient-to-r from-slate-400 to-slate-500">
            <Medal className="h-4 w-4" /> 2nd
          </span>
        )
      case 3:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-white text-sm font-bold bg-gradient-to-r from-amber-500 to-orange-500">
            <Award className="h-4 w-4" /> 3rd
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold">
            #{rank}
          </span>
        )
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
    <div className="space-y-4">
      {students.map((student) => (
        <div
          key={student.id}
          className={`flex items-center p-5 rounded-2xl border transition-colors ${
            student.id === currentUserId ? "bg-indigo-50 border-indigo-200" : "bg-white hover:bg-gray-50"
          }`}
        >
          {/* Rank */}
          <div className="flex items-center justify-center w-16 h-12 mr-4">{getRankIcon(student.rank)}</div>

          {/* Avatar */}
          <Avatar className="h-12 w-12 mr-4">
            <AvatarFallback className="bg-indigo-100 text-indigo-600 font-semibold">
              {getInitials(student.name)}
            </AvatarFallback>
          </Avatar>

          {/* Student Info */}
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="text-lg md:text-xl font-extrabold text-gray-900">{student.name}</h3>
              {student.id === currentUserId && (
                <Badge variant="secondary" className="text-xs">
                  Du
                </Badge>
              )}
            </div>
            <div className="flex items-center space-x-3 text-sm md:text-base text-gray-600">
              <span>Klasse {student.class}</span>
              <span>•</span>
              <span>Level {getTotalLevel(student)}</span>
            </div>
          </div>

          {/* Coins */}
          <div className="flex items-center space-x-1 bg-yellow-100 px-4 py-2 rounded-full">
            <Coins className="h-5 w-5 text-yellow-600" />
            <span className="text-base font-extrabold text-yellow-800">{student.coins}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
