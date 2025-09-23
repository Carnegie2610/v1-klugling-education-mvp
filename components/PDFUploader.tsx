"use client"

import { useState, useRef, useEffect } from "react"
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
  const [dragActive, setDragActive] = useState(false)
  const [progress, setProgress] = useState<number>(0)
  const [previewQuestions, setPreviewQuestions] = useState<GeneratedQuestion[] | null>(null)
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

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const file = e.dataTransfer.files?.[0]
    if (file) {
      if (file.type === 'application/pdf') {
        setSelectedFile(file)
        setUploadStatus('idle')
        setErrorMessage("")
      } else {
        setErrorMessage("Please drop a PDF file")
        setUploadStatus('error')
      }
    }
  }

  // Simulated progress while uploading/processing
  useEffect(() => {
    if (!isUploading) return
    setProgress(10)
    const id = setInterval(() => {
      setProgress((p) => (p < 90 ? p + 10 : p))
    }, 400)
    return () => clearInterval(id)
  }, [isUploading])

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
        setProgress(100)
        setUploadStatus('success')
        setExtractedText(result.extractedText)
        setPreviewQuestions(result.questions)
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

  const handleSavePreview = () => {
    if (!previewQuestions || !selectedFile) return
    const questionSet: QuestionSet = {
      id: `set_${Date.now()}`,
      subject,
      level,
      questions: previewQuestions,
      createdAt: new Date().toISOString(),
      pdfName: selectedFile.name
    }
    saveQuestionSet(questionSet)
    if (onQuestionsGenerated) {
      onQuestionsGenerated(previewQuestions)
    }
    // Reset form and preview
    setSelectedFile(null)
    setSubject("")
    setLevel(1)
    setPreviewQuestions(null)
    setExtractedText("")
    setProgress(0)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleDiscardPreview = () => {
    setPreviewQuestions(null)
    setExtractedText("")
    setProgress(0)
  }

  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          Upload PDF for AI Question Generation
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* File Upload with Drag & Drop */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Select or drop a PDF</label>
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors ${dragActive ? "border-indigo-500 bg-indigo-50" : "border-gray-300 bg-white"}`}
          >
            <div className="flex flex-col items-center gap-2">
              <Upload className="h-6 w-6 text-gray-500" />
              <p className="text-sm text-gray-600">
                Drag & drop your PDF here, or
                <button type="button" className="text-indigo-600 font-semibold ml-1 underline" onClick={() => fileInputRef.current?.click()}>
                  browse
                </button>
              </p>
              {selectedFile && (
                <div className="mt-2 inline-flex items-center gap-2 text-sm text-gray-700 bg-gray-50 px-3 py-1 rounded-full">
                  <FileText className="h-4 w-4" /> {selectedFile.name}
                </div>
              )}
            </div>
            <Input ref={fileInputRef} type="file" accept=".pdf" onChange={handleFileSelect} className="hidden" />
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

        {/* Upload Button & Progress */}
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
        {isUploading && (
          <div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div className="bg-indigo-600 h-2 rounded-full transition-all" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="mt-1 text-xs text-gray-600">{progress}%</div>
          </div>
        )}

        {/* Status Messages */}
        {uploadStatus === 'success' && (
          <div className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <div>
              <p className="text-green-800 font-medium">Questions generated successfully!</p>
              <p className="text-green-600 text-sm">Review the questions below before saving.</p>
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

        {/* Questions Preview & Save */}
        {previewQuestions && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Generated Questions Preview</h3>
              <div className="flex items-center gap-2">
                <Button variant="outline" onClick={handleDiscardPreview}>Discard</Button>
                <Button onClick={handleSavePreview}>Save</Button>
              </div>
            </div>
            <div className="max-h-64 overflow-y-auto space-y-3">
              {previewQuestions.map((q, i) => (
                <div key={i} className="p-3 border rounded-lg bg-white">
                  <div className="text-sm text-gray-500 mb-1">{q.type}</div>
                  <div className="font-medium text-gray-900">{q.question}</div>
                  {q.options && q.options.length > 0 && (
                    <ul className="mt-1 text-sm text-gray-700 list-disc list-inside">
                      {q.options.map((opt, idx) => (
                        <li key={idx}>{opt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
