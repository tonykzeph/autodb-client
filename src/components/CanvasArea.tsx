'use client'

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

interface CanvasAreaProps {
  selectedDocument?: Document | null
}

export default function CanvasArea({ selectedDocument }: CanvasAreaProps) {
  if (!selectedDocument) {
    return (
      <div className="fixed left-[420px] right-6 top-6 bottom-6 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <div className="text-6xl mb-4">📄</div>
          <h3 className="text-xl font-medium mb-2">Select a document</h3>
          <p className="text-sm">Choose a document from the left panel to view its AI processing details</p>
        </div>
      </div>
    )
  }

  const getWorkflowIcon = (workflowType: string) => {
    switch (workflowType) {
      case 'text_processing': return '📝'
      case 'image_processing': return '🖼️'
      case 'skip_processing': return '⏭️'
      default: return '🤖'
    }
  }

  const getProcessingIcon = (method: string) => {
    switch (method) {
      case 'ai_text_summarization': return '🧠'
      case 'ai_vision_analysis': return '👁️'
      default: return '⚙️'
    }
  }

  return (
    <div className="fixed left-[420px] right-6 top-6 bottom-6 bg-white/90 backdrop-blur-sm rounded-lg shadow-xl border border-gray-200 overflow-y-auto">
      <div className="p-8">
        {/* Document Header */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">
            {selectedDocument.content_type.includes('image') ? '🖼️' :
             selectedDocument.content_type.includes('pdf') ? '📄' :
             selectedDocument.content_type.includes('text') ? '📝' :
             selectedDocument.content_type.includes('video') ? '🎥' : '📎'}
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {selectedDocument.original_filename}
          </h1>
          <p className="text-gray-600">
            {selectedDocument.content_type} • {(selectedDocument.file_size / 1024).toFixed(1)} KB
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Uploaded: {new Date(selectedDocument.uploaded_at).toLocaleString()}
          </p>
        </div>

        {/* AI Decision Tree */}
        {selectedDocument.ai_workflow && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">AI Processing Decision Tree</h2>
            
            {/* Decision Flow */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex flex-col items-center max-w-4xl w-full">
                
                {/* Step 1: Ingestion Decision */}
                <div className="bg-blue-50 rounded-xl p-6 w-full mb-6">
                  <div className="text-center mb-4">
                    <div className="text-3xl mb-2">🤖</div>
                    <h3 className="text-lg font-semibold text-gray-800">Step 1: Ingestion Decision</h3>
                    <p className="text-sm text-gray-600">Gemini 2.5 Flash analyzes the document</p>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-2">Content Type Analysis:</div>
                    <div className="font-medium text-gray-800 italic">
                      "{selectedDocument.ai_workflow.reason}"
                    </div>
                  </div>
                </div>

                {/* Arrow Down */}
                <div className="text-2xl text-gray-400 mb-6">⬇️</div>

                {/* Step 2: Decision */}
                <div className="bg-purple-50 rounded-xl p-6 w-full mb-6">
                  <div className="text-center mb-4">
                    <div className="text-3xl mb-2">
                      {getWorkflowIcon(selectedDocument.ai_workflow.workflow_type)}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">Step 2: Processing Decision</h3>
                    <p className="text-sm text-gray-600">
                      Decision: {selectedDocument.ai_workflow.should_process ? 'PROCESS' : 'SKIP'}
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                      selectedDocument.ai_workflow.should_process 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {selectedDocument.ai_workflow.workflow_type.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Conditional Processing Step */}
                {selectedDocument.processing_results && (
                  <>
                    {/* Arrow Down */}
                    <div className="text-2xl text-gray-400 mb-6">⬇️</div>

                    {/* Step 3: Processing Results */}
                    <div className="bg-green-50 rounded-xl p-6 w-full">
                      <div className="text-center mb-4">
                        <div className="text-3xl mb-2">
                          {getProcessingIcon(selectedDocument.processing_results.processing_method || '')}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">Step 3: AI Processing Results</h3>
                        <p className="text-sm text-gray-600">
                          Method: {selectedDocument.processing_results.processing_method?.replace('_', ' ')}
                        </p>
                      </div>

                      {/* Processing Results Content */}
                      <div className="bg-white rounded-lg p-4">
                        {selectedDocument.processing_results.extracted_text && (
                          <div>
                            <div className="text-sm font-medium text-gray-700 mb-2">
                              📝 AI-Generated Summary:
                            </div>
                            <div className="text-gray-800 bg-gray-50 p-4 rounded-lg italic leading-relaxed">
                              "{selectedDocument.processing_results.extracted_text}"
                            </div>
                            {selectedDocument.processing_results.word_count && (
                              <div className="text-xs text-gray-500 mt-2">
                                Original document: {selectedDocument.processing_results.word_count} words
                              </div>
                            )}
                          </div>
                        )}

                        {selectedDocument.processing_results.image_description && (
                          <div>
                            <div className="text-sm font-medium text-gray-700 mb-2">
                              👁️ AI Vision Analysis:
                            </div>
                            <div className="text-gray-800 bg-gray-50 p-4 rounded-lg italic leading-relaxed">
                              "{selectedDocument.processing_results.image_description}"
                            </div>
                          </div>
                        )}

                        {selectedDocument.processing_results.error && (
                          <div className="bg-red-50 rounded-lg p-4">
                            <div className="text-sm font-medium text-red-700 mb-2">
                              ❌ Processing Error:
                            </div>
                            <div className="text-sm text-red-800">
                              {selectedDocument.processing_results.error}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {/* No Processing Results */}
                {!selectedDocument.processing_results && selectedDocument.ai_workflow.workflow_type === 'skip_processing' && (
                  <>
                    {/* Arrow Down */}
                    <div className="text-2xl text-gray-400 mb-6">⬇️</div>

                    {/* Step 3: Skipped */}
                    <div className="bg-gray-50 rounded-xl p-6 w-full">
                      <div className="text-center">
                        <div className="text-3xl mb-2">⏭️</div>
                        <h3 className="text-lg font-semibold text-gray-800">Step 3: Processing Skipped</h3>
                        <p className="text-sm text-gray-600 mt-2">
                          Document stored as-is without additional AI processing
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* File Actions */}
        <div className="text-center">
          <a
            href={selectedDocument.storage_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            📎 View Original File
          </a>
        </div>
      </div>
    </div>
  )
}