import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { Container } from '@/components/ui/container'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'

type Props = {
  params: Promise<{ locale: string }>
}

export default async function RegisterPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('auth')

  return (
    <Container className="py-section-lg">
      <div className="mx-auto max-w-sm">
        <p className="label text-muted">{t('registerTitle')}</p>
        <h1 className="font-display text-fg-strong text-display-lg mt-4 leading-tight">
          {t('registerTitle')}
        </h1>
        <p className="text-muted text-body-md mt-3">{t('registerSubtitle')}</p>

        <div className="border-border bg-surface mt-12 border p-6">
          <p className="label text-muted">{t('demoCredentials')}</p>
          <p className="text-fg text-body-sm mt-3">{t('demoAdmin')}</p>
          <p className="text-fg text-body-sm">{t('demoUser')}</p>
        </div>

        <p className="caption text-muted mt-8">
          {t('haveAccount')}{' '}
          <Link href={ROUTES.login} className="text-fg-strong underline underline-offset-4">
            {t('submitLogin')}
          </Link>
        </p>
      </div>
    </Container>
  )
}
