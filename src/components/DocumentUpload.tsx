'use client'

import { useState, useEffect } from 'react'
import CanvasBackground from './CanvasBackground'
import FloatingDocumentPanel from './FloatingDocumentPanel'
import FloatingUploadPanel from './FloatingUploadPanel'
import CanvasArea from './CanvasArea'

interface Document {
  id: string
  filename: string
  original_filename: string
  file_size: number
  content_type: string
  storage_url: string
  uploaded_at: string
  ai_workflow?: {
    should_process: boolean
    workflow_type: string
    reason: string
  }
  processing_results?: {
    success: boolean
    extracted_text?: string
    image_description?: string
    word_count?: number
    processing_method?: string
    error?: string
  }
}

export default function DocumentUpload() {
  const [uploading, setUploading] = useState(false)
  const [documents, setDocuments] = useState<Document[]>([])
  const [error, setError] = useState<string>('')
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null)

  // Load documents on component mount
  useEffect(() => {
    loadDocuments()
  }, [])

  const handleUpload = async (file: File) => {
    setUploading(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Upload failed')
      }

      const result = await response.json()
      setDocuments(prev => [result, ...prev]) // Add new document at the beginning
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
      throw err // Re-throw so FloatingUploadPanel can handle it
    } finally {
      setUploading(false)
    }
  }

  const loadDocuments = async () => {
    try {
      const response = await fetch('/api/documents')
      if (response.ok) {
        const docs = await response.json()
        // Sort by upload date, newest first
        const sortedDocs = docs.sort((a: Document, b: Document) => 
          new Date(b.uploaded_at).getTime() - new Date(a.uploaded_at).getTime()
        )
        setDocuments(sortedDocs)
      }
    } catch (err) {
      console.error('Failed to load documents:', err)
    }
  }

  return (
    <>
      {/* Canvas Background */}
      <CanvasBackground />

      {/* Floating Document Panel (Left) */}
      <FloatingDocumentPanel
        documents={documents}
        selectedDocument={selectedDocument}
        onRefresh={loadDocuments}
        onSelectDocument={setSelectedDocument}
      />

      {/* Canvas Area (Center) */}
      <CanvasArea selectedDocument={selectedDocument} />

      {/* Floating Upload Panel (Right) */}
      <FloatingUploadPanel
        onUpload={handleUpload}
        uploading={uploading}
      />

      {/* Error Toast (if needed) */}
      {error && (
        <div className="fixed bottom-6 right-6 bg-red-600 text-white px-4 py-2 rounded-lg shadow-lg z-20">
          {error}
        </div>
      )}
    </>
  )
}