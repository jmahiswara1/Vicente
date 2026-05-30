'use client'

import { useActionState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import { loginAction, type LoginState } from '@/lib/actions/auth'
import { Field } from '@/components/ui/field'
import { Button } from '@/components/ui/button'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'

const INITIAL: LoginState = {}

export function LoginForm() {
  const t = useTranslations('auth')
  const locale = useLocale()
  const params = useSearchParams()
  const from = params.get('from') ?? ''
  const [state, action, pending] = useActionState(loginAction, INITIAL)

  const message =
    state.error === 'invalid'
      ? t('errorInvalid')
      : state.error === 'required'
        ? t('errorRequired')
        : null

  return (
    <form action={action} className="space-y-8">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="from" value={from} />

      <Field name="email" type="email" label={t('email')} required autoComplete="email" />
      <Field
        name="password"
        type="password"
        label={t('password')}
        required
        autoComplete="current-password"
      />

      {message ? <p className="caption text-accent">{message}</p> : null}

      <Button type="submit" variant="primary" size="lg" className="w-full" disabled={pending}>
        {t('submitLogin')}
      </Button>

      <p className="caption text-muted">
        {t('noAccount')}{' '}
        <Link href={ROUTES.register} className="text-fg-strong underline underline-offset-4">
          {t('submitRegister')}
        </Link>
      </p>

      <div className="border-border bg-surface mt-12 border p-6">
        <p className="label text-muted">{t('demoCredentials')}</p>
        <p className="text-fg text-body-sm mt-3">{t('demoAdmin')}</p>
        <p className="text-fg text-body-sm">{t('demoUser')}</p>
      </div>
    </form>
  )
}
