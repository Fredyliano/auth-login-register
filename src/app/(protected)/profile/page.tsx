'use client'

import { useQuery } from '@tanstack/react-query'
import { getCurrentUser } from '@/lib/queries/authQueries'

export default function ProfilePage() {
  // Query ini tidak akan memicu loading jika data sudah ada di cache dari Dashboard
  const { data: user, isLoading } = useQuery({ 
    queryKey: ['me'], 
    queryFn: getCurrentUser 
  })

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500 pb-12">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">User Profile</h1>
        <p className="text-slate-500 mt-2">Manage your account settings and preferences.</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Cover Photo Area */}
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
          <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        </div>
        
        <div className="px-8 pb-8">
          {/* Avatar & Action Button */}
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <div className="w-24 h-24 bg-white rounded-full p-1.5 shadow-lg border border-slate-100">
              <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center text-blue-600 text-3xl font-bold shadow-inner">
                {isLoading ? (
                  <div className="w-full h-full bg-slate-200 rounded-full animate-pulse"></div>
                ) : (
                  // Mengambil huruf pertama dari nama untuk inisial
                  user?.name?.charAt(0) || 'U'
                )}
              </div>
            </div>
            <button className="px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 text-sm font-bold rounded-xl border border-slate-200 transition-colors shadow-sm">
              Edit Profile
            </button>
          </div>

          {/* User Info Section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {isLoading ? <div className="h-8 w-48 bg-slate-200 rounded-lg animate-pulse"></div> : user?.name}
              </h2>
              <p className="text-slate-500 font-medium flex items-center gap-2 mt-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {isLoading ? <span className="h-5 w-40 bg-slate-200 rounded animate-pulse inline-block"></span> : user?.email}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-100">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5">Account Role</p>
                <p className="text-slate-900 font-bold">Administrator</p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5">Account Status</p>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  <p className="text-slate-900 font-bold">Active & Verified</p>
                </div>
              </div>
            </div>

            {/* TanStack Query Educational Box */}
            <div className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-6 flex gap-4 items-start">
              <div className="p-2.5 bg-white rounded-xl shadow-sm text-blue-600 shrink-0 border border-blue-100">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">TanStack Query Magic ✨</h4>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Notice how fast this page loaded? Because we used the exact same <code>['me']</code> query key, TanStack Query served your user data instantly from the cache. Zero extra network requests!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}