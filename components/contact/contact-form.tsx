'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Field, TextField } from '@/components/ui/field'
import { Button } from '@/components/ui/button'

export function ContactForm() {
  const t = useTranslations('contact')
  const tAuth = useTranslations('auth')
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<'name' | 'email' | 'message', string>>>({})

  function onSubmit(formData: FormData) {
    const next: typeof errors = {}
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    if (!name) next.name = tAuth('errorRequired')
    if (!email) next.email = tAuth('errorRequired')
    if (!message) next.message = tAuth('errorRequired')
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="py-12">
        <p className="font-display text-fg-strong text-heading-md">{t('formSuccess')}</p>
      </div>
    )
  }

  return (
    <form action={onSubmit} className="space-y-8" noValidate>
      <Field name="name" label={t('formName')} error={errors.name} required />
      <Field name="email" type="email" label={t('formEmail')} error={errors.email} required />
      <TextField name="message" label={t('formMessage')} error={errors.message} required />
      <Button type="submit" variant="primary" size="lg">
        {t('formSubmit')}
      </Button>
    </form>
  )
}
