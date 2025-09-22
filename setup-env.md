# Environment Setup

## OpenAI API Key Setup

Since the .env.local file is blocked by globalIgnore, you need to manually create it with the following content:

1. Create a file named `.env.local` in the root directory
2. Add the following content:

```
OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## How to Use the PDF Upload Feature

1. **Login as Admin:**
   - Email: `admin@klugling.edu`
   - Password: `admin123`

2. **Navigate to Course Management:**
   - Go to Admin Dashboard
   - Click on any subject (Math, German, English) for any class

3. **Upload PDF and Generate Questions:**
   - Upload a PDF file using the drag-and-drop interface
   - Click "Generate Exercises" button
   - The system will extract text from the PDF and generate AI questions
   - Questions will appear in the "Current Exercises" section

4. **Test as Student:**
   - Login as Student: `student@klugling.edu` / `student123`
   - Navigate to the subject and level where you uploaded the PDF
   - You'll see the AI-generated questions (both multiple choice and text input)

## Features Implemented

✅ **PDF Upload Interface** - Already existed, now connected to AI processing
✅ **OCR Text Extraction** - Uses pdf-parse to extract text from PDFs
✅ **AI Question Generation** - Uses OpenAI GPT-3.5-turbo to generate questions
✅ **Mixed Question Types** - Both multiple choice and text input questions
✅ **Real-time Integration** - Questions appear immediately in student interface
✅ **Professional UI** - Clean, responsive design with proper feedback
✅ **Error Handling** - Comprehensive error handling and user feedback

## Question Types Generated

1. **Multiple Choice Questions** - 4 options (A, B, C, D)
2. **Text Input Questions** - Students type their answers
3. **Mixed Format** - 6 multiple choice + 4 text input questions per PDF

## Technical Implementation

- **Backend:** Next.js API route (`/api/upload-pdf`)
- **PDF Processing:** pdf-parse library
- **AI Integration:** OpenAI GPT-3.5-turbo
- **Storage:** localStorage for immediate testing (no database required)
- **Frontend:** React components with TypeScript
- **UI:** Tailwind CSS with shadcn/ui components
