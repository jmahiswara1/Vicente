'use client'

import { useActionState } from 'react'
import { useTranslations } from 'next-intl'
import { subscribeNewsletterAction, type NewsletterState } from '@/lib/actions/newsletter'

const INITIAL: NewsletterState = {}

export function NewsletterForm() {
  const t = useTranslations('footer')
  const [state, action, pending] = useActionState(subscribeNewsletterAction, INITIAL)

  if (state.result === 'created') {
    return <p className="text-fg-strong text-body-sm">{t('newsletterSuccess')}</p>
  }

  if (state.result === 'exists') {
    return <p className="text-muted text-body-sm">{t('newsletterExists')}</p>
  }

  return (
    <form action={action} className="flex flex-col gap-3">
      <label htmlFor="newsletter-email" className="sr-only">
        {t('newsletterPlaceholder')}
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        required
        placeholder={t('newsletterPlaceholder')}
        className="border-border focus:border-fg-strong placeholder:text-muted text-body-md border-b bg-transparent py-2 transition-colors outline-none"
      />
      <button
        type="submit"
        disabled={pending}
        className="label text-fg-strong border-fg-strong hover:bg-fg-strong hover:text-bg self-start border-b py-1 transition-colors"
      >
        {t('newsletterSubmit')}
      </button>
    </form>
  )
}
