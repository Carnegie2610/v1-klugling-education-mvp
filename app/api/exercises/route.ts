import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const subject = searchParams.get("subject")
    const level = searchParams.get("level")

    // Mock data - in real app, this would query a database
    const mockExercises = [
      {
        id: "math_1_1",
        subject: "math",
        level: 1,
        type: "multiple_choice",
        question: "Was ist 2 + 3?",
        options: ["4", "5", "6", "7"],
        correct_answer: 1,
        hint: "Zähle mit den Fingern: 2... dann 3 mehr dazu!",
      },
      {
        id: "german_1_1",
        subject: "german",
        level: 1,
        type: "multiple_choice",
        question: "Welches Wort beginnt mit 'A'?",
        options: ["Baum", "Apfel", "Haus", "Auto"],
        correct_answer: 1,
        hint: "Schau dir den ersten Buchstaben jedes Wortes an!",
      },
    ]

    let filteredExercises = mockExercises

    if (subject) {
      filteredExercises = filteredExercises.filter((ex) => ex.subject === subject)
    }

    if (level) {
      filteredExercises = filteredExercises.filter((ex) => ex.level === Number.parseInt(level))
    }

    return NextResponse.json({
      success: true,
      exercises: filteredExercises,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch exercises" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const exercise = await request.json()

    // Mock creation - in real app, this would save to database
    const newExercise = {
      id: `${exercise.subject}_${exercise.level}_${Date.now()}`,
      ...exercise,
    }

    return NextResponse.json({
      success: true,
      exercise: newExercise,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create exercise" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const exerciseId = searchParams.get("id")

    if (!exerciseId) {
      return NextResponse.json({ success: false, error: "Exercise ID required" }, { status: 400 })
    }

    // Mock deletion - in real app, this would delete from database
    return NextResponse.json({
      success: true,
      message: "Exercise deleted successfully",
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete exercise" }, { status: 500 })
  }
}
