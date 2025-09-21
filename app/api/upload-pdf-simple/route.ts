import { NextRequest, NextResponse } from "next/server"

interface GeneratedQuestion {
  id: string
  type: 'multiple_choice' | 'text_input'
  question: string
  options?: string[]
  correctAnswer: string | number
  subject: string
  level: number
}

// Map German class names to grade levels (Klassenstufe)
const getGradeFromClass = (className: string): number => {
  const classToGrade: { [key: string]: number } = {
    '1A': 1, '1B': 1,  // Klasse 1A, 1B = Grade 1
    '2A': 2, '2B': 2,  // Klasse 2A, 2B = Grade 2  
    '3A': 3, '3B': 3,  // Klasse 3A, 3B = Grade 3
    '4A': 4, '4B': 4   // Klasse 4A, 4B = Grade 4
  }
  const grade = classToGrade[className] || 3 // Default to grade 3
  console.log(`German class ${className} mapped to Grade ${grade}`)
  return grade
}

// Function to extract text using OCR.space API
async function extractTextWithOCR(file: File): Promise<string> {
  try {
    console.log('Using OCR.space API for text extraction...')
    
    const formData = new FormData()
    formData.append('file', file)
    formData.append('language', 'eng') // English, but can be changed to 'ger' for German
    formData.append('isOverlayRequired', 'false')
    formData.append('detectOrientation', 'true')
    formData.append('scale', 'true')
    
    const response = await fetch('https://api.ocr.space/parse/image', {
      method: 'POST',
      headers: {
        'apikey': 'K84537440788957'
      },
      body: formData
    })

    console.log('OCR.space API response status:', response.status)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('OCR.space API error:', errorText)
      throw new Error(`OCR.space API failed: ${response.status} ${errorText}`)
    }

    const result = await response.json()
    console.log('OCR.space API response:', JSON.stringify(result, null, 2))

    if (result.ParsedResults && result.ParsedResults.length > 0) {
      const extractedText = result.ParsedResults[0].ParsedText
      console.log('Text extracted successfully, length:', extractedText.length)
      console.log('Extracted text preview:', extractedText.substring(0, 300))
      return extractedText
    } else {
      throw new Error('No text could be extracted from the document')
    }

  } catch (error) {
    console.error('OCR extraction error:', error)
    throw new Error(`Failed to extract text with OCR: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

// Function to generate questions using Gemini API
async function generateQuestionsWithGemini(text: string, subject: string, gradeLevel: number, className: string): Promise<GeneratedQuestion[]> {
  try {
    console.log('Starting Gemini API question generation...')
    console.log('Generating questions for Grade', gradeLevel, 'in', subject)
    console.log('PDF content length:', text.length)
    
    const prompt = `Based on the following text extracted from a PDF, create 8 educational questions for Grade ${gradeLevel} students (German class ${className}).

Text from PDF:
${text}

Requirements:
- Create 5 multiple choice questions and 3 text input questions
- Make questions appropriate for Grade ${gradeLevel} level (German primary school level)
- Base questions ONLY on the content from the PDF text above
- Create simple, clear questions that Grade ${gradeLevel} students can answer
- For multiple choice, provide 4 options (A, B, C, D)
- For text input, provide the expected answer
- Questions should match the difficulty level for ${gradeLevel}th grade students

Return ONLY this JSON format:
{
  "questions": [
    {
      "type": "multiple_choice",
      "question": "Your question here based on PDF content",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "subject": "${subject}",
      "level": ${gradeLevel}
    },
    {
      "type": "text_input", 
      "question": "Your question here based on PDF content",
      "correctAnswer": "Expected answer based on PDF content",
      "subject": "${subject}",
      "level": ${gradeLevel}
    }
  ]
}`

    console.log('Calling Gemini API...')
    
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyDKV0ynB6RRAREeW4bFM_ZY4MkIf0Xjknw`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 3000,
        }
      })
    })

    console.log('Gemini API response status:', response.status)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('Gemini API error:', errorText)
      throw new Error(`Gemini API failed: ${response.status} ${errorText}`)
    }

    const result = await response.json()
    console.log('Gemini API response:', JSON.stringify(result, null, 2))

    const content = result.candidates?.[0]?.content?.parts?.[0]?.text
    console.log('Gemini response content length:', content?.length)
    console.log('Gemini response preview:', content?.substring(0, 300))

    if (!content) {
      throw new Error('No response from Gemini API')
    }

    // Parse the JSON response
    let parsedResponse
    try {
      let cleanContent = content.trim()
      
      // Remove markdown code block formatting if present
      if (cleanContent.startsWith('```json')) {
        cleanContent = cleanContent.replace(/^```json\s*/, '').replace(/\s*```$/, '')
      } else if (cleanContent.startsWith('```')) {
        cleanContent = cleanContent.replace(/^```\s*/, '').replace(/\s*```$/, '')
      }
      
      console.log('Cleaned content for JSON parsing:', cleanContent.substring(0, 200))
      parsedResponse = JSON.parse(cleanContent)
    } catch (parseError) {
      console.error('JSON parse error:', parseError)
      console.error('Raw content:', content)
      throw new Error('Invalid JSON response from Gemini API')
    }

    const questions = parsedResponse.questions || []
    console.log('Parsed questions count:', questions.length)

    if (questions.length === 0) {
      throw new Error('No questions generated by Gemini')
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
        level: gradeLevel
      }
    })

    console.log('Questions validated and processed successfully')
    return validatedQuestions

  } catch (error) {
    console.error('Error generating questions with Gemini:', error)
    throw new Error(`Failed to generate questions: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log('PDF upload API called')
    
    const formData = await request.formData()
    const file = formData.get('file') as File
    const subject = formData.get('subject') as string
    const className = formData.get('class') as string || '3A'

    console.log('Received:', { 
      fileName: file?.name, 
      fileType: file?.type, 
      subject, 
      className 
    })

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

    // Get grade level from class
    const gradeLevel = getGradeFromClass(className)
    console.log('Grade level determined:', gradeLevel)

    // Extract text using OCR.space API
    console.log('Extracting text using OCR.space API...')
    const extractedText = await extractTextWithOCR(file)

    if (!extractedText || extractedText.trim().length === 0) {
      return NextResponse.json({ error: 'No text could be extracted from the PDF' }, { status: 400 })
    }

    // Generate questions using Gemini API based ONLY on PDF content
    console.log('Generating questions with Gemini API based on PDF content...')
    const questions = await generateQuestionsWithGemini(extractedText, subject, gradeLevel, className)

    return NextResponse.json({
      success: true,
      questions,
      extractedText: extractedText.substring(0, 500) + '...',
      gradeLevel: gradeLevel
    })

  } catch (error) {
    console.error('PDF processing error:', error)
    return NextResponse.json(
      { error: `Failed to process PDF: ${error instanceof Error ? error.message : 'Unknown error'}` },
      { status: 500 }
    )
  }
}