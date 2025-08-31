import DocumentUpload from '@/components/DocumentUpload'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            AutoDB Client
          </h1>
          <p className="text-gray-600">
            Upload and manage your documents with ease
          </p>
        </div>
        
        <DocumentUpload />
      </div>
    </div>
  )
}
