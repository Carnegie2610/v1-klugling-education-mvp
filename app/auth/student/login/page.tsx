"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

export default function StudentLoginPage() {
  const router = useRouter()
  const { login } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      const ok = await login(email, password, "student")
      if (ok) {
        router.push("/student/dashboard")
      } else {
        setError("Ups! Das hat nicht geklappt. Bitte prüfe deine Daten.")
      }
    } catch (err) {
      setError("Ein Fehler ist aufgetreten. Bitte versuche es erneut.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-pink-200 via-yellow-200 to-cyan-200">
      <div className="w-full max-w-xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-fuchsia-700 drop-shadow-sm">Hallo, kleiner Held! 🌟</h1>
          <p className="mt-2 text-fuchsia-900/80">Logge dich ein und sammle Münzen fürs Lernen!</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5 bg-white/80 backdrop-blur rounded-3xl p-8 shadow-xl ring-4 ring-fuchsia-200">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-fuchsia-900">E-Mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-14 text-lg rounded-2xl px-4 border border-fuchsia-200 focus:outline-none focus:ring-4 focus:ring-fuchsia-300"
              placeholder="du@beispiel.de"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-fuchsia-900">Passwort</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full h-14 text-lg rounded-2xl px-4 border border-fuchsia-200 focus:outline-none focus:ring-4 focus:ring-fuchsia-300"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="text-center text-sm text-red-700 bg-red-100 border border-red-200 rounded-xl p-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 text-xl font-extrabold text-white rounded-2xl shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70"
            style={{
              backgroundImage: "linear-gradient(135deg, #EC4899 0%, #D946EF 50%, #8B5CF6 100%)",
            }}
          >
            {loading ? "Logge ein…" : "Login"}
          </button>
          <p className="text-center text-sm text-fuchsia-900/80">Du schaffst das! 🎉</p>
        </form>
      </div>
    </div>
  )
}


