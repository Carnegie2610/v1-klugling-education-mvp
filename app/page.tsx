import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-pink-200 via-yellow-200 to-cyan-200">
      <div className="w-full max-w-3xl text-center">
        <div className="mb-10">
          <h1 className="text-5xl md:text-6xl font-extrabold text-fuchsia-700 drop-shadow-sm">Willkommen bei Klugling!</h1>
          <p className="mt-4 text-lg md:text-xl text-fuchsia-900/80">Lernen macht Spaß 🎉 Wähle eine Option, um zu starten.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/auth/login-choice"
            className="block rounded-3xl px-8 py-10 text-2xl font-bold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.99]"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #34d399 0%, #10b981 30%, #059669 100%)",
            }}
          >
            🔑 Login
          </Link>

          <Link
            href="/auth/register-choice"
            className="block rounded-3xl px-8 py-10 text-2xl font-bold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.99]"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #60a5fa 0%, #3b82f6 30%, #2563eb 100%)",
            }}
          >
            ✨ Konto erstellen
          </Link>
        </div>

        <div className="mt-10 text-sm text-fuchsia-900/70">
          <span>Für Kinder gestaltet • Bunte Farben • Große Schaltflächen</span>
        </div>
      </div>
    </div>
  )
}
