'use server'

import { redirect } from 'next/navigation'
import { findUserByCredentials, createSession, setSessionCookie, clearSession } from '@/lib/auth'
import { isLocale, DEFAULT_LOCALE } from '@/lib/i18n/config'

export type LoginState = {
  error?: 'invalid' | 'required'
}

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  const localeRaw = String(formData.get('locale') ?? DEFAULT_LOCALE)
  const fromRaw = String(formData.get('from') ?? '')
  const locale = isLocale(localeRaw) ? localeRaw : DEFAULT_LOCALE

  if (!email || !password) return { error: 'required' }

  const user = findUserByCredentials(email, password)
  if (!user) return { error: 'invalid' }

  const token = await createSession(user)
  await setSessionCookie(token)

  const target = fromRaw && fromRaw.startsWith('/') ? fromRaw : `/${locale}/account`
  redirect(target)
}

export async function logoutAction(formData: FormData): Promise<void> {
  const localeRaw = String(formData.get('locale') ?? DEFAULT_LOCALE)
  const locale = isLocale(localeRaw) ? localeRaw : DEFAULT_LOCALE
  await clearSession()
  redirect(`/${locale}`)
}
