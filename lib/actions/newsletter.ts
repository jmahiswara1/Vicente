'use server'

import { subscribeNewsletter } from '@/lib/db/newsletter.repo'

export type NewsletterState = {
  error?: 'required' | 'invalidEmail'
  result?: 'created' | 'exists'
}

export async function subscribeNewsletterAction(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const email = String(formData.get('email') ?? '').trim()

  if (!email) return { error: 'required' }

  const result = await subscribeNewsletter(email)
  return { result }
}
