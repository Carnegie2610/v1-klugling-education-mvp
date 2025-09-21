import type { Exercise, Student } from "@/types"

export const SAMPLE_EXERCISES: Exercise[] = [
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
    id: "math_1_2",
    subject: "math",
    level: 1,
    type: "yes_no",
    question: "Ist 4 größer als 6?",
    options: ["Ja", "Nein"],
    correct_answer: false,
    hint: "Vergleiche die Zahlen: 4 ist kleiner als 6.",
  },
  {
    id: "math_2_1",
    subject: "math",
    level: 2,
    type: "multiple_choice",
    question: "Was ist 7 × 3?",
    options: ["18", "21", "24", "27"],
    correct_answer: 1,
    hint: "Denke an die 3er-Reihe: 3, 6, 9, 12, 15, 18, 21...",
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
  {
    id: "german_1_2",
    subject: "german",
    level: 1,
    type: "yes_no",
    question: "Ist 'Hund' ein Nomen?",
    options: ["Ja", "Nein"],
    correct_answer: true,
    hint: "Nomen sind Wörter für Personen, Tiere oder Dinge.",
  },
  {
    id: "english_1_1",
    subject: "english",
    level: 1,
    type: "multiple_choice",
    question: "What color is the sun?",
    options: ["Blue", "Yellow", "Green", "Red"],
    correct_answer: 1,
    hint: "Think about what you see in the sky during the day!",
  },
  {
    id: "english_1_2",
    subject: "english",
    level: 1,
    type: "yes_no",
    question: "Is 'cat' an animal?",
    options: ["Yes", "No"],
    correct_answer: true,
    hint: "Think about what a cat is - does it walk, eat, and sleep?",
  },
]

export const SAMPLE_STUDENTS: Student[] = [
  {
    id: "1",
    email: "max@test.de",
    name: "Max Müller",
    class: "3A",
    coins: 45,
    progress: {
      math: { level: 2, completed: ["math_1_1", "math_1_2"] },
      german: { level: 1, completed: ["german_1_1"] },
      english: { level: 1, completed: [] },
    },
  },
  {
    id: "2",
    email: "anna@test.de",
    name: "Anna Schmidt",
    class: "3A",
    coins: 62,
    progress: {
      math: { level: 2, completed: ["math_1_1", "math_1_2", "math_2_1"] },
      german: { level: 2, completed: ["german_1_1", "german_1_2"] },
      english: { level: 1, completed: ["english_1_1"] },
    },
  },
  {
    id: "3",
    email: "tom@test.de",
    name: "Tom Weber",
    class: "3B",
    coins: 28,
    progress: {
      math: { level: 1, completed: ["math_1_1"] },
      german: { level: 1, completed: [] },
      english: { level: 1, completed: ["english_1_1", "english_1_2"] },
    },
  },
  {
    id: "4",
    email: "lisa@test.de",
    name: "Lisa Fischer",
    class: "3A",
    coins: 73,
    progress: {
      math: { level: 3, completed: ["math_1_1", "math_1_2", "math_2_1"] },
      german: { level: 2, completed: ["german_1_1", "german_1_2"] },
      english: { level: 2, completed: ["english_1_1", "english_1_2"] },
    },
  },
]

export const CLASS_OPTIONS = ["1A", "1B", "2A", "2B", "3A", "3B", "4A", "4B"] as const

export const SUBJECT_CONFIG = {
  math: {
    name: "Mathematik",
    color: "bg-blue-500",
    icon: "Calculator",
  },
  german: {
    name: "Deutsch",
    color: "bg-orange-500",
    icon: "Book",
  },
  english: {
    name: "Englisch",
    color: "bg-green-500",
    icon: "Lightbulb",
  },
} as const
