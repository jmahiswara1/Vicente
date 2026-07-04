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
    <section className="border-border py-section-md overflow-hidden border-y">
      <div className="mx-auto mb-12 flex max-w-[var(--container-content)] items-end justify-between px-6 md:px-10">
        <p className="label text-muted">{t('lookbookLabel')}</p>
        <Link
          href={ROUTES.collection}
          className="label text-fg-strong border-fg-strong border-b pb-1 transition-opacity hover:opacity-70"
        >
          {t('lookbookCta')}
        </Link>
      </div>

      <div className="mx-auto flex max-w-[var(--container-content)] scrollbar-none gap-4 overflow-x-auto px-6 pb-2 md:px-10 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible">
        {LOOKBOOK_IMAGES.map((img, idx) => (
          <Link
            key={idx}
            href={ROUTES.collection}
            className={`group bg-surface relative w-56 flex-shrink-0 overflow-hidden lg:w-auto ${img.aspect}`}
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
