"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useI18n } from "@/lib/i18n-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GraduationCap, User, UserCheck } from "lucide-react"
import Link from "next/link"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [activeTab, setActiveTab] = useState("student")

  const { login, user } = useAuth()
  const { t } = useI18n()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      if (user.role === "student") {
        router.push("/student/dashboard")
      } else {
        router.push("/admin/dashboard")
      }
    }
  }, [user, router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const success = await login(email, password, activeTab as "student" | "admin")

    if (success) {
      if (activeTab === "student") {
        router.push("/student/dashboard")
      } else {
        router.push("/admin/dashboard")
      }
    } else {
      setError(t("invalidCredentials"))
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-cyan-100 flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>

      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-indigo-600 p-3 rounded-full w-fit mb-4">
            <GraduationCap className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">{t("welcome")}</CardTitle>
          <CardDescription>{t("loginSubtitle")}</CardDescription>
        </CardHeader>

        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="student" className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span>{t("student")}</span>
              </TabsTrigger>
              <TabsTrigger value="admin" className="flex items-center space-x-2">
                <UserCheck className="h-4 w-4" />
                <span>{t("teacher")}</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="student" className="space-y-4 mt-6">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    {t("email")}
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="deine@email.de"
                    required
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium text-gray-700">
                    {t("password")}
                  </label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="h-12"
                  />
                </div>

                {error && <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">{error}</div>}

                <Button type="submit" className="w-full h-12 bg-indigo-600 hover:bg-indigo-700" disabled={loading}>
                  {loading ? t("loggingIn") : t("login")}
                </Button>
              </form>

              <div className="text-center text-sm text-gray-600">
                {t("noAccount")}{" "}
                <Link href="/register" className="text-indigo-600 hover:text-indigo-500 font-medium">
                  {t("registerHere")}
                </Link>
              </div>
            </TabsContent>

            <TabsContent value="admin" className="space-y-4 mt-6">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="admin-email" className="text-sm font-medium text-gray-700">
                    {t("email")}
                  </label>
                  <Input
                    id="admin-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="lehrer@schule.de"
                    required
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="admin-password" className="text-sm font-medium text-gray-700">
                    {t("password")}
                  </label>
                  <Input
                    id="admin-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="h-12"
                  />
                </div>

                {error && <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">{error}</div>}

                <Button type="submit" className="w-full h-12 bg-indigo-600 hover:bg-indigo-700" disabled={loading}>
                  {loading ? t("loggingIn") : t("login")}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-xs text-gray-500 text-center">{t("demoAccounts")}</div>
        </CardContent>
      </Card>
    </div>
  )
}
