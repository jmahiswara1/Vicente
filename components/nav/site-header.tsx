import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { Container } from '@/components/ui/container'
import { LocaleSwitcher } from '@/components/nav/locale-switcher'
import { CartTrigger } from '@/components/cart/cart-trigger'
import { ScrollHeader } from '@/components/nav/scroll-header'
import { MobileMenu } from '@/components/nav/mobile-menu'
import { getSession } from '@/lib/auth'

export async function SiteHeader() {
  const t = await getTranslations()
  const session = await getSession()

  const links: Array<{ href: string; key: 'collection' | 'about' | 'contact' }> = [
    { href: ROUTES.collection, key: 'collection' },
    { href: ROUTES.about, key: 'about' },
    { href: ROUTES.contact, key: 'contact' },
  ]

  return (
    <ScrollHeader>
      <Container className="flex h-16 items-center justify-between gap-8">
        <Link
          href={ROUTES.home}
          className="font-display text-heading-md text-fg-strong leading-none tracking-tight"
        >
          {t('common.brandName')}
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="label flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-fg-strong hover:text-fg transition-colors">
                  {t(`nav.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex md:items-center md:gap-6">
            <LocaleSwitcher />
            <span className="bg-border h-4 w-px" aria-hidden />
            {session?.user.role === 'admin' ? (
              <Link
                href={ROUTES.admin}
                className="label text-fg-strong hover:text-fg transition-colors"
              >
                {t('nav.admin')}
              </Link>
            ) : null}
            <Link
              href={session ? ROUTES.account : ROUTES.login}
              className="label text-fg-strong hover:text-fg transition-colors"
            >
              {session ? t('nav.account') : t('nav.login')}
            </Link>
          </div>
          <CartTrigger />
          <MobileMenu user={session?.user} />
        </div>
      </Container>
    </ScrollHeader>
  )
}
