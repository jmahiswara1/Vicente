import { getDb } from './client'
import { ensureDatabase } from './migrate'
import { newsletterSubscribers } from './schema'
import { eq } from 'drizzle-orm'
import { randomUUID } from 'node:crypto'

export async function subscribeNewsletter(email: string): Promise<'created' | 'exists'> {
  await ensureDatabase()
  const db = getDb()
  const existing = db
    .select()
    .from(newsletterSubscribers)
    .where(eq(newsletterSubscribers.email, email.toLowerCase()))
    .get()
  if (existing) return 'exists'
  db.insert(newsletterSubscribers)
    .values({
      id: `nl-${randomUUID().slice(0, 8)}`,
      email: email.toLowerCase(),
      createdAt: new Date().toISOString(),
    })
    .run()
  return 'created'
}

export async function readAllSubscribers(): Promise<
  { id: string; email: string; createdAt: string }[]
> {
  await ensureDatabase()
  const db = getDb()
  return db.select().from(newsletterSubscribers).all()
}
