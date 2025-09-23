import { NextRequest, NextResponse } from "next/server"
import { OpenAI } from "openai"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const revalidate = 0

// Initialize OpenAI client lazily to avoid evaluation at build time
function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    throw new Error('Missing OPENAI_API_KEY environment variable')
  }
  return new OpenAI({ apiKey })
}

interface GeneratedQuestion {
  id: string
  type: 'multiple_choice' | 'text_input'
  question: string
  options?: string[]
  correctAnswer: string | number
  subject: string
  level: number
}

export async function POST(request: NextRequest) {
  try {
    console.log('PDF upload API called')
    
    const formData = await request.formData()
    const file = formData.get('file') as File
    const subject = formData.get('subject') as string
    const level = parseInt(formData.get('level') as string) || 1

    console.log('Received:', { fileName: file?.name, fileType: file?.type, subject, level })

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    if (!subject) {
      return NextResponse.json({ error: 'Subject is required' }, { status: 400 })
    }

    // Validate file type
    if (file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Only PDF files are allowed' }, { status: 400 })
    }

    console.log('Processing PDF file:', file.name)

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer())
    console.log('PDF buffer size:', buffer.length)
    
    // Extract text from PDF (lazy import to prevent build-time evaluation)
    console.log('Extracting text from PDF...')
    const pdfParse = (await import('pdf-parse')).default
    const pdfData = await pdfParse(buffer)
    const extractedText = pdfData.text

    console.log('Extracted text length:', extractedText.length)
    console.log('Extracted text preview:', extractedText.substring(0, 200))

    if (!extractedText || extractedText.trim().length === 0) {
      return NextResponse.json({ error: 'No text could be extracted from the PDF' }, { status: 400 })
    }

    // Generate questions using OpenAI
    console.log('Generating questions with OpenAI...')
    const questions = await generateQuestionsFromText(extractedText, subject, level)
    console.log('Generated questions count:', questions.length)

    return NextResponse.json({
      success: true,
      questions,
      extractedText: extractedText.substring(0, 500) + '...' // Preview of extracted text
    })

  } catch (error) {
    console.error('PDF processing error:', error)
    return NextResponse.json(
      { error: `Failed to process PDF: ${error instanceof Error ? error.message : 'Unknown error'}` },
      { status: 500 }
    )
  }
}

async function generateQuestionsFromText(text: string, subject: string, level: number): Promise<GeneratedQuestion[]> {
  try {
    console.log('Starting AI question generation...')
    console.log('OpenAI API Key available:', !!process.env.OPENAI_API_KEY)
    
    const prompt = `
    Based on the following text content, generate 10 educational questions for ${subject} at level ${level}.
    Create a mix of multiple choice questions and text input questions.

    Text content:
    ${text.substring(0, 4000)} // Limit text to avoid token limits

    Generate questions in the following JSON format:
    {
      "questions": [
        {
          "type": "multiple_choice",
          "question": "Question text here?",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "correctAnswer": 0,
          "subject": "${subject}",
          "level": ${level}
        },
        {
          "type": "text_input",
          "question": "Question that requires a text answer?",
          "correctAnswer": "Expected answer text",
          "subject": "${subject}",
          "level": ${level}
        }
      ]
    }

    Guidelines:
    - Create 6 multiple choice questions and 4 text input questions
    - Make questions appropriate for the specified level
    - Ensure correct answers are accurate based on the text
    - For multiple choice, provide 4 options (A, B, C, D)
    - For text input, provide the expected answer
    - Make questions clear and educational
    - Focus on key concepts from the text
    - IMPORTANT: Return ONLY valid JSON, no additional text
    `

    console.log('Calling OpenAI API...')
    const openai = getOpenAIClient()
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an educational content creator. Generate high-quality questions based on the provided text content. Always return valid JSON format."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })

    console.log('OpenAI response received')
    const content = response.choices[0]?.message?.content
    console.log('OpenAI response content length:', content?.length)
    console.log('OpenAI response preview:', content?.substring(0, 200))

    if (!content) {
      throw new Error('No response from OpenAI')
    }

    // Parse the JSON response
    let parsedResponse
    try {
      // Clean the response to ensure it's valid JSON
      const cleanContent = content.trim()
      parsedResponse = JSON.parse(cleanContent)
    } catch (parseError) {
      console.error('JSON parse error:', parseError)
      console.error('Raw content:', content)
      throw new Error('Invalid JSON response from OpenAI')
    }

    const questions = parsedResponse.questions || []
    console.log('Parsed questions count:', questions.length)

    if (questions.length === 0) {
      throw new Error('No questions generated by AI')
    }

    // Add unique IDs to questions and validate structure
    const validatedQuestions = questions.map((q: any, index: number) => {
      if (!q.question || !q.type) {
        throw new Error(`Invalid question structure at index ${index}`)
      }
      
      return {
        ...q,
        id: `q_${Date.now()}_${index}`,
        subject: subject,
        level: level
      }
    })

    console.log('Questions validated and processed successfully')
    return validatedQuestions

  } catch (error) {
    console.error('Error generating questions:', error)
    throw new Error(`Failed to generate questions: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}
