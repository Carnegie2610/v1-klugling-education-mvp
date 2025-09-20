import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Student, Exercise, User } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// LocalStorage utilities
export const saveToLocalStorage = (key: string, data: any) => {
  try {
    if (typeof window !== "undefined") {
      localStorage.setItem(key, JSON.stringify(data))
    }
  } catch (error) {
    console.error("Error saving to localStorage:", error)
  }
}

export const getFromLocalStorage = (key: string) => {
  try {
    if (typeof window !== "undefined") {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    }
    return null
  } catch (error) {
    console.error("Error reading from localStorage:", error)
    return null
  }
}

// Student progress utilities
export const updateStudentCoins = (studentId: string, coinsToAdd: number) => {
  const students = getFromLocalStorage("students") || []
  const updatedStudents = students.map((student: Student) =>
    student.id === studentId ? { ...student, coins: student.coins + coinsToAdd } : student,
  )
  saveToLocalStorage("students", updatedStudents)
  return updatedStudents.find((s: Student) => s.id === studentId)
}

export const updateStudentProgress = (
  studentId: string,
  subject: "math" | "german" | "english",
  exerciseId: string,
  newLevel?: number,
) => {
  const students = getFromLocalStorage("students") || []
  const updatedStudents = students.map((student: Student) => {
    if (student.id === studentId) {
      const updatedProgress = { ...student.progress }
      if (!updatedProgress[subject].completed.includes(exerciseId)) {
        updatedProgress[subject].completed.push(exerciseId)
      }
      if (newLevel && newLevel > updatedProgress[subject].level) {
        updatedProgress[subject].level = newLevel
      }
      return { ...student, progress: updatedProgress }
    }
    return student
  })
  saveToLocalStorage("students", updatedStudents)
  return updatedStudents.find((s: Student) => s.id === studentId)
}

export const getLeaderboard = (classFilter?: string) => {
  const students = getFromLocalStorage("students") || []
  let filteredStudents = students

  if (classFilter) {
    filteredStudents = students.filter((student: Student) => student.class === classFilter)
  }

  return filteredStudents
    .sort((a: Student, b: Student) => b.coins - a.coins)
    .map((student: Student, index: number) => ({
      ...student,
      rank: index + 1,
    }))
}

export const generateExerciseId = (subject: string, level: number) => {
  const timestamp = Date.now()
  return `${subject}_${level}_${timestamp}`
}

export const getExercisesBySubjectAndLevel = (subject: string, level: number) => {
  const exercises = getFromLocalStorage("exercises") || []
  return exercises.filter((ex: Exercise) => ex.subject === subject && ex.level === level)
}

export const getCurrentUser = (): User | null => {
  return getFromLocalStorage("currentUser")
}

export const setCurrentUser = (user: User | null) => {
  if (user) {
    saveToLocalStorage("currentUser", user)
  } else {
    if (typeof window !== "undefined") {
      localStorage.removeItem("currentUser")
    }
  }
}
