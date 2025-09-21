"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, FileText, X } from "lucide-react"
import { useI18n } from "@/lib/i18n-context"

interface UploadDropzoneProps {
  onFileUpload: (file: File) => void
  onGenerateExercises: () => void
  isGenerating: boolean
}

export function UploadDropzone({ onFileUpload, onGenerateExercises, isGenerating }: UploadDropzoneProps) {
  const { t } = useI18n()
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (file.type === "application/pdf") {
        setUploadedFile(file)
        onFileUpload(file)
      }
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log('File input changed:', e.target.files)
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      console.log('Selected file:', file.name, file.type, file.size)
      if (file.type === "application/pdf") {
        setUploadedFile(file)
        onFileUpload(file)
      } else {
        alert('Bitte wählen Sie eine PDF-Datei aus.')
      }
    }
  }

  const handleLabelClick = () => {
    console.log('Label clicked, triggering file input')
    const fileInput = document.getElementById('file-upload') as HTMLInputElement
    if (fileInput) {
      fileInput.click()
    }
  }

  const removeFile = () => {
    setUploadedFile(null)
  }

  return (
    <div className="space-y-4">
      <Card
        className={`border-2 border-dashed transition-colors ${
          dragActive ? "border-indigo-500 bg-indigo-50" : "border-gray-300"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <CardContent className="p-8 text-center">
          {uploadedFile ? (
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-2 text-green-600">
                <FileText className="h-8 w-8" />
                <span className="font-medium">{uploadedFile.name}</span>
                <Button variant="ghost" size="sm" onClick={removeFile} className="text-red-500 hover:text-red-700">
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <Button
                onClick={onGenerateExercises}
                disabled={isGenerating}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                {isGenerating ? `${t("generateExercises")}...` : t("generateExercises")}
              </Button>
            </div>
          ) : (
            <div className="space-y-4" onClick={handleLabelClick} style={{ cursor: 'pointer' }}>
              <Upload className="h-12 w-12 text-gray-400 mx-auto" />
              <div>
                <p className="text-lg font-medium text-gray-900 mb-2">{t("uploadPDF")}</p>
                <p className="text-sm text-gray-600 mb-4">Datei hier ablegen oder klicken zum Auswählen</p>
                <input 
                  type="file" 
                  accept=".pdf" 
                  onChange={handleFileInput} 
                  className="hidden" 
                  id="file-upload" 
                />
                <div className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">
                  Datei auswählen
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
