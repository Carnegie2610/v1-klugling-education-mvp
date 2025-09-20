import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { action, email, password, name, role, studentClass } = await request.json()

    if (action === "login") {
      // Mock authentication logic
      // In a real app, this would validate against a database
      if (email === "max@test.de" && role === "student") {
        return NextResponse.json({
          success: true,
          user: {
            id: "1",
            email: "max@test.de",
            name: "Max Müller",
            role: "student",
          },
        })
      }

      if (email === "admin@test.de" && role === "admin") {
        return NextResponse.json({
          success: true,
          user: {
            id: "admin1",
            email: "admin@test.de",
            name: "Frau Schmidt",
            role: "admin",
          },
        })
      }

      return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 })
    }

    if (action === "register") {
      // Mock registration logic
      // In a real app, this would save to a database
      const newUser = {
        id: Date.now().toString(),
        email,
        name,
        role,
      }

      return NextResponse.json({
        success: true,
        user: newUser,
      })
    }

    return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 })
  }
}
