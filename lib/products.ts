import { promises as fs } from 'node:fs'
import path from 'node:path'
import type { Product } from '@/types'
import { SEED_PRODUCTS } from '@/data/products.seed'

const DATA_FILE = path.join(process.cwd(), 'data', 'products.json')

async function ensureFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE)
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify(SEED_PRODUCTS, null, 2), 'utf-8')
  }
}

export async function readAllProducts(): Promise<Product[]> {
  await ensureFile()
  const raw = await fs.readFile(DATA_FILE, 'utf-8')
  return JSON.parse(raw) as Product[]
}

export async function readProductBySlug(slug: string): Promise<Product | null> {
  const all = await readAllProducts()
  return all.find((p) => p.slug === slug) ?? null
}

export async function writeProducts(products: Product[]): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), 'utf-8')
}

export async function upsertProduct(product: Product): Promise<Product> {
  const all = await readAllProducts()
  const idx = all.findIndex((p) => p.slug === product.slug)
  if (idx === -1) {
    all.push(product)
  } else {
    all[idx] = product
  }
  await writeProducts(all)
  return product
}

export async function deleteProduct(slug: string): Promise<boolean> {
  const all = await readAllProducts()
  const next = all.filter((p) => p.slug !== slug)
  if (next.length === all.length) return false
  await writeProducts(next)
  return true
}
