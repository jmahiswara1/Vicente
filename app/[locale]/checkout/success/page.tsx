import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { Container } from '@/components/ui/container'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'

type Props = {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ id?: string }>
}

export default async function CheckoutSuccessPage({ params, searchParams }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const { id } = await searchParams
  const t = await getTranslations('checkout')

  return (
    <Container className="py-section-xl">
      <div className="mx-auto max-w-md text-center">
        <p className="label text-muted">{t('successTitle')}</p>
        <h1 className="font-display text-fg-strong text-display-xl mt-6 leading-[1.05]">
          {t('successTitle')}
        </h1>
        <p className="text-muted text-body-lg mt-8">{t('successBody')}</p>

        {id ? (
          <p className="caption mt-10">
            {t('orderId')}: <span className="text-fg-strong">{id}</span>
          </p>
        ) : null}

        <Link
          href={ROUTES.collection}
          className="label text-fg-strong border-fg-strong mt-12 inline-block border-b pb-1 transition-opacity hover:opacity-70"
        >
          {t('continueShopping')}
        </Link>
      </div>
    </Container>
  )
}
