"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

export default function AdminRegisterPage() {
  const router = useRouter()
  const { register } = useAuth()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [organization, setOrganization] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      // Organization is currently not persisted in the admin type, but we collect it for future use
      const ok = await register(email, password, name, "admin")
      if (ok) {
        router.push("/admin/dashboard")
      } else {
        setError("Konto konnte nicht erstellt werden. Bitte versuche es erneut.")
      }
    } catch (err) {
      setError("Ein Fehler ist aufgetreten. Bitte versuche es erneut.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-amber-100 via-rose-100 to-sky-100">
      <div className="w-full max-w-xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-fuchsia-700 drop-shadow-sm">Lehrkraft-Konto erstellen</h1>
          <p className="mt-2 text-fuchsia-900/80">Fülle die Felder aus, um zu starten.</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5 bg-white/80 backdrop-blur rounded-3xl p-8 shadow-xl ring-4 ring-sky-200">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-sky-900">Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full h-14 text-lg rounded-2xl px-4 border border-sky-200 focus:outline-none focus:ring-4 focus:ring-sky-300"
              placeholder="Dein Name"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-sky-900">E-Mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-14 text-lg rounded-2xl px-4 border border-sky-200 focus:outline-none focus:ring-4 focus:ring-sky-300"
              placeholder="du@schule.de"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-sky-900">Passwort</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full h-14 text-lg rounded-2xl px-4 border border-sky-200 focus:outline-none focus:ring-4 focus:ring-sky-300"
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="organization" className="block text-sm font-medium text-sky-900">Schule / Organisation</label>
            <input
              id="organization"
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              required
              className="w-full h-14 text-lg rounded-2xl px-4 border border-sky-200 focus:outline-none focus:ring-4 focus:ring-sky-300"
              placeholder="z. B. Grundschule Sonnenschein"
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
              backgroundImage: "linear-gradient(135deg, #38BDF8 0%, #3B82F6 50%, #6366F1 100%)",
            }}
          >
            {loading ? "Erstelle Konto…" : "Konto erstellen"}
          </button>
        </form>
      </div>
    </div>
  )
}


