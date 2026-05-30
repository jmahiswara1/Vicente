import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'

const LOOKBOOK_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=85',
    alt: '',
    aspect: 'aspect-[3/4]',
  },
  {
    src: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1200&q=85',
    alt: '',
    aspect: 'aspect-[4/5]',
  },
  {
    src: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=85',
    alt: '',
    aspect: 'aspect-[3/4]',
  },
  {
    src: 'https://images.unsplash.com/photo-1495385794356-15371f348c31?w=1200&q=85',
    alt: '',
    aspect: 'aspect-[4/5]',
  },
]

export function LookbookStrip() {
  const t = useTranslations('home')

  return (
    <section className="border-border border-y py-section-md overflow-hidden">
      <div className="mb-12 flex items-end justify-between px-6 md:px-10 mx-auto max-w-[var(--container-content)]">
        <p className="label text-muted">{t('lookbookLabel')}</p>
        <Link
          href={ROUTES.collection}
          className="label text-fg-strong border-fg-strong border-b pb-1 transition-opacity hover:opacity-70"
        >
          {t('lookbookCta')}
        </Link>
      </div>

      <div className="flex gap-4 px-6 md:px-10 mx-auto max-w-[var(--container-content)] overflow-x-auto scrollbar-none pb-2 lg:overflow-visible lg:grid lg:grid-cols-4 lg:gap-6">
        {LOOKBOOK_IMAGES.map((img, idx) => (
          <Link
            key={idx}
            href={ROUTES.collection}
            className={`group relative flex-shrink-0 w-56 lg:w-auto overflow-hidden bg-surface ${img.aspect}`}
            aria-label={t('lookbookCta')}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 1024px) 25vw, 224px"
              className="object-cover transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-105"
            />
          </Link>
        ))}
      </div>
    </section>
  )
}
