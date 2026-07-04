import type { BetterSQLite3Database } from 'drizzle-orm/better-sqlite3'
import { count } from 'drizzle-orm'
import { products, users } from './schema'
import type * as schema from './schema'
import { SEED_PRODUCTS } from '@/data/products.seed'
import { MOCK_USERS } from '@/data/users'
import { hashSync } from '@node-rs/argon2'

export async function seedDatabase(db: BetterSQLite3Database<typeof schema>) {
  const productCount = db.select({ n: count() }).from(products).get()
  if (productCount && productCount.n > 0) return

  const now = new Date().toISOString()
  const productRows = SEED_PRODUCTS.map((p) => ({
    slug: p.slug,
    name: JSON.stringify(p.name),
    description: JSON.stringify(p.description),
    category: p.category,
    price: p.price,
    sizes: JSON.stringify(p.sizes),
    images: JSON.stringify(p.images),
    featured: p.featured,
    createdAt: p.createdAt,
    updatedAt: now,
  }))

  for (const row of productRows) {
    db.insert(products).values(row).run()
  }

  const userCount = db.select({ n: count() }).from(users).get()
  if (userCount && userCount.n > 0) return

  const userRows = MOCK_USERS.map((u) => ({
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role,
    passwordHash: hashSync(u.password),
    createdAt: now,
    updatedAt: now,
  }))

  for (const row of userRows) {
    db.insert(users).values(row).run()
  }
}
