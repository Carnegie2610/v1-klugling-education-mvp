import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { action, email, password, name, role, studentClass } = await request.json()

    if (action === "login") {
      // Default login credentials for admin and student
      const defaultCredentials = {
        admin: { email: "admin@klugling.edu", password: "admin123", name: "Admin User", id: "admin1" },
        student: { email: "student@klugling.edu", password: "student123", name: "Student User", id: "student1" }
      }

      // Check admin credentials
      if (email === defaultCredentials.admin.email && password === defaultCredentials.admin.password && role === "admin") {
        return NextResponse.json({
          success: true,
          user: {
            id: defaultCredentials.admin.id,
            email: defaultCredentials.admin.email,
            name: defaultCredentials.admin.name,
            role: "admin",
          },
        })
      }

      // Check student credentials
      if (email === defaultCredentials.student.email && password === defaultCredentials.student.password && role === "student") {
        return NextResponse.json({
          success: true,
          user: {
            id: defaultCredentials.student.id,
            email: defaultCredentials.student.email,
            name: defaultCredentials.student.name,
            role: "student",
          },
        })
      }

      // Legacy credentials for backward compatibility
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
