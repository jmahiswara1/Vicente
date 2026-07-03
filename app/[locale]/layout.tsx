import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { LOCALES, isLocale } from '@/lib/i18n/config'
import { SiteHeader } from '@/components/nav/site-header'
import { SiteFooter } from '@/components/nav/site-footer'
import '../globals.css'

const fontDisplay = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-display',
  display: 'swap',
})

const fontSans = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Vicente',
    template: '%s · Vicente',
  },
  description: 'Quiet pieces for considered living. A small-batch fashion studio in Ubud, Bali.',
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

type Props = {
  children: ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <html lang={locale} className={`${fontDisplay.variable} ${fontSans.variable}`} suppressHydrationWarning>
      <body className="bg-bg text-fg flex min-h-screen flex-col antialiased" suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <SiteHeader />
          <main className="flex-1 pt-16">{children}</main>
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
