import { NextResponse, type NextRequest } from 'next/server'
import { jwtVerify } from 'jose'
import createMiddleware from 'next-intl/middleware'
import { routing } from '@/lib/i18n/routing'
import { LOCALES, DEFAULT_LOCALE } from '@/lib/i18n/config'
import type { UserRole } from '@/types'

const SESSION_COOKIE = 'vicente-session'

const SECRET = new TextEncoder().encode(
  process.env.AUTH_SECRET ?? 'dev-only-secret-replace-with-env-AUTH_SECRET',
)

type MiddlewareSession = {
  user: { id: string; email: string; name: string; role: UserRole }
}

async function readSession(token: string | undefined): Promise<MiddlewareSession | null> {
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

const intl = createMiddleware(routing)

const PROTECTED = {
  user: ['/account'],
  admin: ['/admin'],
}

function localePrefixed(path: string): RegExp {
  const localeAlt = LOCALES.join('|')
  return new RegExp(`^/(${localeAlt})${path}(/|$)`)
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  const isUserArea = PROTECTED.user.some((p) => localePrefixed(p).test(pathname))
  const isAdminArea = PROTECTED.admin.some((p) => localePrefixed(p).test(pathname))

  if (isUserArea || isAdminArea) {
    const token = req.cookies.get(SESSION_COOKIE)?.value
    const session = await readSession(token)
    const localeMatch = pathname.match(/^\/([a-z]{2})/)
    const locale = localeMatch?.[1] ?? DEFAULT_LOCALE

    if (!session) {
      const loginUrl = new URL(`/${locale}/login`, req.url)
      loginUrl.searchParams.set('from', pathname)
      return NextResponse.redirect(loginUrl)
    }
    if (isAdminArea && session.user.role !== 'admin') {
      return NextResponse.redirect(new URL(`/${locale}/account`, req.url))
    }
  }

  return intl(req)
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
