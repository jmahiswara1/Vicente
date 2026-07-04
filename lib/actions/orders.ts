'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { createOrder, updateOrderStatus } from '@/lib/db/orders.repo'
import { isLocale, DEFAULT_LOCALE } from '@/lib/i18n/config'
import type { CartItem } from '@/types'

export type CheckoutState = {
  error?: string
  orderId?: string
}

export async function createOrderAction(
  _prev: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  const localeRaw = String(formData.get('locale') ?? DEFAULT_LOCALE)
  const locale = isLocale(localeRaw) ? localeRaw : DEFAULT_LOCALE

  const fullName = String(formData.get('fullName') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()
  const address = String(formData.get('address') ?? '').trim()
  const city = String(formData.get('city') ?? '').trim()
  const postalCode = String(formData.get('postalCode') ?? '').trim()
  const notes = String(formData.get('notes') ?? '').trim()

  if (!fullName || !email || !phone || !address || !city || !postalCode) {
    return { error: 'required' }
  }

  let items: CartItem[]
  try {
    const raw = String(formData.get('items') ?? '[]')
    items = JSON.parse(raw) as CartItem[]
  } catch {
    return { error: 'invalid' }
  }

  if (items.length === 0) {
    return { error: 'empty' }
  }

  const subtotal = items.reduce((sum, it) => sum + it.snapshot.price * it.qty, 0)
  const now = new Date()
  const orderId = `VCT-${now.getTime().toString(36).toUpperCase()}`

  const session = await getSession()

  await createOrder({
    id: orderId,
    email,
    userId: session?.user.id,
    items,
    subtotal,
    shipping: { fullName, email, phone, address, city, postalCode, notes },
  })

  redirect(`/${locale}/checkout/success?id=${orderId}`)
}

export async function updateOrderStatusAction(formData: FormData): Promise<void> {
  const session = await getSession()
  if (!session || session.user.role !== 'admin') {
    throw new Error('forbidden')
  }

  const orderId = String(formData.get('orderId') ?? '')
  const status = String(formData.get('status') ?? '')
  const localeRaw = String(formData.get('locale') ?? DEFAULT_LOCALE)
  const locale = isLocale(localeRaw) ? localeRaw : DEFAULT_LOCALE

  if (!orderId || !status) return

  const validStatuses = ['placed', 'processing', 'shipped', 'delivered'] as const
  if (!(validStatuses as readonly string[]).includes(status)) return

  await updateOrderStatus(orderId, status as (typeof validStatuses)[number])

  revalidatePath(`/${locale}/admin/orders`)
  revalidatePath(`/${locale}/admin/orders/${orderId}`)
  revalidatePath(`/${locale}/account/orders`)
  revalidatePath(`/${locale}/account/orders/${orderId}`)
}
