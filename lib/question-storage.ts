interface GeneratedQuestion {
  id: string
  type: 'multiple_choice' | 'text_input'
  question: string
  options?: string[]
  correctAnswer: string | number
  subject: string
  level: number
}

interface QuestionSet {
  id: string
  subject: string
  level: number
  questions: GeneratedQuestion[]
  createdAt: string
  pdfName?: string
}

// Storage keys
const QUESTION_SETS_KEY = 'ai_generated_questions'

export function saveQuestionSet(questionSet: QuestionSet): void {
  try {
    const existingSets = getQuestionSets()
    existingSets.push(questionSet)
    localStorage.setItem(QUESTION_SETS_KEY, JSON.stringify(existingSets))
  } catch (error) {
    console.error('Error saving question set:', error)
  }
}

export function getQuestionSets(): QuestionSet[] {
  try {
    const data = localStorage.getItem(QUESTION_SETS_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error('Error retrieving question sets:', error)
    return []
  }
}

export function getQuestionsBySubjectAndLevel(subject: string, level: number): GeneratedQuestion[] {
  try {
    const questionSets = getQuestionSets()
    const matchingSets = questionSets.filter(
      set => set.subject.toLowerCase() === subject.toLowerCase() && set.level === level
    )
    
    // Flatten all questions from matching sets
    return matchingSets.flatMap(set => set.questions)
  } catch (error) {
    console.error('Error retrieving questions:', error)
    return []
  }
}

export function getAllQuestions(): GeneratedQuestion[] {
  try {
    const questionSets = getQuestionSets()
    return questionSets.flatMap(set => set.questions)
  } catch (error) {
    console.error('Error retrieving all questions:', error)
    return []
  }
}

export function deleteQuestionSet(setId: string): void {
  try {
    const questionSets = getQuestionSets()
    const filteredSets = questionSets.filter(set => set.id !== setId)
    localStorage.setItem(QUESTION_SETS_KEY, JSON.stringify(filteredSets))
  } catch (error) {
    console.error('Error deleting question set:', error)
  }
}

export function clearAllQuestionSets(): void {
  try {
    localStorage.removeItem(QUESTION_SETS_KEY)
  } catch (error) {
    console.error('Error clearing question sets:', error)
  }
}

export type { GeneratedQuestion, QuestionSet }
