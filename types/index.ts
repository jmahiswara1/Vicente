import type { Locale } from '@/lib/i18n/config'
import type { ProductCategory } from '@/lib/constants'

export type LocalizedString = Record<Locale, string>

export type Product = {
  slug: string
  name: LocalizedString
  description: LocalizedString
  category: ProductCategory
  price: number
  sizes: string[]
  images: string[]
  featured: boolean
  materials?: LocalizedString
  care?: LocalizedString
  shipping?: LocalizedString
  createdAt: string
}

export type CartItem = {
  slug: string
  size: string
  qty: number
  snapshot: {
    name: LocalizedString
    price: number
    image: string
  }
}

export type UserRole = 'admin' | 'user'

export type User = {
  id: string
  email: string
  name: string
  role: UserRole
}

export type Order = {
  id: string
  createdAt: string
  items: CartItem[]
  total: number
  shipping: {
    fullName: string
    email: string
    phone: string
    address: string
    city: string
    postalCode: string
    notes?: string
  }
  status: 'placed' | 'processing' | 'shipped' | 'delivered'
}

export type ContactMessage = {
  id: string
  createdAt: string
  name: string
  email: string
  message: string
  read: boolean
}
