import { NextRequest, NextResponse } from 'next/server'

const MOCK_TOKEN = 'mock-token-123'
const MOCK_USER = { name: 'John Doe', email: 'user@example.com' }

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('Authorization')

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json({ message: 'Missing or malformed token' }, { status: 401 })
  }

  const token = authHeader.replace('Bearer ', '')

  if (token !== MOCK_TOKEN) {
    return NextResponse.json({ message: 'Invalid or expired token' }, { status: 401 })
  }

  return NextResponse.json(MOCK_USER)
}