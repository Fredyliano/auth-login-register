import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const { name, email, password } = await request.json()

  if (!name || !email || !password) {
    return NextResponse.json({ message: 'All fields are required' }, { status: 400 })
  }

  // Di aplikasi nyata, kamu akan menyimpan user ke database di sini.
  return NextResponse.json({ message: 'Registration successful' }, { status: 201 })
}