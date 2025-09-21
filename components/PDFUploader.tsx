"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, FileText, Loader2, CheckCircle, AlertCircle } from "lucide-react"
import { useI18n } from "@/lib/i18n-context"
import { saveQuestionSet, type QuestionSet, type GeneratedQuestion } from "@/lib/question-storage"

interface PDFUploaderProps {
  onQuestionsGenerated?: (questions: GeneratedQuestion[]) => void
}

export function PDFUploader({ onQuestionsGenerated }: PDFUploaderProps) {
  const { t } = useI18n()
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [subject, setSubject] = useState<string>("")
  const [level, setLevel] = useState<number>(1)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState("")
  const [extractedText, setExtractedText] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const subjects = [
    { value: "math", label: "Mathematics" },
    { value: "german", label: "German" },
    { value: "english", label: "English" },
    { value: "science", label: "Science" },
    { value: "history", label: "History" }
  ]

  const levels = [1, 2, 3, 4, 5]

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      if (file.type === 'application/pdf') {
        setSelectedFile(file)
        setUploadStatus('idle')
        setErrorMessage("")
      } else {
        setErrorMessage("Please select a PDF file")
        setUploadStatus('error')
      }
    }
  }

  const handleUpload = async () => {
    if (!selectedFile || !subject) {
      setErrorMessage("Please select a file and subject")
      setUploadStatus('error')
      return
    }

    setIsUploading(true)
    setUploadStatus('idle')
    setErrorMessage("")

    try {
      const formData = new FormData()
      formData.append('file', selectedFile)
      formData.append('subject', subject)
      formData.append('level', level.toString())

      const response = await fetch('/api/upload-pdf', {
        method: 'POST',
        body: formData,
      })

      const result = await response.json()

      if (result.success) {
        setUploadStatus('success')
        setExtractedText(result.extractedText)
        
        // Save questions to localStorage
        const questionSet: QuestionSet = {
          id: `set_${Date.now()}`,
          subject,
          level,
          questions: result.questions,
          createdAt: new Date().toISOString(),
          pdfName: selectedFile.name
        }
        
        saveQuestionSet(questionSet)
        
        // Notify parent component
        if (onQuestionsGenerated) {
          onQuestionsGenerated(result.questions)
        }
        
        // Reset form
        setSelectedFile(null)
        setSubject("")
        setLevel(1)
        if (fileInputRef.current) {
          fileInputRef.current.value = ""
        }
        
        // Auto-hide success message after 5 seconds
        setTimeout(() => {
          setUploadStatus('idle')
          setExtractedText("")
        }, 5000)
        
      } else {
        setUploadStatus('error')
        setErrorMessage(result.error || 'Failed to process PDF')
      }
    } catch (error) {
      console.error('Upload error:', error)
      setUploadStatus('error')
      setErrorMessage('Network error. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Upload PDF for AI Question Generation
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* File Upload */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Select PDF File</label>
          <div className="flex items-center gap-4">
            <Input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              onChange={handleFileSelect}
              className="flex-1"
            />
            {selectedFile && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <FileText className="h-4 w-4" />
                {selectedFile.name}
              </div>
            )}
          </div>
        </div>

        {/* Subject Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Subject</label>
          <Select value={subject} onValueChange={setSubject}>
            <SelectTrigger>
              <SelectValue placeholder="Select a subject" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((subject) => (
                <SelectItem key={subject.value} value={subject.value}>
                  {subject.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Level Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Level</label>
          <Select value={level.toString()} onValueChange={(value) => setLevel(parseInt(value))}>
            <SelectTrigger>
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              {levels.map((level) => (
                <SelectItem key={level} value={level.toString()}>
                  Level {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Upload Button */}
        <Button
          onClick={handleUpload}
          disabled={!selectedFile || !subject || isUploading}
          className="w-full"
        >
          {isUploading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing PDF...
            </>
          ) : (
            <>
              <Upload className="mr-2 h-4 w-4" />
              Generate Questions
            </>
          )}
        </Button>

        {/* Status Messages */}
        {uploadStatus === 'success' && (
          <div className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <div>
              <p className="text-green-800 font-medium">Questions generated successfully!</p>
              <p className="text-green-600 text-sm">The questions are now available for students.</p>
            </div>
          </div>
        )}

        {uploadStatus === 'error' && (
          <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <div>
              <p className="text-red-800 font-medium">Upload failed</p>
              <p className="text-red-600 text-sm">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Extracted Text Preview */}
        {extractedText && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Extracted Text Preview</label>
            <div className="p-4 bg-gray-50 border rounded-lg max-h-32 overflow-y-auto">
              <p className="text-sm text-gray-700">{extractedText}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
