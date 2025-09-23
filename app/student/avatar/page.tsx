"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser, setCurrentUser } from "@/lib/utils"

type Gender = "male" | "female"

export default function AvatarSelectionPage() {
  const router = useRouter()
  const currentUser = getCurrentUser()

  const [gender, setGender] = useState<Gender>((currentUser?.gender as Gender) || "male")
  const [selectedAvatar, setSelectedAvatar] = useState<string>(currentUser?.avatar || "")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const maleAvatars = useMemo(
    () => [
      "https://api.dicebear.com/7.x/adventurer/svg?seed=Alex&radius=8",
      "https://api.dicebear.com/7.x/adventurer/svg?seed=Ben&radius=8",
      "https://api.dicebear.com/7.x/adventurer/svg?seed=Chris&radius=8",
      "https://api.dicebear.com/7.x/adventurer/svg?seed=David&radius=8",
      "https://api.dicebear.com/7.x/adventurer/svg?seed=Eli&radius=8",
    ],
    [],
  )

  const femaleAvatars = useMemo(
    () => [
      "https://api.dicebear.com/7.x/adventurer/svg?seed=Alice&radius=8",
      "https://api.dicebear.com/7.x/adventurer/svg?seed=Bella&radius=8",
      "https://api.dicebear.com/7.x/adventurer/svg?seed=Clara&radius=8",
      "https://api.dicebear.com/7.x/adventurer/svg?seed=Diana&radius=8",
      "https://api.dicebear.com/7.x/adventurer/svg?seed=Emma&radius=8",
    ],
    [],
  )

  const avatars = gender === "male" ? maleAvatars : femaleAvatars

  const handleSave = async () => {
    try {
      setError("")
      setSaving(true)
      if (!currentUser) {
        setError("Bitte zuerst einloggen oder registrieren.")
        return
      }
      if (!selectedAvatar) {
        setError("Bitte wähle einen Avatar aus.")
        return
      }

      const updatedUser = {
        ...currentUser,
        avatar: selectedAvatar,
        gender: gender,
      }
      setCurrentUser(updatedUser)

      router.push("/student/welcome")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-pink-200 via-yellow-200 to-cyan-200">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-fuchsia-700 drop-shadow-sm">Bist du ein Junge oder ein Mädchen?</h1>
          <p className="mt-2 text-fuchsia-900/80">Wähle deinen Avatar aus. Du kannst ihn später ändern.</p>
        </div>

        <div className="flex justify-center gap-3 mb-8">
          <button
            className={`px-5 py-3 rounded-2xl text-lg font-bold shadow ${
              gender === "male"
                ? "bg-emerald-500 text-white"
                : "bg-white/80 text-emerald-800 ring-2 ring-emerald-200"
            }`}
            onClick={() => setGender("male")}
            type="button"
          >
            Junge
          </button>
          <button
            className={`px-5 py-3 rounded-2xl text-lg font-bold shadow ${
              gender === "female"
                ? "bg-fuchsia-500 text-white"
                : "bg-white/80 text-fuchsia-800 ring-2 ring-fuchsia-200"
            }`}
            onClick={() => setGender("female")}
            type="button"
          >
            Mädchen
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 mb-10">
          {avatars.map((url) => (
            <button
              key={url}
              type="button"
              onClick={() => setSelectedAvatar(url)}
              className={`group rounded-3xl p-3 bg-white/80 backdrop-blur shadow-lg transition transform hover:scale-[1.02] ring-4 ${
                selectedAvatar === url ? "ring-fuchsia-400" : "ring-transparent"
              }`}
            >
              <div className="aspect-square w-full overflow-hidden rounded-2xl bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt="Avatar" className="w-full h-full object-contain" />
              </div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="bg-white/80 backdrop-blur rounded-3xl p-6 shadow-xl ring-4 ring-fuchsia-200">
            <h2 className="text-xl font-extrabold text-fuchsia-800 mb-3">Vorschau</h2>
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 rounded-2xl bg-white overflow-hidden ring-4 ring-fuchsia-200">
                {selectedAvatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={selectedAvatar} alt="Ausgewählter Avatar" className="w-full h-full object-contain" />
                ) : (
                  <div className="w-full h-full grid place-items-center text-fuchsia-700">Kein Avatar ausgewählt</div>
                )}
              </div>
              <div className="text-fuchsia-900/80">So wirst du im Spiel aussehen!</div>
            </div>
          </div>

          <div>
            {error && (
              <div className="mb-4 text-center text-sm text-red-700 bg-red-100 border border-red-200 rounded-xl p-3">
                {error}
              </div>
            )}
            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full h-14 text-xl font-extrabold text-white rounded-2xl shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70"
              style={{
                backgroundImage: "linear-gradient(135deg, #EC4899 0%, #D946EF 50%, #8B5CF6 100%)",
              }}
            >
              {saving ? "Speichern…" : "Diesen Avatar wählen"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}



