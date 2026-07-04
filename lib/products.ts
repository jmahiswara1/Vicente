import type { Product } from '@/types'
import {
  readAllProducts as repoReadAll,
  readProductBySlug as repoReadBySlug,
  upsertProduct as repoUpsert,
  deleteProduct as repoDelete,
} from '@/lib/db/products.repo'

export async function readAllProducts(): Promise<Product[]> {
  return repoReadAll()
}

export async function readProductBySlug(slug: string): Promise<Product | null> {
  return repoReadBySlug(slug)
}

export async function upsertProduct(product: Product): Promise<Product> {
  return repoUpsert(product)
}

export async function deleteProduct(slug: string): Promise<boolean> {
  return repoDelete(slug)
}
