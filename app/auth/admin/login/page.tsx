"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

export default function AdminLoginPage() {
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
      const ok = await login(email, password, "admin")
      if (ok) {
        router.push("/admin/dashboard")
      } else {
        setError("Login fehlgeschlagen. Bitte prüfen Sie Ihre Eingaben.")
      }
    } catch (err) {
      setError("Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-slate-100 via-sky-50 to-indigo-50">
      <div className="w-full max-w-xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800">Willkommen zurück</h1>
          <p className="mt-2 text-slate-600">Bitte melden Sie sich an, um fortzufahren.</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5 bg-white/90 backdrop-blur rounded-2xl p-8 shadow-xl ring-1 ring-slate-200">
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">E-Mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-12 text-base rounded-xl px-4 border border-slate-200 focus:outline-none focus:ring-4 focus:ring-sky-200"
              placeholder="sie@schule.de"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-slate-700">Passwort</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full h-12 text-base rounded-xl px-4 border border-slate-200 focus:outline-none focus:ring-4 focus:ring-sky-200"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="text-center text-sm text-red-700 bg-red-100 border border-red-200 rounded-lg p-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 text-base font-semibold text-white rounded-xl shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70"
            style={{
              backgroundImage: "linear-gradient(135deg, #38BDF8 0%, #3B82F6 50%, #1D4ED8 100%)",
            }}
          >
            {loading ? "Anmelden…" : "Login"}
          </button>
        </form>
      </div>
    </div>
  )
}


