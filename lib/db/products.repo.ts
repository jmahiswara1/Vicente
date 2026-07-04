import { getDb } from './client'
import { ensureDatabase } from './migrate'
import { products } from './schema'
import { eq, asc } from 'drizzle-orm'
import type { Product } from '@/types'
import type { Locale } from '@/lib/i18n/config'

function rowToProduct(row: typeof products.$inferSelect): Product {
  return {
    slug: row.slug,
    name: JSON.parse(row.name) as Record<Locale, string>,
    description: JSON.parse(row.description) as Record<Locale, string>,
    category: row.category,
    price: row.price,
    sizes: JSON.parse(row.sizes) as string[],
    images: JSON.parse(row.images) as string[],
    featured: row.featured,
    materials: row.materials ? (JSON.parse(row.materials) as Record<Locale, string>) : undefined,
    care: row.care ? (JSON.parse(row.care) as Record<Locale, string>) : undefined,
    shipping: row.shipping ? (JSON.parse(row.shipping) as Record<Locale, string>) : undefined,
    createdAt: row.createdAt,
  }
}

export async function readAllProducts(): Promise<Product[]> {
  await ensureDatabase()
  const db = getDb()
  const rows = db.select().from(products).orderBy(asc(products.createdAt)).all()
  return rows.map(rowToProduct)
}

export async function readProductBySlug(slug: string): Promise<Product | null> {
  await ensureDatabase()
  const db = getDb()
  const row = db.select().from(products).where(eq(products.slug, slug)).get()
  return row ? rowToProduct(row) : null
}

export async function upsertProduct(product: Product): Promise<Product> {
  await ensureDatabase()
  const db = getDb()
  const now = new Date().toISOString()
  const values = {
    slug: product.slug,
    name: JSON.stringify(product.name),
    description: JSON.stringify(product.description),
    category: product.category,
    price: product.price,
    sizes: JSON.stringify(product.sizes),
    images: JSON.stringify(product.images),
    featured: product.featured,
    materials: product.materials ? JSON.stringify(product.materials) : null,
    care: product.care ? JSON.stringify(product.care) : null,
    shipping: product.shipping ? JSON.stringify(product.shipping) : null,
    createdAt: product.createdAt,
    updatedAt: now,
  }
  db.insert(products)
    .values(values)
    .onConflictDoUpdate({
      target: products.slug,
      set: {
        name: values.name,
        description: values.description,
        category: values.category,
        price: values.price,
        sizes: values.sizes,
        images: values.images,
        featured: values.featured,
        materials: values.materials,
        care: values.care,
        shipping: values.shipping,
        updatedAt: values.updatedAt,
      },
    })
    .run()
  return product
}

export async function deleteProduct(slug: string): Promise<boolean> {
  await ensureDatabase()
  const db = getDb()
  const existing = db.select().from(products).where(eq(products.slug, slug)).get()
  if (!existing) return false
  db.delete(products).where(eq(products.slug, slug)).run()
  return true
}
