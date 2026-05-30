import Image from 'next/image'
import type { Locale } from '@/lib/i18n/config'
import type { Product } from '@/types'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = {
  product: Product
  locale: Locale
  priority?: boolean
  className?: string
  imageAspect?: 'portrait' | 'tall' | 'square'
  sizes?: string
}

const ASPECT: Record<NonNullable<Props['imageAspect']>, string> = {
  portrait: 'aspect-[3/4]',
  tall: 'aspect-[4/5]',
  square: 'aspect-square',
}

export function ProductCard({
  product,
  locale,
  priority = false,
  className,
  imageAspect = 'portrait',
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
}: Props) {
  const primary = product.images[0]
  const secondary = product.images[1] ?? primary

  return (
    <Link
      href={ROUTES.product(product.slug)}
      className={cn('group block', className)}
      aria-label={product.name[locale]}
    >
      <div className={cn('bg-surface relative w-full overflow-hidden', ASPECT[imageAspect])}>
        <Image
          src={primary}
          alt={product.name[locale]}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-opacity duration-500 ease-[var(--ease-out-quart)] group-hover:opacity-0"
        />
        <Image
          src={secondary}
          alt=""
          aria-hidden
          fill
          sizes={sizes}
          className="object-cover opacity-0 transition-opacity duration-500 ease-[var(--ease-out-quart)] group-hover:opacity-100"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <h3 className="font-display text-fg-strong text-heading-sm leading-tight">
          {product.name[locale]}
        </h3>
        <span className="text-muted text-body-sm tabular-nums">
          {formatPrice(product.price, locale)}
        </span>
      </div>
    </Link>
  )
}
