import { getRequestConfig } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { DEFAULT_LOCALE, isLocale } from './config'

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale
  const locale = requested && isLocale(requested) ? requested : DEFAULT_LOCALE

  if (requested && !isLocale(requested)) {
    notFound()
  }

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  }
})
