import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { action, email, password, name, role, studentClass, avatar, gender } = await request.json()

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
            avatar: avatar || undefined,
            gender: gender || undefined,
            coins: 0,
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
            avatar: avatar || undefined,
            gender: gender || undefined,
            coins: 0,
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
            avatar: avatar || undefined,
            gender: gender || undefined,
            coins: 0,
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
            avatar: avatar || undefined,
            gender: gender || undefined,
            coins: 0,
          },
        })
      }

      return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 })
    }

    if (action === "register") {
      // Mock registration logic - returns enhanced user object
      const newUser: any = {
        id: Date.now().toString(),
        email,
        name,
        role,
        avatar: avatar || undefined,
        gender: gender || undefined,
        coins: role === "student" ? 0 : undefined,
      }

      if (role === "student") {
        // Initialize a simple student profile
        newUser.studentData = {
          id: newUser.id,
          email,
          name,
          class: (studentClass as any) || "1A",
          coins: 0,
          progress: {
            math: { level: 1, completed: [] },
            german: { level: 1, completed: [] },
            english: { level: 1, completed: [] },
          },
        }
      } else if (role === "admin") {
        newUser.adminData = {
          id: newUser.id,
          email,
          name,
        }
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
