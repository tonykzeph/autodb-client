'use client'

import { useState } from 'react'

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

interface FloatingDocumentPanelProps {
  documents: Document[]
  selectedDocument?: Document | null
  onRefresh: () => void
  onSelectDocument: (doc: Document | null) => void
}

export default function FloatingDocumentPanel({ 
  documents, 
  selectedDocument,
  onRefresh,
  onSelectDocument
}: FloatingDocumentPanelProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div className="fixed left-6 top-6 bottom-6 w-96 bg-white/95 backdrop-blur-sm rounded-lg shadow-xl border border-gray-200 z-10 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center">
          📁 Documents
          <span className="ml-2 text-sm bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
            {documents.length}
          </span>
        </h2>
        <div className="flex items-center space-x-2">
          {selectedDocument && (
            <button
              onClick={() => onSelectDocument(null)}
              className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
              title="Clear selection"
            >
              ❌
            </button>
          )}
          <button
            onClick={onRefresh}
            className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
            title="Refresh documents"
          >
            🔄
          </button>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded"
            title={isCollapsed ? "Expand" : "Collapse"}
          >
            {isCollapsed ? '📂' : '📁'}
          </button>
        </div>
      </div>

      {/* Content */}
      {!isCollapsed && (
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {documents.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">📄</div>
              <p>No documents yet</p>
              <p className="text-sm">Upload files to see them here</p>
            </div>
          ) : (
            documents.map((doc, index) => (
              <div
                key={doc.id || index}
                onClick={() => onSelectDocument(doc)}
                className={`bg-white rounded-lg border p-3 transition-all duration-200 cursor-pointer ${
                  selectedDocument?.id === doc.id
                    ? 'border-blue-500 shadow-md bg-blue-50/50'
                    : 'border-gray-200 hover:shadow-md hover:border-blue-300'
                }`}
              >
                {/* Document Header */}
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-lg">
                        {doc.content_type.includes('image') ? '🖼️' :
                         doc.content_type.includes('pdf') ? '📄' :
                         doc.content_type.includes('text') ? '📝' :
                         doc.content_type.includes('video') ? '🎥' : '📎'}
                      </span>
                      <h3 className="font-medium text-gray-800 truncate text-sm">
                        {doc.original_filename}
                      </h3>
                    </div>
                    
                    {/* AI Workflow Badge */}
                    {doc.ai_workflow && (
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          doc.ai_workflow.should_process 
                            ? doc.ai_workflow.workflow_type === 'text_processing'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-purple-100 text-purple-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {doc.ai_workflow.workflow_type === 'text_processing' ? '📝 Text' :
                           doc.ai_workflow.workflow_type === 'image_processing' ? '🖼️ Image' :
                           '⏭️ Skip'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* File Details */}
                <div className="text-xs text-gray-500 mb-2 space-y-1">
                  <div>{doc.content_type} • {(doc.file_size / 1024).toFixed(1)} KB</div>
                  <div>{new Date(doc.uploaded_at).toLocaleString()}</div>
                </div>

                {/* AI Insights Preview */}
                {doc.processing_results?.extracted_text && (
                  <div className="mb-3 p-2 bg-blue-50 rounded text-xs">
                    <div className="font-medium text-blue-800 mb-1">🧠 AI Summary:</div>
                    <div className="text-gray-700 line-clamp-2">
                      {doc.processing_results.extracted_text.substring(0, 80)}...
                    </div>
                  </div>
                )}
                
                {doc.processing_results?.image_description && (
                  <div className="mb-3 p-2 bg-purple-50 rounded text-xs">
                    <div className="font-medium text-purple-800 mb-1">👁️ AI Vision:</div>
                    <div className="text-gray-700 line-clamp-2">
                      {doc.processing_results.image_description.substring(0, 80)}...
                    </div>
                  </div>
                )}

                {/* Action Button */}
                <div>
                  <a
                    href={doc.storage_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-green-600 text-white py-1.5 px-3 rounded text-xs font-medium hover:bg-green-700 text-center block"
                  >
                    📎 View File
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}