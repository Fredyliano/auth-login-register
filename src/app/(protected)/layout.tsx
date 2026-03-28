'use client'

import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import Cookies from 'js-cookie'
import { useAuthStore } from '@/store/useAuthStore'

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const clearToken = useAuthStore((state) => state.clearToken)

  const handleLogout = () => {
    // Sesuai requirement: hapus cookie, bersihkan zustand, redirect
    Cookies.remove('access_token')
    clearToken()
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex space-x-8">
              <div className="flex items-center flex-shrink-0">
                <span className="text-xl font-bold text-blue-600">AuthStarter</span>
              </div>
              <Link 
                href="/dashboard" 
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                  pathname === '/dashboard' 
                    ? 'border-blue-500 text-slate-900' 
                    : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                }`}
              >
                Dashboard
              </Link>
              <Link 
                href="/profile" 
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                  pathname === '/profile' 
                    ? 'border-blue-500 text-slate-900' 
                    : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                }`}
              >
                Profile
              </Link>
            </div>
            <div className="flex items-center">
              <button 
                onClick={handleLogout} 
                className="text-sm font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  )
}