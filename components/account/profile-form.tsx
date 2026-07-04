'use client'

import { useActionState } from 'react'
import { useTranslations } from 'next-intl'
import { updateProfileAction, type ProfileState } from '@/lib/actions/auth'
import { Field } from '@/components/ui/field'
import { Button } from '@/components/ui/button'
import type { User } from '@/types'

type Props = {
  user: User
}

const INITIAL: ProfileState = {}

export function ProfileForm({ user }: Props) {
  const t = useTranslations('account')
  const [state, action, pending] = useActionState(updateProfileAction, INITIAL)

  return (
    <form action={action} className="space-y-8">
      <Field name="name" label={t('profile')} defaultValue={user.name} required />
      <Field name="email" type="email" label="Email" defaultValue={user.email} required />

      <div className="flex items-center gap-4">
        <Button type="submit" variant="primary" size="md" disabled={pending}>
          {t('saveProfile')}
        </Button>
        {state.success ? <p className="caption text-fg-strong">{t('profileSaved')}</p> : null}
        {state.error ? <p className="caption text-accent">{state.error}</p> : null}
      </div>
    </form>
  )
}
