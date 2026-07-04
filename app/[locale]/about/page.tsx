import Image from 'next/image'
import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { isLocale } from '@/lib/i18n/config'
import { Container } from '@/components/ui/container'
import { SectionLabel } from '@/components/editorial/section-label'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: 'about' })
  return {
    title: t('title'),
    description: t('lead'),
  }
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('about')

  return (
    <article>
      <section className="border-border py-section-md border-b">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionLabel>{t('title')}</SectionLabel>
            <h1 className="font-display text-fg-strong text-display-xl lg:text-display-2xl mt-8 leading-[1.05]">
              {t('title')}
            </h1>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
            <p className="text-fg text-body-lg prose-measure">{t('lead')}</p>
          </div>
        </Container>
      </section>

      <section className="py-section-md">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="bg-surface relative aspect-[4/5] w-full">
              <Image
                src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=85"
                alt={t('section1Title')}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-24">
            <SectionLabel>{t('section1Title')}</SectionLabel>
            <h2 className="font-display text-fg-strong text-heading-xl mt-6 leading-tight">
              {t('section1Title')}
            </h2>
            <p className="text-muted text-body-lg prose-measure mt-6">{t('section1Body')}</p>
          </div>
        </Container>
      </section>

      <section className="py-section-md">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 lg:pt-24">
            <SectionLabel>{t('section2Title')}</SectionLabel>
            <h2 className="font-display text-fg-strong text-heading-xl mt-6 leading-tight">
              {t('section2Title')}
            </h2>
            <p className="text-muted text-body-lg prose-measure mt-6">{t('section2Body')}</p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="bg-surface relative aspect-[3/4] w-full">
              <Image
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=85"
                alt={t('section2Title')}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-section-md">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="bg-surface relative aspect-square w-full">
              <Image
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=85"
                alt={t('section3Title')}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
            <SectionLabel>{t('section3Title')}</SectionLabel>
            <h2 className="font-display text-fg-strong text-heading-xl mt-6 leading-tight">
              {t('section3Title')}
            </h2>
            <p className="text-muted text-body-lg prose-measure mt-6">{t('section3Body')}</p>
          </div>
        </Container>
      </section>
    </article>
  )
}
