import type { Locale } from '@/lib/i18n/config'
import type { Product } from '@/types'
import { ProductCard } from '@/components/product/card'

type Props = {
  products: Product[]
  locale: Locale
}

export function ProductGrid({ products, locale }: Props) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product, idx) => (
        <ProductCard
          key={product.slug}
          product={product}
          locale={locale}
          imageAspect="portrait"
          priority={idx < 4}
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      ))}
    </div>
  )
}
