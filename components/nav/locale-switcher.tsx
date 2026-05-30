'use client'

import { LOCALES, LOCALE_LABELS, type Locale } from '@/lib/i18n/config'
import { usePathname, useRouter } from '@/lib/i18n/navigation'
import { useLocale } from 'next-intl'
import { useTransition } from 'react'
import { cn } from '@/lib/utils'

export function LocaleSwitcher() {
  const current = useLocale() as Locale
  const router = useRouter()
  const pathname = usePathname()
  const [pending, startTransition] = useTransition()

  function switchTo(locale: Locale) {
    if (locale === current) return
    startTransition(() => {
      router.replace(pathname, { locale })
    })
  }

  return (
    <div className="label flex items-center gap-3">
      {LOCALES.map((locale, idx) => (
        <span key={locale} className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => switchTo(locale)}
            disabled={pending}
            aria-current={locale === current ? 'true' : undefined}
            className={cn(
              'transition-opacity hover:opacity-70',
              locale === current
                ? 'text-fg-strong underline underline-offset-4'
                : 'text-muted',
            )}
          >
            {LOCALE_LABELS[locale]}
          </button>
          {idx < LOCALES.length - 1 ? <span className="text-muted">/</span> : null}
        </span>
      ))}
    </div>
  )
}
