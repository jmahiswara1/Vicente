import { NextResponse, type NextRequest } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from '@/lib/i18n/routing'
import { readSession, SESSION_COOKIE } from '@/lib/auth'
import { LOCALES, DEFAULT_LOCALE } from '@/lib/i18n/config'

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
