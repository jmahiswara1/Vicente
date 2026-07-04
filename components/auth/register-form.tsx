'use client'

import { useActionState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { registerAction, type RegisterState } from '@/lib/actions/auth'
import { Field } from '@/components/ui/field'
import { Button } from '@/components/ui/button'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'

const INITIAL: RegisterState = {}

export function RegisterForm() {
  const t = useTranslations('auth')
  const locale = useLocale()
  const [state, action, pending] = useActionState(registerAction, INITIAL)

  const message =
    state.error === 'passwordMismatch'
      ? t('errorPasswordMismatch')
      : state.error === 'emailTaken'
        ? t('errorEmailTaken')
        : state.error === 'required'
          ? t('errorRequired')
          : null

  return (
    <form action={action} className="space-y-8">
      <input type="hidden" name="locale" value={locale} />

      <Field name="name" label={t('name')} required autoComplete="name" />
      <Field name="email" type="email" label={t('email')} required autoComplete="email" />
      <Field
        name="password"
        type="password"
        label={t('password')}
        required
        autoComplete="new-password"
      />
      <Field
        name="confirmPassword"
        type="password"
        label={t('confirmPassword')}
        required
        autoComplete="new-password"
      />

      {message ? <p className="caption text-accent">{message}</p> : null}

      <Button type="submit" variant="primary" size="lg" className="w-full" disabled={pending}>
        {t('submitRegister')}
      </Button>

      <p className="caption text-muted">
        {t('haveAccount')}{' '}
        <Link href={ROUTES.login} className="text-fg-strong underline underline-offset-4">
          {t('submitLogin')}
        </Link>
      </p>
    </form>
  )
}
