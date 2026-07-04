import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { isLocale } from '@/lib/i18n/config'
import { Container } from '@/components/ui/container'
import { SectionLabel } from '@/components/editorial/section-label'
import { ContactForm } from '@/components/contact/contact-form'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: 'contact' })
  return {
    title: t('title'),
    description: t('lead'),
  }
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('contact')

  return (
    <section className="py-section-md">
      <Container>
        <header className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>{t('title')}</SectionLabel>
            <h1 className="font-display text-fg-strong text-display-xl mt-6 leading-[1.05]">
              {t('title')}
            </h1>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
            <p className="text-muted text-body-lg prose-measure">{t('lead')}</p>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24">
          <aside className="space-y-10 lg:col-span-5">
            <div>
              <p className="label text-muted">{t('studioTitle')}</p>
              <p className="text-fg-strong text-body-md mt-3 whitespace-pre-line">
                {t('studioAddress')}
              </p>
              <p className="text-muted caption mt-3">{t('studioHours')}</p>
            </div>
            <div>
              <p className="label text-muted">{t('emailLabel')}</p>
              <p className="text-fg-strong text-body-md mt-3">{t('emailValue')}</p>
            </div>
            <div>
              <p className="label text-muted">{t('instagramLabel')}</p>
              <p className="text-fg-strong text-body-md mt-3">{t('instagramValue')}</p>
            </div>
          </aside>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label text-muted">{t('formTitle')}</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
