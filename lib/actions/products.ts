'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { upsertProduct, deleteProduct, readProductBySlug } from '@/lib/products'
import { PRODUCT_CATEGORIES, type ProductCategory } from '@/lib/constants'
import { isLocale, DEFAULT_LOCALE } from '@/lib/i18n/config'
import type { Product } from '@/types'

export type ProductFormState = {
  error?: string
}

async function requireAdmin(): Promise<void> {
  const session = await getSession()
  if (!session || session.user.role !== 'admin') {
    throw new Error('forbidden')
  }
}

function isCategory(value: string): value is ProductCategory {
  return (PRODUCT_CATEGORIES as readonly string[]).includes(value)
}

function parseProductForm(formData: FormData, defaults?: Partial<Product>): Product {
  const slug = String(formData.get('slug') ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
  const nameId = String(formData.get('nameId') ?? '').trim()
  const nameEn = String(formData.get('nameEn') ?? '').trim()
  const descriptionId = String(formData.get('descriptionId') ?? '').trim()
  const descriptionEn = String(formData.get('descriptionEn') ?? '').trim()
  const category = String(formData.get('category') ?? 'tops')
  const price = Number(formData.get('price') ?? 0)
  const sizes = String(formData.get('sizes') ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  const images = String(formData.get('images') ?? '')
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean)
  const featured = formData.get('featured') === 'on'

  const materialsId = String(formData.get('materialsId') ?? '').trim()
  const materialsEn = String(formData.get('materialsEn') ?? '').trim()
  const careId = String(formData.get('careId') ?? '').trim()
  const careEn = String(formData.get('careEn') ?? '').trim()
  const shippingId = String(formData.get('shippingId') ?? '').trim()
  const shippingEn = String(formData.get('shippingEn') ?? '').trim()

  if (
    !slug ||
    !nameId ||
    !nameEn ||
    sizes.length === 0 ||
    images.length === 0 ||
    !isCategory(category)
  ) {
    throw new Error('invalid')
  }

  return {
    slug,
    name: { id: nameId, en: nameEn },
    description: { id: descriptionId, en: descriptionEn },
    category,
    price,
    sizes,
    images,
    featured,
    materials: materialsId || materialsEn ? { id: materialsId, en: materialsEn } : undefined,
    care: careId || careEn ? { id: careId, en: careEn } : undefined,
    shipping: shippingId || shippingEn ? { id: shippingId, en: shippingEn } : undefined,
    createdAt: defaults?.createdAt ?? new Date().toISOString(),
  }
}

export async function createProductAction(
  _prev: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin()
  try {
    const parsed = parseProductForm(formData)
    await upsertProduct(parsed)
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'invalid' }
  }
  const localeRaw = String(formData.get('locale') ?? DEFAULT_LOCALE)
  const locale = isLocale(localeRaw) ? localeRaw : DEFAULT_LOCALE
  revalidatePath(`/${locale}/admin/products`)
  revalidatePath(`/${locale}/collection`)
  redirect(`/${locale}/admin/products`)
}

export async function updateProductAction(
  _prev: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdmin()
  const originalSlug = String(formData.get('originalSlug') ?? '')
  let slug: string
  try {
    const existing = await readProductBySlug(originalSlug)
    const parsed = parseProductForm(formData, existing ?? undefined)
    slug = parsed.slug
    if (existing && existing.slug !== parsed.slug) {
      await deleteProduct(existing.slug)
    }
    await upsertProduct(parsed)
  } catch (err) {
    return { error: err instanceof Error ? err.message : 'invalid' }
  }
  const localeRaw = String(formData.get('locale') ?? DEFAULT_LOCALE)
  const locale = isLocale(localeRaw) ? localeRaw : DEFAULT_LOCALE
  revalidatePath(`/${locale}/admin/products`)
  revalidatePath(`/${locale}/collection`)
  revalidatePath(`/${locale}/collection/${slug}`)
  redirect(`/${locale}/admin/products`)
}

export async function deleteProductAction(formData: FormData): Promise<void> {
  await requireAdmin()
  const slug = String(formData.get('slug') ?? '')
  if (!slug) return
  await deleteProduct(slug)
  const localeRaw = String(formData.get('locale') ?? DEFAULT_LOCALE)
  const locale = isLocale(localeRaw) ? localeRaw : DEFAULT_LOCALE
  revalidatePath(`/${locale}/admin/products`)
  revalidatePath(`/${locale}/collection`)
}
