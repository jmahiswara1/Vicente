import { useTranslations } from 'next-intl'

export function PullQuote() {
  const t = useTranslations('home')

  return (
    <section className="border-border py-section-xl border-t">
      <div className="mx-auto max-w-[var(--container-content)] px-6 md:px-10">
        <blockquote
          className="font-display text-fg-strong text-center leading-[1.1]"
          style={{
            fontSize: 'clamp(2rem, 6vw, 5rem)',
            fontWeight: 300,
            letterSpacing: '-0.02em',
          }}
        >
          {t('pullQuote')}
        </blockquote>
      </div>
    </section>
  )
}
