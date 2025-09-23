import { type NextRequest, NextResponse } from "next/server"

// GET exercises with filters: subject, class (numeric), optional chapter/topic
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const subject = searchParams.get("subject")
    const classParam = searchParams.get("class")
    const chapter = searchParams.get("chapter")
    const topic = searchParams.get("topic")

    // Mock data using enhanced Exercise schema
    const mockExercises = [
      {
        id: "math_1_sets_0",
        subject: "math",
        class: 1,
        chapter: "Sets and Set Theory",
        topic: "Intersection and Union",
        type: "multiple_choice",
        question: "Welche Menge ist die Schnittmenge von A={1,2,3} und B={2,3,4}?",
        options: ["{1,2}", "{2,3}", "{3,4}", "{1,4}"],
        correctAnswer: 1,
        hint: "Welche Zahlen kommen in beiden Mengen vor?",
        difficulty: 1 as const,
        coinReward: 10,
      },
      {
        id: "english_1_words_0",
        subject: "english",
        class: 1,
        chapter: "Alphabet and Phonics",
        topic: "Sight Words",
        type: "yes_no",
        question: "Is 'cat' a sight word?",
        options: ["Yes", "No"],
        correctAnswer: false,
        hint: "Sight words are common words children memorize as whole by sight.",
        difficulty: 1 as const,
        coinReward: 8,
      },
    ]

    let filteredExercises = mockExercises
    if (subject) filteredExercises = filteredExercises.filter((ex) => ex.subject === subject)
    if (classParam) filteredExercises = filteredExercises.filter((ex) => ex.class === Number.parseInt(classParam))
    if (chapter) filteredExercises = filteredExercises.filter((ex) => String(ex.chapter) === chapter)
    if (topic) filteredExercises = filteredExercises.filter((ex) => String(ex.topic) === topic)

    return NextResponse.json({ success: true, exercises: filteredExercises })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to fetch exercises" }, { status: 500 })
  }
}

// Create a new exercise using enhanced schema
export async function POST(request: NextRequest) {
  try {
    const exercise = await request.json()

    const newExercise = {
      id: `${exercise.subject}_${exercise.class}_${Date.now()}`,
      subject: exercise.subject,
      class: Number(exercise.class),
      chapter: exercise.chapter || "",
      topic: exercise.topic || "",
      type: exercise.type,
      question: exercise.question,
      options: exercise.options || [],
      correctAnswer: exercise.correctAnswer,
      hint: exercise.hint || "",
      difficulty: exercise.difficulty ?? 1,
      coinReward: exercise.coinReward ?? 5,
      attempts: exercise.attempts ?? 0,
    }

    return NextResponse.json({ success: true, exercise: newExercise })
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

    return NextResponse.json({ success: true, message: "Exercise deleted successfully" })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete exercise" }, { status: 500 })
  }
}
