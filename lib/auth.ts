import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import type { User, UserRole } from '@/types'
import { findUserByCredentials as dbFindUser } from '@/lib/db/users.repo'

const SESSION_COOKIE = 'vicente-session'
const SESSION_MAX_AGE = 60 * 60 * 24 * 7

const SECRET = new TextEncoder().encode(
  process.env.AUTH_SECRET ?? 'dev-only-secret-replace-with-env-AUTH_SECRET',
)

export type Session = {
  user: User
}

export async function createSession(user: User): Promise<string> {
  return new SignJWT({ id: user.id, email: user.email, name: user.name, role: user.role })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(SECRET)
}

export async function readSession(token: string | undefined): Promise<Session | null> {
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, SECRET)
    if (
      typeof payload.id !== 'string' ||
      typeof payload.email !== 'string' ||
      typeof payload.name !== 'string' ||
      typeof payload.role !== 'string'
    ) {
      return null
    }
    return {
      user: {
        id: payload.id,
        email: payload.email,
        name: payload.name,
        role: payload.role as UserRole,
      },
    }
  } catch {
    return null
  }
}

export async function getSession(): Promise<Session | null> {
  const store = await cookies()
  const token = store.get(SESSION_COOKIE)?.value
  return readSession(token)
}

export async function setSessionCookie(token: string): Promise<void> {
  const store = await cookies()
  store.set({
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  })
}

export async function clearSession(): Promise<void> {
  const store = await cookies()
  store.set({
    name: SESSION_COOKIE,
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  })
}

export { SESSION_COOKIE }

export async function findUserByCredentials(email: string, password: string): Promise<User | null> {
  return dbFindUser(email, password)
}
