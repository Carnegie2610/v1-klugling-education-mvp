import { type NextRequest, NextResponse } from "next/server"
import { SAMPLE_STUDENTS } from "@/lib/sampleData"

function buildAchievements(student: any) {
  const achievements: Array<{ title: string; icon: string; description: string }> = []
  if (student.coins >= 10) achievements.push({ title: "Erste 10 Münzen", icon: "🪙", description: "10 Münzen gesammelt" })
  if (student.coins >= 50) achievements.push({ title: "Münz-Sammler", icon: "💰", description: "50 Münzen gesammelt" })
  if (student.coins >= 100) achievements.push({ title: "Münz-Meister", icon: "👑", description: "100 Münzen gesammelt" })

  const maxLevel = Math.max(student.progress.math.level, student.progress.german.level, student.progress.english.level)
  if (maxLevel >= 2) achievements.push({ title: "Level Up!", icon: "⬆️", description: "Level 2 erreicht" })
  if (maxLevel >= 3) achievements.push({ title: "Fortgeschritten", icon: "🎯", description: "Level 3 erreicht" })

  if (student.progress.math.completed.length >= 5) achievements.push({ title: "Mathe-Fan", icon: "🧮", description: "5 Mathe-Aufgaben gelöst" })
  if (student.progress.german.completed.length >= 5) achievements.push({ title: "Wort-Künstler", icon: "📚", description: "5 Deutsch-Aufgaben gelöst" })
  if (student.progress.english.completed.length >= 5) achievements.push({ title: "English Star", icon: "⭐", description: "5 Englisch-Aufgaben gelöst" })
  return achievements
}

function buildLeaderboard(classFilter?: string) {
  const students = SAMPLE_STUDENTS.filter((s) => (classFilter ? s.class === classFilter : true))
  const ranked = students
    .slice()
    .sort((a, b) => b.coins - a.coins)
    .map((s, i) => ({ ...s, rank: i + 1 }))
  return ranked
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get("studentId") || undefined
    const classFilter = searchParams.get("class") || undefined

    const student = studentId ? SAMPLE_STUDENTS.find((s) => s.id === studentId) : SAMPLE_STUDENTS[0]
    if (!student) {
      return NextResponse.json({ success: false, error: "Student not found" }, { status: 404 })
    }

    const achievements = buildAchievements(student)
    const leaderboard = buildLeaderboard(classFilter)

    return NextResponse.json({
      success: true,
      data: {
        student: {
          id: student.id,
          name: student.name,
          email: student.email,
          class: student.class,
          coins: student.coins,
          progress: student.progress,
        },
        achievements,
        leaderboard,
      },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to load progress" }, { status: 500 })
  }
}

// Update progress (mock). Body: { action: 'update', studentId, subject, exerciseId?, coinsEarned?, newLevel? }
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, studentId, subject, exerciseId, coinsEarned = 0, newLevel } = body || {}

    if (action !== "update") {
      return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 })
    }

    const student = SAMPLE_STUDENTS.find((s) => s.id === studentId)
    if (!student) {
      return NextResponse.json({ success: false, error: "Student not found" }, { status: 404 })
    }

    // Create mock updated snapshot (no persistence in this mock API)
    const updated = JSON.parse(JSON.stringify(student))
    if (coinsEarned) {
      updated.coins = (updated.coins || 0) + Number(coinsEarned)
    }
    if (subject && exerciseId) {
      if (!updated.progress[subject as "math" | "german" | "english"].completed.includes(exerciseId)) {
        updated.progress[subject as "math" | "german" | "english"].completed.push(exerciseId)
      }
    }
    if (subject && newLevel && newLevel > updated.progress[subject as "math" | "german" | "english"].level) {
      updated.progress[subject as "math" | "german" | "english"].level = newLevel
    }

    const achievements = buildAchievements(updated)
    const leaderboard = buildLeaderboard()

    return NextResponse.json({
      success: true,
      data: {
        student: updated,
        achievements,
        leaderboard,
      },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update progress" }, { status: 500 })
  }
}


