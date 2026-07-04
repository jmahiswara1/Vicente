'use client'

import { useActionState } from 'react'
import { useTranslations } from 'next-intl'
import { submitContactAction, type ContactState } from '@/lib/actions/contact'
import { Field, TextField } from '@/components/ui/field'
import { Button } from '@/components/ui/button'

const INITIAL: ContactState = {}

export function ContactForm() {
  const t = useTranslations('contact')
  const tAuth = useTranslations('auth')
  const [state, action, pending] = useActionState(submitContactAction, INITIAL)

  if (state.success) {
    return (
      <div className="py-12">
        <p className="font-display text-fg-strong text-heading-md">{t('formSuccess')}</p>
      </div>
    )
  }

  return (
    <form action={action} className="space-y-8" noValidate>
      <Field
        name="name"
        label={t('formName')}
        error={state.error === 'required' ? tAuth('errorRequired') : undefined}
        required
      />
      <Field
        name="email"
        type="email"
        label={t('formEmail')}
        error={state.error === 'required' ? tAuth('errorRequired') : undefined}
        required
      />
      <TextField
        name="message"
        label={t('formMessage')}
        error={state.error === 'required' ? tAuth('errorRequired') : undefined}
        required
      />
      <Button type="submit" variant="primary" size="lg" disabled={pending}>
        {t('formSubmit')}
      </Button>
    </form>
  )
}
