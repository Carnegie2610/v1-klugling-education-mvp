"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { User, UserRole } from "@/types"
import { getCurrentUser, setCurrentUser, getFromLocalStorage, saveToLocalStorage } from "@/lib/utils"
import { SAMPLE_STUDENTS, SAMPLE_EXERCISES } from "@/lib/sampleData"

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role: UserRole) => Promise<boolean>
  register: (email: string, password: string, name: string, role: UserRole, studentClass?: string, avatar?: string, gender?: "male" | "female") => Promise<boolean>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const existingStudents = getFromLocalStorage("students")
    if (!existingStudents) {
      saveToLocalStorage("students", SAMPLE_STUDENTS)
    }

    const existingExercises = getFromLocalStorage("exercises")
    if (!existingExercises) {
      saveToLocalStorage("exercises", SAMPLE_EXERCISES)
    }

    // Initialize demo users
    const existingUsers = getFromLocalStorage("users")
    if (!existingUsers) {
      const demoUsers = [
        // Default system accounts
        {
          id: "admin1",
          email: "admin@klugling.edu",
          name: "Admin User",
          role: "admin",
        },
        {
          id: "student1",
          email: "student@klugling.edu",
          name: "Student User",
          role: "student",
        },
        // Legacy demo users
        {
          id: "1",
          email: "max@test.de",
          name: "Max Müller",
          role: "student",
        },
        {
          id: "2",
          email: "anna@test.de",
          name: "Anna Schmidt",
          role: "student",
        },
        {
          id: "admin1_legacy",
          email: "admin@test.de",
          name: "Frau Schmidt",
          role: "admin",
        },
      ]
      saveToLocalStorage("users", demoUsers)
    }

    const currentUser = getCurrentUser()
    setUser(currentUser)
    setLoading(false)
  }, [])

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    try {
      // Default credentials for system accounts
      const defaultCredentials = {
        admin: { email: "admin@klugling.edu", password: "admin123" },
        student: { email: "student@klugling.edu", password: "student123" }
      }

      // Check default system credentials first
      if (email === defaultCredentials.admin.email && password === defaultCredentials.admin.password && role === "admin") {
        const adminUser = {
          id: "admin1",
          email: "admin@klugling.edu",
          name: "Admin User",
          role: "admin" as UserRole,
          coins: 0,
        }
        setCurrentUser(adminUser)
        setUser(adminUser)
        return true
      }

      if (email === defaultCredentials.student.email && password === defaultCredentials.student.password && role === "student") {
        // Create default student with class 1B (Grade 1)
        const students = getFromLocalStorage("students") || []
        let defaultStudent = students.find((s: any) => s.id === "student1")
        
        if (!defaultStudent) {
          defaultStudent = {
            id: "student1",
            email: "student@klugling.edu",
            name: "Student User",
            class: "1" as "1"  | "2" |  "3" |  "4" ,
            coins: 0,
            progress: {
              math: { level: 1, completed: [] },
              german: { level: 1, completed: [] },
              english: { level: 1, completed: [] },
            },
          }
          students.push(defaultStudent)
          localStorage.setItem("students", JSON.stringify(students))
        }

        const studentUser = {
          id: "student1",
          email: "student@klugling.edu",
          name: "Student User",
          role: "student" as UserRole,
          studentData: defaultStudent,
          avatar: undefined,
          gender: undefined,
          coins: defaultStudent.coins,
        }
        setCurrentUser(studentUser)
        setUser(studentUser)
        return true
      }

      // For legacy accounts (no password required)
      const users = getFromLocalStorage("users") || []
      const foundUser = users.find((u: any) => u.email === email && u.role === role)

      if (foundUser) {
        setCurrentUser(foundUser)
        setUser(foundUser)
        return true
      }
      return false
    } catch (error) {
      console.error("Login error:", error)
      return false
    }
  }

  const register = async (
    email: string,
    password: string,
    name: string,
    role: UserRole,
    studentClass?: string,
    avatar?: string,
    gender?: "male" | "female",
  ): Promise<boolean> => {
    try {
      const users = getFromLocalStorage("users") || []
      const existingUser = users.find((u: any) => u.email === email)

      if (existingUser) {
        return false // User already exists
      }

      const newUser: User = {
        id: Date.now().toString(),
        email,
        name,
        role,
        avatar,
        gender,
        coins: role === "student" ? 0 : undefined,
      }

      if (role === "student" && studentClass) {
        const students = getFromLocalStorage("students") || []
        const newStudent = {
          id: newUser.id,
          email,
          name,
          class: studentClass as "1" | "2" | "3" | "4",
          coins: 0,
          progress: {
            math: { level: 1, completed: [] },
            german: { level: 1, completed: [] },
            english: { level: 1, completed: [] },
          },
        }
        students.push(newStudent)
        localStorage.setItem("students", JSON.stringify(students))
        newUser.studentData = newStudent
      }

      users.push(newUser)
      localStorage.setItem("users", JSON.stringify(users))

      setCurrentUser(newUser)
      setUser(newUser)
      return true
    } catch (error) {
      console.error("Registration error:", error)
      return false
    }
  }

  const logout = () => {
    setCurrentUser(null)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, register, logout, loading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
