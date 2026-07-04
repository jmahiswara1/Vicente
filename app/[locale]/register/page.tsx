import { Suspense } from 'react'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { Container } from '@/components/ui/container'
import { RegisterForm } from '@/components/auth/register-form'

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

        <div className="mt-12">
          <Suspense>
            <RegisterForm />
          </Suspense>
        </div>
      </div>
    </Container>
  )
}
