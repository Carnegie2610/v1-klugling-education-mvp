import Link from "next/link"
import { GraduationCap, School } from "lucide-react"

export default function RegisterChoicePage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-amber-100 via-rose-100 to-sky-100">
      <div className="w-full max-w-5xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-fuchsia-700 drop-shadow-sm">Wie möchtest du starten?</h1>
          <p className="mt-3 text-base md:text-lg text-fuchsia-900/80">Wähle deine Rolle, um ein Konto zu erstellen.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link
            href="/auth/student/register"
            className="group block rounded-3xl p-8 bg-white/80 backdrop-blur shadow-xl ring-4 ring-emerald-200 hover:ring-emerald-300 transition-all hover:scale-[1.01]"
            style={{ backgroundImage: "linear-gradient(135deg, #A7F3D0 0%, #86EFAC 100%)" }}
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-emerald-500 text-white shadow-lg">
                <GraduationCap className="h-10 w-10" />
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-emerald-800">Ich bin ein Schüler</h2>
              <p className="mt-2 text-emerald-900/80 text-sm md:text-base">Konto für Schüler erstellen</p>
            </div>
          </Link>

          <Link
            href="/auth/admin/register"
            className="group block rounded-3xl p-8 bg-white/80 backdrop-blur shadow-xl ring-4 ring-sky-200 hover:ring-sky-300 transition-all hover:scale-[1.01]"
            style={{ backgroundImage: "linear-gradient(135deg, #BFDBFE 0%, #93C5FD 100%)" }}
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-sky-500 text-white shadow-lg">
                <School className="h-10 w-10" />
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-sky-800">Ich bin eine Lehrkraft</h2>
              <p className="mt-2 text-sky-900/80 text-sm md:text-base">Konto für Lehrkräfte erstellen</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}


