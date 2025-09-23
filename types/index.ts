export interface Student {
  id: string
  email: string
  name: string
  class: "1A" | "1B" | "2A" | "2B" | "3A" | "3B" | "4A" | "4B"
  coins: number
  progress: {
    math: { level: number; completed: string[] }
    german: { level: number; completed: string[] }
    english: { level: number; completed: string[] }
  }
}

export interface Exercise {
  id: string
  subject: string
  class: number
  chapter: string
  topic: string
  type: "multiple_choice" | "yes_no" | "text_input"
  question: string
  options?: string[]
  correctAnswer: number | string | boolean
  hint: string
  difficulty: 1 | 2 | 3
  coinReward: number
  attempts?: number
}

export interface Admin {
  id: string
  email: string
  name: string
}

export type UserRole = "student" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  studentData?: Student
  adminData?: Admin
  avatar?: string
  gender?: "male" | "female"
  coins?: number
  class?: number
}
