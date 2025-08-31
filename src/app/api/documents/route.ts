import { NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8000'

export async function GET() {
  try {
    const response = await fetch(`${BACKEND_URL}/documents/`)

    if (!response.ok) {
      throw new Error(`Backend responded with status: ${response.status}`)
    }

    const documents = await response.json()
    return NextResponse.json(documents)

  } catch (error) {
    console.error('Fetch documents error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch documents' },
      { status: 500 }
    )
  }
}