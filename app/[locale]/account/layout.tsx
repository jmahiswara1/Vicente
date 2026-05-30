import { getTranslations } from 'next-intl/server'
import { redirect } from 'next/navigation'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { getSession } from '@/lib/auth'
import { Container } from '@/components/ui/container'
import { logoutAction } from '@/lib/actions/auth'
import { isLocale, DEFAULT_LOCALE } from '@/lib/i18n/config'
import { cn } from '@/lib/utils'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function AccountLayout({ children, params }: Props) {
  const { locale: localeRaw } = await params
  const locale = isLocale(localeRaw) ? localeRaw : DEFAULT_LOCALE

  const session = await getSession()
  if (!session) redirect(`/${locale}/login`)

  const t = await getTranslations()

  const links = [
    { href: ROUTES.account, key: 'profile' },
    { href: ROUTES.accountOrders, key: 'orders' },
  ] as const

  return (
    <Container className="py-section-md">
      <header className="mb-12 flex items-end justify-between gap-8">
        <div>
          <p className="label text-muted">{t('account.title')}</p>
          <h1 className="font-display text-fg-strong text-display-lg mt-3 leading-tight">
            {session.user.name}
          </h1>
        </div>
        <form action={logoutAction}>
          <input type="hidden" name="locale" value={locale} />
          <button
            type="submit"
            className={cn('label text-muted hover:text-fg-strong transition-colors')}
          >
            {t('nav.logout')}
          </button>
        </form>
      </header>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <aside className="lg:col-span-3">
          <nav aria-label="Account">
            <ul className="label space-y-4">
              {links.map((link) => (
                <li key={link.key}>
                  <Link href={link.href} className="text-fg-strong hover:text-fg transition-colors">
                    {t(`account.${link.key}`)}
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
