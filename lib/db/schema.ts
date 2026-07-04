import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'
import type { ProductCategory } from '@/lib/constants'
import type { UserRole } from '@/types'

export const products = sqliteTable('products', {
  slug: text('slug').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  category: text('category').notNull().$type<ProductCategory>(),
  price: integer('price').notNull(),
  sizes: text('sizes').notNull(),
  images: text('images').notNull(),
  featured: integer('featured', { mode: 'boolean' }).notNull().default(false),
  materials: text('materials'),
  care: text('care'),
  shipping: text('shipping'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
})

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  role: text('role').notNull().$type<UserRole>(),
  passwordHash: text('password_hash').notNull(),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
})

export const orders = sqliteTable('orders', {
  id: text('id').primaryKey(),
  createdAt: text('created_at').notNull(),
  userId: text('user_id'),
  email: text('email').notNull(),
  status: text('status')
    .notNull()
    .$type<'placed' | 'processing' | 'shipped' | 'delivered'>()
    .default('placed'),
  subtotal: integer('subtotal').notNull(),
  shippingCost: integer('shipping_cost').notNull().default(0),
  total: integer('total').notNull(),
  shippingFullName: text('shipping_full_name').notNull(),
  shippingEmail: text('shipping_email').notNull(),
  shippingPhone: text('shipping_phone').notNull(),
  shippingAddress: text('shipping_address').notNull(),
  shippingCity: text('shipping_city').notNull(),
  shippingPostalCode: text('shipping_postal_code').notNull(),
  notes: text('notes'),
  statusHistory: text('status_history'),
})

export const orderItems = sqliteTable('order_items', {
  id: text('id').primaryKey(),
  orderId: text('order_id').notNull(),
  productSlug: text('product_slug').notNull(),
  productName: text('product_name').notNull(),
  size: text('size').notNull(),
  qty: integer('qty').notNull(),
  unitPrice: integer('unit_price').notNull(),
  image: text('image').notNull(),
})

export const contactMessages = sqliteTable('contact_messages', {
  id: text('id').primaryKey(),
  createdAt: text('created_at').notNull(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  message: text('message').notNull(),
  read: integer('read', { mode: 'boolean' }).notNull().default(false),
})

export const newsletterSubscribers = sqliteTable('newsletter_subscribers', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  createdAt: text('created_at').notNull(),
})
