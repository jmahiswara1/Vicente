export const SITE = {
  name: 'Vicente',
  domain: 'vicente.id',
  email: 'hello@vicente.id',
  instagram: '@vicente.studio',
} as const

export const FREE_SHIPPING_THRESHOLD = 1_500_000

export const CART_STORAGE_KEY = 'vicente-cart-v1'
export const ORDERS_STORAGE_KEY = 'vicente-orders-v1'

export const PRODUCT_CATEGORIES = [
  'outerwear',
  'tops',
  'dresses',
  'bottoms',
  'accessories',
] as const

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number]
