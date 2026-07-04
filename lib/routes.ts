import type { Locale } from '@/lib/i18n/config'

export const ROUTES = {
  home: '/',
  collection: '/collection',
  product: (slug: string) => `/collection/${slug}`,
  about: '/about',
  contact: '/contact',
  cart: '/cart',
  checkout: '/checkout',
  checkoutSuccess: '/checkout/success',
  login: '/login',
  register: '/register',
  account: '/account',
  accountOrders: '/account/orders',
  accountOrderDetail: (id: string) => `/account/orders/${id}`,
  admin: '/admin',
  adminProducts: '/admin/products',
  adminProductNew: '/admin/products/new',
  adminProductEdit: (slug: string) => `/admin/products/${slug}`,
  adminOrders: '/admin/orders',
  adminOrderDetail: (id: string) => `/admin/orders/${id}`,
  adminMessages: '/admin/messages',
} as const

export function localizedHref(locale: Locale, path: string): string {
  return `/${locale}${path === '/' ? '' : path}`
}
