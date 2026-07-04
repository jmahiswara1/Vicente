import { getTranslations } from 'next-intl/server'
import { redirect } from 'next/navigation'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { getSession } from '@/lib/auth'
import { Container } from '@/components/ui/container'
import { logoutAction } from '@/lib/actions/auth'
import { isLocale, DEFAULT_LOCALE } from '@/lib/i18n/config'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function AdminLayout({ children, params }: Props) {
  const { locale: localeRaw } = await params
  const locale = isLocale(localeRaw) ? localeRaw : DEFAULT_LOCALE

  const session = await getSession()
  if (!session) redirect(`/${locale}/login?from=${encodeURIComponent(`/${locale}/admin`)}`)
  if (session.user.role !== 'admin') redirect(`/${locale}/account`)

  const t = await getTranslations('admin')
  const tNav = await getTranslations('nav')

  const links = [
    { href: ROUTES.admin, key: 'dashboard' as const },
    { href: ROUTES.adminProducts, key: 'products' as const },
    { href: ROUTES.adminOrders, key: 'orders' as const },
    { href: ROUTES.adminMessages, key: 'messages' as const },
  ]

  return (
    <Container className="py-section-md">
      <header className="mb-12 flex items-end justify-between gap-8">
        <div>
          <p className="label text-muted">{t('title')}</p>
          <h1 className="font-display text-fg-strong text-display-lg mt-3 leading-tight">
            {session.user.name}
          </h1>
        </div>
        <form action={logoutAction}>
          <input type="hidden" name="locale" value={locale} />
          <button type="submit" className="label text-muted hover:text-fg-strong transition-colors">
            {tNav('logout')}
          </button>
        </form>
      </header>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <aside className="lg:col-span-3">
          <nav aria-label="Admin">
            <ul className="label space-y-4">
              {links.map((link) => (
                <li key={link.key}>
                  <Link href={link.href} className="text-fg-strong hover:text-fg transition-colors">
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="lg:col-span-9">{children}</div>
      </div>
    </Container>
  )
}
