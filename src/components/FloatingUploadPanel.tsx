'use client'

import { useState } from 'react'

interface FloatingUploadPanelProps {
  onUpload: (file: File) => Promise<void>
  uploading: boolean
}

export default function FloatingUploadPanel({ onUpload, uploading }: FloatingUploadPanelProps) {
  const [file, setFile] = useState<File | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleUpload = async () => {
    if (!file) return
    
    try {
      await onUpload(file)
      setFile(null)
      // Reset file input
      const fileInput = document.getElementById('file-input') as HTMLInputElement
      if (fileInput) fileInput.value = ''
    } catch (error) {
      console.error('Upload failed:', error)
    }
  }

  return (
    <div className="fixed right-6 top-6 w-80 bg-white/95 backdrop-blur-sm rounded-lg shadow-xl border border-gray-200 z-10 p-4">
      <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        ⬆️ Upload Document
      </h2>
      
      {/* Drag & Drop Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center mb-4 transition-all ${
          isDragOver
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="text-3xl mb-2">📁</div>
        <p className="text-sm text-gray-600 mb-2">
          Drag & drop your file here, or
        </p>
        <label className="cursor-pointer">
          <span className="text-blue-600 hover:text-blue-700 font-medium">
            click to browse
          </span>
          <input
            id="file-input"
            type="file"
            onChange={handleFileSelect}
            className="hidden"
          />
        </label>
      </div>

      {/* Selected File Display */}
      {file && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <span className="text-lg">
              {file.type.includes('image') ? '🖼️' :
               file.type.includes('pdf') ? '📄' :
               file.type.includes('text') ? '📝' :
               file.type.includes('video') ? '🎥' : '📎'}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">
                {file.name}
              </p>
              <p className="text-xs text-gray-500">
                {(file.size / 1024).toFixed(1)} KB • {file.type}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Upload Button */}
      <button
        onClick={handleUpload}
        disabled={!file || uploading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium flex items-center justify-center"
      >
        {uploading ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Processing...
          </>
        ) : (
          '🚀 Upload & Process'
        )}
      </button>

      {/* AI Processing Notice */}
      <div className="mt-3 text-xs text-gray-500 bg-blue-50 p-2 rounded">
        <div className="font-medium text-blue-800 mb-1">🤖 AI Processing:</div>
        <div>Documents are automatically analyzed by Gemini 2.5 Flash for intelligent insights</div>
      </div>
    </div>
  )
}