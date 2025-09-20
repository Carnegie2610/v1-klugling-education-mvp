"use client"

import { useAuth } from "@/lib/auth-context"
import { useI18n } from "@/lib/i18n-context"
import { Button } from "@/components/ui/button"
import { Coins, LogOut, GraduationCap, Home, Trophy, TrendingUp } from "lucide-react"
import { getFromLocalStorage } from "@/lib/utils"
import type { Student } from "@/types"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LanguageSwitcher } from "./LanguageSwitcher"

export function Header() {
  const { user, logout } = useAuth()
  const { t } = useI18n()
  const pathname = usePathname()

  const getStudentCoins = () => {
    if (user?.role === "student") {
      const students = getFromLocalStorage("students") || []
      const student = students.find((s: Student) => s.id === user.id)
      return student?.coins || 0
    }
    return 0
  }

  const isActive = (path: string) => pathname === path

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <Link href={user?.role === "student" ? "/student/dashboard" : "/admin/dashboard"}>
              <div className="bg-indigo-600 p-2 rounded-lg hover:bg-indigo-700 transition-colors cursor-pointer">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
            </Link>
            <h1 className="text-xl font-bold text-gray-900">Klugling</h1>
          </div>

          {user?.role === "student" && (
            <nav className="hidden md:flex items-center space-x-1">
              <Link href="/student/dashboard">
                <Button
                  variant={isActive("/student/dashboard") ? "default" : "ghost"}
                  size="sm"
                  className="flex items-center space-x-1"
                >
                  <Home className="h-4 w-4" />
                  <span>{t("dashboard")}</span>
                </Button>
              </Link>
              <Link href="/student/leaderboard">
                <Button
                  variant={isActive("/student/leaderboard") ? "default" : "ghost"}
                  size="sm"
                  className="flex items-center space-x-1"
                >
                  <Trophy className="h-4 w-4" />
                  <span>{t("leaderboard")}</span>
                </Button>
              </Link>
              <Link href="/student/progress">
                <Button
                  variant={isActive("/student/progress") ? "default" : "ghost"}
                  size="sm"
                  className="flex items-center space-x-1"
                >
                  <TrendingUp className="h-4 w-4" />
                  <span>{t("progress")}</span>
                </Button>
              </Link>
            </nav>
          )}

          {user && (
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />

              <span className="text-sm font-medium text-gray-700 hidden sm:block">
                {t("welcomeBack")}, {user.name}!
              </span>

              {user.role === "student" && (
                <div className="flex items-center space-x-1 bg-yellow-100 px-3 py-1 rounded-full">
                  <Coins className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-semibold text-yellow-800">{getStudentCoins()}</span>
                </div>
              )}

              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="flex items-center space-x-1 bg-transparent"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">{t("logout")}</span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
