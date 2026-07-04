import { Suspense } from 'react'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { Container } from '@/components/ui/container'
import { LoginForm } from '@/components/auth/login-form'

type Props = {
  params: Promise<{ locale: string }>
}

export default async function LoginPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('auth')

  return (
    <Container className="py-section-lg">
      <div className="mx-auto max-w-sm">
        <p className="label text-muted">{t('loginTitle')}</p>
        <h1 className="font-display text-fg-strong text-display-lg mt-4 leading-tight">
          {t('loginTitle')}
        </h1>
        <p className="text-muted text-body-md mt-3">{t('loginSubtitle')}</p>

        <div className="mt-12">
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </Container>
  )
}
