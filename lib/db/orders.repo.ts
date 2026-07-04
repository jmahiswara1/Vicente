import { getDb } from './client'
import { ensureDatabase } from './migrate'
import { orders, orderItems } from './schema'
import { eq, desc } from 'drizzle-orm'
import type { Order, CartItem } from '@/types'
import type { Locale } from '@/lib/i18n/config'

type OrderStatus = 'placed' | 'processing' | 'shipped' | 'delivered'

type LocalizedString = Record<Locale, string>

type StatusHistoryEntry = {
  status: OrderStatus
  at: string
}

function rowToOrder(
  row: typeof orders.$inferSelect,
  items: (typeof orderItems.$inferSelect)[],
): Order {
  return {
    id: row.id,
    createdAt: row.createdAt,
    items: items.map((it) => ({
      slug: it.productSlug,
      size: it.size,
      qty: it.qty,
      snapshot: {
        name: JSON.parse(it.productName) as LocalizedString,
        price: it.unitPrice,
        image: it.image,
      },
    })),
    total: row.total,
    shipping: {
      fullName: row.shippingFullName,
      email: row.shippingEmail,
      phone: row.shippingPhone,
      address: row.shippingAddress,
      city: row.shippingCity,
      postalCode: row.shippingPostalCode,
      notes: row.notes ?? undefined,
    },
    status: row.status as OrderStatus,
  }
}

export async function createOrder(input: {
  id: string
  email: string
  userId?: string
  items: CartItem[]
  subtotal: number
  shipping: {
    fullName: string
    email: string
    phone: string
    address: string
    city: string
    postalCode: string
    notes?: string
  }
}): Promise<Order> {
  await ensureDatabase()
  const db = getDb()
  const now = new Date().toISOString()
  const history: StatusHistoryEntry[] = [{ status: 'placed', at: now }]

  db.insert(orders)
    .values({
      id: input.id,
      createdAt: now,
      userId: input.userId ?? null,
      email: input.email,
      status: 'placed',
      subtotal: input.subtotal,
      shippingCost: 0,
      total: input.subtotal,
      shippingFullName: input.shipping.fullName,
      shippingEmail: input.shipping.email,
      shippingPhone: input.shipping.phone,
      shippingAddress: input.shipping.address,
      shippingCity: input.shipping.city,
      shippingPostalCode: input.shipping.postalCode,
      notes: input.shipping.notes ?? null,
      statusHistory: JSON.stringify(history),
    })
    .run()

  for (const item of input.items) {
    db.insert(orderItems)
      .values({
        id: `${input.id}-${item.slug}-${item.size}`,
        orderId: input.id,
        productSlug: item.slug,
        productName: JSON.stringify(item.snapshot.name),
        size: item.size,
        qty: item.qty,
        unitPrice: item.snapshot.price,
        image: item.snapshot.image,
      })
      .run()
  }

  return {
    id: input.id,
    createdAt: now,
    items: input.items,
    total: input.subtotal,
    shipping: input.shipping,
    status: 'placed',
  }
}

export async function readOrderById(orderId: string): Promise<Order | null> {
  await ensureDatabase()
  const db = getDb()
  const row = db.select().from(orders).where(eq(orders.id, orderId)).get()
  if (!row) return null
  const items = db.select().from(orderItems).where(eq(orderItems.orderId, orderId)).all()
  return rowToOrder(row, items)
}

export async function readOrdersByEmail(email: string): Promise<Order[]> {
  await ensureDatabase()
  const db = getDb()
  const rows = db
    .select()
    .from(orders)
    .where(eq(orders.email, email.toLowerCase()))
    .orderBy(desc(orders.createdAt))
    .all()
  return Promise.all(
    rows.map(async (row) => {
      const items = db.select().from(orderItems).where(eq(orderItems.orderId, row.id)).all()
      return rowToOrder(row, items)
    }),
  )
}

export async function readAllOrders(): Promise<Order[]> {
  await ensureDatabase()
  const db = getDb()
  const rows = db.select().from(orders).orderBy(desc(orders.createdAt)).all()
  return rows.map((row) => {
    const items = db.select().from(orderItems).where(eq(orderItems.orderId, row.id)).all()
    return rowToOrder(row, items)
  })
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<boolean> {
  await ensureDatabase()
  const db = getDb()
  const now = new Date().toISOString()
  const existing = db.select().from(orders).where(eq(orders.id, orderId)).get()
  if (!existing) return false

  const history: StatusHistoryEntry[] = existing.statusHistory
    ? (JSON.parse(existing.statusHistory) as StatusHistoryEntry[])
    : []
  history.push({ status, at: now })

  db.update(orders)
    .set({ status, statusHistory: JSON.stringify(history) })
    .where(eq(orders.id, orderId))
    .run()
  return true
}
