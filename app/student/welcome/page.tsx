"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { getCurrentUser } from "@/lib/utils"
import type { User } from "@/types"

export default function StudentWelcomePage() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    setUser(getCurrentUser())
  }, [])

  const name = user?.name || "Schüler"
  const avatar = user?.avatar
  const coins = (user?.coins ?? user?.studentData?.coins ?? 0)

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-pink-200 via-yellow-200 to-cyan-200">
      <div className="w-full max-w-3xl text-center">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-fuchsia-700 drop-shadow-sm">Willkommen, {name}!</h1>
          <p className="mt-3 text-fuchsia-900/80">Schön, dass du da bist. Bist du bereit fürs Abenteuer?</p>
        </div>

        <div className="flex flex-col items-center gap-6 bg-white/80 backdrop-blur rounded-3xl p-8 shadow-xl ring-4 ring-fuchsia-200">
          <div className="w-40 h-40 rounded-3xl bg-white overflow-hidden ring-4 ring-fuchsia-300">
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatar} alt="Avatar" className="w-full h-full object-contain" />
            ) : (
              <div className="w-full h-full grid place-items-center text-fuchsia-700">Kein Avatar ausgewählt</div>
            )}
          </div>

          <div className="text-xl md:text-2xl font-bold text-fuchsia-900/90">
            Münzen: <span className="text-yellow-600">{coins}</span>
          </div>

          <Link
            href="/student/dashboard"
            className="inline-block w-full md:w-auto px-8 py-4 text-xl font-extrabold text-white rounded-2xl shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99]"
            style={{
              backgroundImage: "linear-gradient(135deg, #EC4899 0%, #D946EF 50%, #8B5CF6 100%)",
            }}
          >
            Los geht's mit dem Lernen!
          </Link>
        </div>
      </div>
    </div>
  )
}



