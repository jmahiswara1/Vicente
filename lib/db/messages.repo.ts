import { getDb } from './client'
import { ensureDatabase } from './migrate'
import { contactMessages } from './schema'
import { eq, desc } from 'drizzle-orm'
import { randomUUID } from 'node:crypto'
import type { ContactMessage } from '@/types'

export type { ContactMessage }

export async function createContactMessage(input: {
  name: string
  email: string
  message: string
}): Promise<ContactMessage> {
  await ensureDatabase()
  const db = getDb()
  const id = `msg-${randomUUID().slice(0, 8)}`
  const now = new Date().toISOString()
  db.insert(contactMessages)
    .values({
      id,
      createdAt: now,
      name: input.name,
      email: input.email,
      message: input.message,
    })
    .run()
  return {
    id,
    createdAt: now,
    name: input.name,
    email: input.email,
    message: input.message,
    read: false,
  }
}

export async function readAllContactMessages(): Promise<ContactMessage[]> {
  await ensureDatabase()
  const db = getDb()
  const rows = db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).all()
  return rows.map((r) => ({
    id: r.id,
    createdAt: r.createdAt,
    name: r.name,
    email: r.email,
    message: r.message,
    read: r.read,
  }))
}

export async function markMessageRead(id: string): Promise<void> {
  await ensureDatabase()
  const db = getDb()
  db.update(contactMessages).set({ read: true }).where(eq(contactMessages.id, id)).run()
}
