import { getDb } from './client'
import { ensureDatabase } from './migrate'
import { users } from './schema'
import { eq } from 'drizzle-orm'
import { hashSync, verifySync } from '@node-rs/argon2'
import type { User, UserRole } from '@/types'

function rowToUser(row: typeof users.$inferSelect): User {
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    role: row.role as UserRole,
  }
}

export async function findUserByEmail(email: string): Promise<User | null> {
  await ensureDatabase()
  const db = getDb()
  const row = db.select().from(users).where(eq(users.email, email.toLowerCase())).get()
  return row ? rowToUser(row) : null
}

export async function findUserById(id: string): Promise<User | null> {
  await ensureDatabase()
  const db = getDb()
  const row = db.select().from(users).where(eq(users.id, id)).get()
  return row ? rowToUser(row) : null
}

export async function findUserByCredentials(email: string, password: string): Promise<User | null> {
  await ensureDatabase()
  const db = getDb()
  const row = db.select().from(users).where(eq(users.email, email.toLowerCase())).get()
  if (!row) return null
  const valid = verifySync(row.passwordHash, password)
  if (!valid) return null
  return rowToUser(row)
}

export async function createUser(input: {
  id: string
  email: string
  name: string
  role: UserRole
  password: string
}): Promise<User> {
  await ensureDatabase()
  const db = getDb()
  const now = new Date().toISOString()
  db.insert(users)
    .values({
      id: input.id,
      email: input.email.toLowerCase(),
      name: input.name,
      role: input.role,
      passwordHash: hashSync(input.password),
      createdAt: now,
      updatedAt: now,
    })
    .run()
  return { id: input.id, email: input.email, name: input.name, role: input.role }
}

export async function updateUser(
  id: string,
  input: Partial<Pick<User, 'name' | 'email'>>,
): Promise<User | null> {
  await ensureDatabase()
  const db = getDb()
  const now = new Date().toISOString()
  const existing = db.select().from(users).where(eq(users.id, id)).get()
  if (!existing) return null
  db.update(users)
    .set({
      ...(input.name !== undefined && { name: input.name }),
      ...(input.email !== undefined && { email: input.email.toLowerCase() }),
      updatedAt: now,
    })
    .where(eq(users.id, id))
    .run()
  const updated = db.select().from(users).where(eq(users.id, id)).get()
  return updated ? rowToUser(updated) : null
}
