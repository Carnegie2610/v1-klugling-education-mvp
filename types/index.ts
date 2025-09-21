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
  subject: "math" | "german" | "english"
  level: 1 | 2 | 3
  type: "multiple_choice" | "yes_no" | "sorting" | "text_input"
  question: string
  options: string[]
  correct_answer: string | number | boolean
  hint: string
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
}
