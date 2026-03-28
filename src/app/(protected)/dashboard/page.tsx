'use client'

import { useQuery } from '@tanstack/react-query'
import { getCurrentUser, getProducts } from '@/lib/queries/authQueries'
import { useMemo } from 'react'

export default function DashboardPage() {
  const { data: user } = useQuery({ 
    queryKey: ['me'], 
    queryFn: getCurrentUser 
  })

  const { 
    data: products, 
    isLoading, 
    isError, 
    error 
  } = useQuery({ 
    queryKey: ['products'], 
    queryFn: getProducts 
  })

  const stats = useMemo(() => {
    if (!products?.length) return { total: 0, avgPrice: 0, categories: 0 }
    const total = products.length
    const avgPrice = products.reduce((acc, curr) => acc + curr.price, 0) / total
    const categories = new Set(products.map(p => p.category)).size
    return { total, avgPrice: avgPrice.toFixed(2), categories }
  }, [products])

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      
      {/* NEW: Promotional Product Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 shadow-xl border border-slate-800 flex flex-col md:flex-row items-center">
        {/* Dekorasi Background Cahaya */}
        <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
        </div>

        {/* Konten Teks Promo */}
        <div className="relative z-10 p-8 md:p-12 flex-1 w-full">
          <span className="inline-block py-1.5 px-4 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold tracking-widest uppercase mb-5 border border-blue-500/20">
            Limited Time Offer
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Mid-Year <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Mega Sale</span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg mb-8 max-w-md leading-relaxed">
            Upgrade your lifestyle with our premium catalog. Get up to 40% off on electronics, clothing, and jewelry.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-colors shadow-lg shadow-blue-600/30 transform hover:-translate-y-0.5">
              Shop Collection
            </button>
            <div className="px-5 py-3.5 bg-white/5 border border-white/10 rounded-xl text-slate-300 font-mono text-sm flex items-center gap-2">
              <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              Code: <span className="text-white font-bold tracking-wider">SALE40</span>
            </div>
          </div>
        </div>

        {/* Grafis Visual Sebelah Kanan (Sembunyi di Mobile) */}
        <div className="relative z-10 hidden md:flex w-1/3 justify-center items-center p-8 lg:p-12">
          <div className="relative w-48 h-48 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-3xl shadow-2xl rotate-12 transform hover:rotate-0 transition-transform duration-500 flex items-center justify-center border-4 border-slate-800/50 backdrop-blur-sm group cursor-pointer">
            {/* Ikon Tas Belanja */}
            <svg className="w-20 h-20 text-white opacity-90 group-hover:scale-110 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {/* Badge Diskon Melayang */}
            <div className="absolute -top-4 -right-4 bg-pink-500 text-white text-sm font-black px-4 py-2 rounded-full shadow-lg transform -rotate-12 border-4 border-slate-900 animate-bounce">
              -40%
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section: Welcome & Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 relative overflow-hidden bg-slate-900 rounded-3xl p-8 shadow-2xl flex flex-col justify-center border border-slate-800">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 opacity-20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-blue-300 text-xs font-semibold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
              Live Workspace
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2 flex items-center gap-3">
              Welcome back, 
              {user?.name ? (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">{user.name}</span>
              ) : (
                <div className="h-8 w-32 bg-slate-700/50 rounded-lg animate-pulse"></div>
              )}
            </h1>
            <p className="text-slate-400 max-w-lg leading-relaxed">
              Your authentication flow is working perfectly. Here is your real-time product inventory fetched from the external API.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex-1 flex flex-col justify-center">
            <p className="text-sm font-medium text-slate-500 mb-2">Total Inventory</p>
            <div className="flex items-baseline gap-2">
              {isLoading ? (
                <div className="h-10 w-16 bg-slate-100 rounded-xl animate-pulse"></div>
              ) : (
                <h3 className="text-4xl font-black text-slate-900">{stats.total}</h3>
              )}
              <span className="text-sm font-medium text-slate-400">items</span>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex-1 flex flex-col justify-center">
            <p className="text-sm font-medium text-slate-500 mb-2">Avg. Value</p>
            <div className="flex items-baseline gap-2">
              {isLoading ? (
                <div className="h-10 w-24 bg-slate-100 rounded-xl animate-pulse"></div>
              ) : (
                <h3 className="text-4xl font-black text-slate-900">${stats.avgPrice}</h3>
              )}
              <span className="text-sm font-medium text-slate-400">/ item</span>
            </div>
          </div>
        </div>
      </div>

      {/* Catalog Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h2 className="text-xl font-bold text-slate-900">Product Catalog</h2>
          {isLoading ? (
            <div className="h-6 w-24 bg-slate-200 rounded-full animate-pulse"></div>
          ) : !isError && products && products.length > 0 && (
            <span className="px-3 py-1 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded-full shadow-sm">
              {stats.categories} Categories
            </span>
          )}
        </div>

        <div className="p-8 bg-slate-50/30">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex flex-col items-center h-full bg-white rounded-2xl border border-slate-100 p-8 shadow-sm text-center">
                  <div className="w-32 h-32 bg-slate-100 rounded-full mb-8 animate-pulse flex items-center justify-center border-4 border-slate-50 shadow-inner flex-shrink-0">
                    <svg className="w-12 h-12 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="w-full flex flex-col items-center gap-3">
                    <div className="h-5 w-20 bg-slate-100 rounded-full animate-pulse"></div>
                    <div className="h-4 w-full bg-slate-200 rounded-full animate-pulse"></div>
                    <div className="h-4 w-3/4 bg-slate-200 rounded-full animate-pulse"></div>
                    <div className="mt-5 pt-5 border-t border-slate-100 w-full flex justify-center">
                      <div className="h-7 w-24 bg-slate-200 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mb-4 rotate-3">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Failed to sync catalog</h3>
              <p className="text-slate-500 mt-2 max-w-sm">{error.message}</p>
            </div>
          ) : products?.length === 0 ? (
            <div className="py-20 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mb-4 -rotate-3">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Inventory is empty</h3>
              <p className="text-slate-500 mt-2">No products are currently available in the database.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products?.map((product) => (
                <div key={product.id} className="group relative flex flex-col h-full bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:border-indigo-200 hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                  <div className="w-full aspect-square mb-6 relative overflow-hidden flex items-center justify-center bg-white rounded-xl">
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="object-contain max-h-full transition-transform duration-500 group-hover:scale-110 mix-blend-multiply"
                    />
                    <div className="absolute inset-0 bg-slate-900/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                      <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-xs font-bold px-4 py-2 rounded-full shadow-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        View Details
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex-grow flex flex-col">
                    <div className="mb-3">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded-md">
                        {product.category}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-700 leading-snug line-clamp-2 group-hover:text-indigo-600 transition-colors mb-4">
                      {product.title}
                    </h3>
                    
                    <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                      <span className="text-lg font-black text-slate-900">
                        ${product.price.toFixed(2)}
                      </span>
                      <button className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}