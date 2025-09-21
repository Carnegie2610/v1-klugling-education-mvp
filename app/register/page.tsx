"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useI18n } from "@/lib/i18n-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { GraduationCap, User, UserCheck, ArrowLeft } from "lucide-react"
import { CLASS_OPTIONS } from "@/lib/sampleData"
import Link from "next/link"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"

export default function RegisterPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [studentClass, setStudentClass] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [activeTab, setActiveTab] = useState("student")

  const { register, user } = useAuth()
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

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    if (activeTab === "student" && !studentClass) {
      setError("Bitte wähle deine Klasse aus.")
      setLoading(false)
      return
    }

    const success = await register(
      email,
      password,
      name,
      activeTab as "student" | "admin",
      activeTab === "student" ? studentClass : undefined,
    )

    if (success) {
      if (activeTab === "student") {
        router.push("/student/dashboard")
      } else {
        router.push("/admin/dashboard")
      }
    } else {
      setError("Registrierung fehlgeschlagen. E-Mail bereits vergeben?")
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
          <div className="flex items-center justify-between mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="flex items-center space-x-1">
                <ArrowLeft className="h-4 w-4" />
                <span>Zurück</span>
              </Button>
            </Link>
            <div className="mx-auto bg-indigo-600 p-3 rounded-full">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <div className="w-20"></div>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">{t("registerTitle")}</CardTitle>
          <CardDescription>{t("registerSubtitle")}</CardDescription>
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
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">
                    {t("firstName")} {t("lastName")}
                  </label>
                  <Input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Max Mustermann"
                    required
                    className="h-12"
                  />
                </div>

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

                <div className="space-y-2">
                  <label htmlFor="class" className="text-sm font-medium text-gray-700">
                    {t("className")}
                  </label>
                  <Select value={studentClass} onValueChange={setStudentClass}>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder={t("selectClass")} />
                    </SelectTrigger>
                    <SelectContent>
                      {CLASS_OPTIONS.map((classOption) => (
                        <SelectItem key={classOption} value={classOption}>
                          {t("className")} {classOption}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {error && <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">{error}</div>}

                <Button type="submit" className="w-full h-12 bg-indigo-600 hover:bg-indigo-700" disabled={loading}>
                  {loading ? `${t("register")}...` : t("register")}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="admin" className="space-y-4 mt-6">
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="admin-name" className="text-sm font-medium text-gray-700">
                    {t("firstName")} {t("lastName")}
                  </label>
                  <Input
                    id="admin-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Frau/Herr Mustermann"
                    required
                    className="h-12"
                  />
                </div>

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
                  {loading ? `${t("register")}...` : t("register")}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center text-sm text-gray-600">
            {t("alreadyHaveAccount")}{" "}
            <Link href="/" className="text-indigo-600 hover:text-indigo-500 font-medium">
              {t("loginHere")}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
