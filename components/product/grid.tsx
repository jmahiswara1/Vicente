import type { Locale } from '@/lib/i18n/config'
import type { Product } from '@/types'
import { ProductCard } from '@/components/product/card'
import { cn } from '@/lib/utils'

type Props = {
  products: Product[]
  locale: Locale
}

const LAYOUT: Array<{
  span: string
  offset: string
  top: string
  aspect: 'portrait' | 'tall' | 'square'
  sizes: string
}> = [
  {
    span: 'lg:col-span-7',
    offset: '',
    top: '',
    aspect: 'tall',
    sizes: '(min-width: 1024px) 58vw, 100vw',
  },
  {
    span: 'lg:col-span-4',
    offset: 'lg:col-start-9',
    top: 'lg:mt-48',
    aspect: 'portrait',
    sizes: '(min-width: 1024px) 33vw, 50vw',
  },
  {
    span: 'lg:col-span-4',
    offset: 'lg:col-start-3',
    top: 'lg:-mt-24',
    aspect: 'portrait',
    sizes: '(min-width: 1024px) 33vw, 50vw',
  },
  {
    span: 'lg:col-span-6',
    offset: 'lg:col-start-7',
    top: 'lg:mt-16',
    aspect: 'square',
    sizes: '(min-width: 1024px) 50vw, 100vw',
  },
  {
    span: 'lg:col-span-5',
    offset: '',
    top: 'lg:mt-32',
    aspect: 'tall',
    sizes: '(min-width: 1024px) 42vw, 100vw',
  },
  {
    span: 'lg:col-span-6',
    offset: 'lg:col-start-7',
    top: '',
    aspect: 'portrait',
    sizes: '(min-width: 1024px) 50vw, 100vw',
  },
]

export function ProductGrid({ products, locale }: Props) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-20 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
      {products.map((product, idx) => {
        const layout = LAYOUT[idx % LAYOUT.length]
        return (
          <div
            key={product.slug}
            className={cn(layout.span, layout.offset, layout.top, 'lg:mb-32')}
          >
            <ProductCard
              product={product}
              locale={locale}
              imageAspect={layout.aspect}
              priority={idx < 2}
              sizes={layout.sizes}
            />
          </div>
        )
      })}
    </div>
  )
}
