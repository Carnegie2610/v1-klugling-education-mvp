"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Coins } from "lucide-react"
import { getCurrentUser } from "@/lib/utils"

interface ExerciseCompleteProps {
  coinsEarned: number
  autoRedirect?: boolean
  redirectMs?: number
  onContinue?: () => void
}

export default function ExerciseComplete({ coinsEarned, autoRedirect = true, redirectMs = 3000, onContinue }: ExerciseCompleteProps) {
  const router = useRouter()
  const user = getCurrentUser()

  useEffect(() => {
    if (!autoRedirect) return
    const timer = setTimeout(() => {
      router.push("/student/leaderboard")
    }, redirectMs)
    return () => clearTimeout(timer)
  }, [autoRedirect, redirectMs, router])

  const handleContinue = () => {
    if (onContinue) onContinue()
    else router.push("/student/dashboard")
  }

  return (
    <div className="w-full max-w-3xl mx-auto text-center">
      {/* Celebration confetti (simple emoji bursts) */}
      <div className="relative h-0">
        <div className="pointer-events-none absolute inset-x-0 -top-6 flex justify-center gap-6">
          <span className="animate-bounce">🎉</span>
          <span className="animate-bounce [animation-delay:120ms]">🎊</span>
          <span className="animate-bounce [animation-delay:240ms]">🎉</span>
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur p-8 rounded-3xl shadow-xl ring-4 ring-fuchsia-200">
        <div className="mx-auto w-28 h-28 rounded-2xl overflow-hidden ring-4 ring-fuchsia-300 bg-white mb-4">
          {user?.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.avatar} alt="Avatar" className="w-full h-full object-contain" />
          ) : (
            <div className="w-full h-full grid place-items-center text-fuchsia-700 text-3xl">⭐</div>
          )}
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold text-fuchsia-700">Super gemacht{user?.name ? ", " + user.name : ""}!</h1>
        <p className="mt-2 text-fuchsia-900/80">Du hast diese Übung erfolgreich abgeschlossen.</p>

        <div className="mt-6 inline-flex items-center gap-2 bg-yellow-100 text-yellow-900 px-4 py-2 rounded-full font-bold">
          <Coins className="h-5 w-5 text-yellow-700" />
          +{coinsEarned} Münzen
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-slate-600">
          <span>Du wirst in Kürze zur Bestenliste weitergeleitet.</span>
          <span className="hidden sm:inline">•</span>
          <button
            onClick={handleContinue}
            className="px-6 py-3 rounded-2xl text-white font-extrabold shadow-lg hover:scale-[1.01] active:scale-[0.99]"
            style={{ backgroundImage: "linear-gradient(135deg, #EC4899 0%, #D946EF 50%, #8B5CF6 100%)" }}
          >
            Weiter
          </button>
        </div>
      </div>
    </div>
  )
}



