'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { useCart } from '@/lib/store/cart'
import { useHydrated } from '@/lib/hooks/use-hydrated'

export function CartTrigger() {
  const t = useTranslations()
  const items = useCart((s) => s.items)
  const hydrated = useHydrated()

  const count = hydrated ? items.reduce((sum, item) => sum + item.qty, 0) : 0

  return (
    <Link
      href={ROUTES.cart}
      className="label text-fg-strong hover:text-fg flex items-center gap-1.5 transition-colors"
    >
      <span>{t('nav.cart')}</span>
      <span aria-hidden className="text-muted">
        ({count})
      </span>
    </Link>
  )
}
