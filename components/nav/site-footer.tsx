import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { Container } from '@/components/ui/container'
import { SITE } from '@/lib/constants'

export async function SiteFooter() {
  const t = await getTranslations()
  const year = new Date().getFullYear()

  const shopLinks = [
    { href: ROUTES.collection, label: t('nav.collection') },
    { href: ROUTES.about, label: t('nav.about') },
    { href: ROUTES.contact, label: t('nav.contact') },
  ]

  const supportLinks = [
    { href: ROUTES.contact, label: t('footer.shipping') },
    { href: ROUTES.contact, label: t('footer.returns') },
    { href: ROUTES.contact, label: t('footer.sizeGuide') },
  ]

  return (
    <footer className="border-border border-t pt-24 pb-10">
      <Container>
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-fg-strong text-display-lg leading-none">
              {t('common.brandName')}
            </p>
            <p className="text-muted text-body-md mt-6 max-w-xs">{t('footer.tagline')}</p>
          </div>

          <nav className="md:col-span-2" aria-label="Shop">
            <p className="label text-muted">{t('footer.shop')}</p>
            <ul className="text-body-md mt-6 space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-fg-strong transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-2" aria-label="Support">
            <p className="label text-muted">{t('footer.support')}</p>
            <ul className="text-body-md mt-6 space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-fg-strong transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="label text-muted">{t('footer.newsletter')}</p>
            <form className="mt-6 flex flex-col gap-3" action="#" method="post">
              <label htmlFor="newsletter-email" className="sr-only">
                {t('footer.newsletterPlaceholder')}
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                placeholder={t('footer.newsletterPlaceholder')}
                className="border-border focus:border-fg-strong placeholder:text-muted text-body-md border-b bg-transparent py-2 transition-colors outline-none"
              />
              <button
                type="submit"
                className="label text-fg-strong border-fg-strong hover:bg-fg-strong hover:text-bg self-start border-b py-1 transition-colors"
              >
                {t('footer.newsletterSubmit')}
              </button>
            </form>
          </div>
        </div>

        <div className="border-border mt-24 flex flex-col gap-3 border-t pt-8 md:flex-row md:items-center md:justify-between">
          <p className="caption">
            {year} {t('common.brandName')}. {t('footer.rights')}
          </p>
          <p className="caption">
            {SITE.email} <span className="text-muted px-2">·</span> {SITE.instagram}
          </p>
        </div>
      </Container>
    </footer>
  )
}
