import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'

export function Hero() {
  const t = useTranslations('home')
  const tCommon = useTranslations('common')

  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=90"
        alt={t('heroTitle')}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, oklch(0.14 0.005 60 / 0.75) 0%, oklch(0.14 0.005 60 / 0.2) 50%, transparent 100%)',
        }}
        aria-hidden
      />

      <div className="absolute inset-x-0 bottom-0 px-6 pb-16 md:px-10 md:pb-20">
        <div className="mx-auto max-w-[var(--container-content)]">
          <h1
            className="font-display mt-6 leading-[0.95] text-[oklch(0.97_0.005_60)]"
            style={{
              fontSize: 'clamp(3.5rem, 10vw, 9rem)',
              fontWeight: 300,
              letterSpacing: '-0.02em',
            }}
          >
            {t('heroTitle')}
          </h1>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
            <p
              className="max-w-sm text-[oklch(0.97_0.005_60)]/80"
              style={{ fontSize: '1rem', lineHeight: 1.6 }}
            >
              {t('heroBody')}
            </p>

            <div className="flex items-center gap-8">
              <Link
                href={ROUTES.collection}
                className="label border-b border-[oklch(0.97_0.005_60)] pb-1.5 text-[oklch(0.97_0.005_60)] transition-opacity hover:opacity-70"
              >
                {t('heroCta')}
              </Link>
              <span
                className="label text-[oklch(0.97_0.005_60)]/50"
                aria-label={tCommon('season')}
              >
                {tCommon('season')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
