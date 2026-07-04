'use server'

import { redirect } from 'next/navigation'
import {
  findUserByCredentials,
  createSession,
  setSessionCookie,
  clearSession,
  getSession,
} from '@/lib/auth'
import { createUser, findUserByEmail, updateUser } from '@/lib/db/users.repo'
import { isLocale, DEFAULT_LOCALE } from '@/lib/i18n/config'
import { randomUUID } from 'node:crypto'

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

  const user = await findUserByCredentials(email, password)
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

export type RegisterState = {
  error?: 'required' | 'passwordMismatch' | 'emailTaken'
}

export async function registerAction(
  _prev: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')
  const confirmPassword = String(formData.get('confirmPassword') ?? '')
  const localeRaw = String(formData.get('locale') ?? DEFAULT_LOCALE)
  const locale = isLocale(localeRaw) ? localeRaw : DEFAULT_LOCALE

  if (!name || !email || !password) return { error: 'required' }
  if (password !== confirmPassword) return { error: 'passwordMismatch' }

  const existing = await findUserByEmail(email)
  if (existing) return { error: 'emailTaken' }

  const id = `u-${randomUUID().slice(0, 8)}`
  const user = await createUser({ id, email, name, role: 'user', password })

  const token = await createSession(user)
  await setSessionCookie(token)

  redirect(`/${locale}/account`)
}

export type ProfileState = {
  error?: 'required'
  success?: boolean
}

export async function updateProfileAction(
  _prev: ProfileState,
  formData: FormData,
): Promise<ProfileState> {
  const session = await getSession()
  if (!session) return { error: 'required' }

  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()

  if (!name || !email) return { error: 'required' }

  await updateUser(session.user.id, { name, email })

  return { success: true }
}
