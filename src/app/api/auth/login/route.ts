import { NextRequest, NextResponse } from 'next/server'

const MOCK_USER = { name: 'John Doe', email: 'user@example.com' }
const MOCK_TOKEN = 'mock-token-123'

export async function POST(request: NextRequest) {
  const { email, password } = await request.json()

  if (!email || !password) {
    return NextResponse.json({ message: 'Email and password are required' }, { status: 400 })
  }

  if (email !== MOCK_USER.email || password !== 'password123') {
    return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 })
  }

  return NextResponse.json({ token: MOCK_TOKEN, user: MOCK_USER })
}