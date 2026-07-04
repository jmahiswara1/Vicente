'use server'

import { createContactMessage } from '@/lib/db/messages.repo'

export type ContactState = {
  error?: 'required'
  success?: boolean
}

export async function submitContactAction(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (!name || !email || !message) return { error: 'required' }

  await createContactMessage({ name, email, message })

  return { success: true }
}
