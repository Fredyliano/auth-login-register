import { apiClient } from '@/lib/axios'

export interface User {
  name: string
  email: string
}

export interface LoginResponse {
  token: string
  user: User
}

export interface Product {
  id: number
  title: string
  price: number
  category: string
  image: string
}

// Mengambil data user yang sedang login
export const getCurrentUser = async (): Promise<User> => {
  const response = await apiClient.get('/auth/me')
  return response.data
}

// Mengirim kredensial login
export const loginUser = async (credentials: {
  email: string
  password: string
}): Promise<LoginResponse> => {
  const response = await apiClient.post('/auth/login', credentials)
  return response.data
}

// Mengirim data registrasi
export const registerUser = async (data: {
  name: string
  email: string
  password: string
}): Promise<{ message: string }> => {
  const response = await apiClient.post('/auth/register', data)
  return response.data
}

// Mengambil data produk dari API eksternal (tanpa baseURL /api)
export const getProducts = async (): Promise<Product[]> => {
  const response = await apiClient.get('https://fakestoreapi.com/products', {
    baseURL: '', // menimpa baseURL '/api' khusus untuk panggilan ini
  })
  return response.data
}