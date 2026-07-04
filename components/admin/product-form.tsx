'use client'

import { useActionState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Field, TextField } from '@/components/ui/field'
import { Button } from '@/components/ui/button'
import {
  createProductAction,
  updateProductAction,
  type ProductFormState,
} from '@/lib/actions/products'
import { PRODUCT_CATEGORIES } from '@/lib/constants'
import type { Product } from '@/types'

type Props = {
  product?: Product
}

const INITIAL: ProductFormState = {}

export function ProductForm({ product }: Props) {
  const t = useTranslations('admin.form')
  const locale = useLocale()
  const action = product ? updateProductAction : createProductAction
  const [state, dispatch, pending] = useActionState(action, INITIAL)

  return (
    <form action={dispatch} className="space-y-8">
      <input type="hidden" name="locale" value={locale} />
      {product ? <input type="hidden" name="originalSlug" value={product.slug} /> : null}

      <Field name="slug" label={t('slug')} defaultValue={product?.slug} required />
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <Field name="nameId" label={t('nameId')} defaultValue={product?.name.id} required />
        <Field name="nameEn" label={t('nameEn')} defaultValue={product?.name.en} required />
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <TextField
          name="descriptionId"
          label={t('descriptionId')}
          defaultValue={product?.description.id}
        />
        <TextField
          name="descriptionEn"
          label={t('descriptionEn')}
          defaultValue={product?.description.en}
        />
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="category" className="label text-fg-strong block">
            {t('category')}
          </label>
          <select
            id="category"
            name="category"
            defaultValue={product?.category ?? PRODUCT_CATEGORIES[0]}
            className="border-border focus:border-fg-strong text-body-md w-full border-b bg-transparent py-3 transition-colors outline-none"
          >
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <Field
          name="price"
          type="number"
          label={t('price')}
          defaultValue={product?.price}
          min={0}
          step={1000}
          required
        />
      </div>
      <Field
        name="sizes"
        label={t('sizes')}
        defaultValue={product?.sizes.join(', ')}
        required
        hint="XS, S, M, L"
      />
      <TextField
        name="images"
        label={t('images')}
        defaultValue={product?.images.join('\n')}
        required
        rows={6}
      />

      <div className="border-border border-t pt-8">
        <p className="label text-muted">{t('advanced')}</p>
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <TextField
          name="materialsId"
          label={t('materialsId')}
          defaultValue={product?.materials?.id}
          rows={3}
        />
        <TextField
          name="materialsEn"
          label={t('materialsEn')}
          defaultValue={product?.materials?.en}
          rows={3}
        />
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <TextField name="careId" label={t('careId')} defaultValue={product?.care?.id} rows={3} />
        <TextField name="careEn" label={t('careEn')} defaultValue={product?.care?.en} rows={3} />
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <TextField
          name="shippingId"
          label={t('shippingId')}
          defaultValue={product?.shipping?.id}
          rows={3}
        />
        <TextField
          name="shippingEn"
          label={t('shippingEn')}
          defaultValue={product?.shipping?.en}
          rows={3}
        />
      </div>

      <label className="label text-fg-strong inline-flex items-center gap-3">
        <input
          type="checkbox"
          name="featured"
          defaultChecked={product?.featured}
          className="border-border-strong h-4 w-4 border"
        />
        {t('featured')}
      </label>

      {state.error ? <p className="caption text-accent">{state.error}</p> : null}

      <div className="flex items-center gap-6">
        <Button type="submit" variant="primary" size="lg" disabled={pending}>
          {t('save')}
        </Button>
      </div>
    </form>
  )
}
