import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { readAllContactMessages } from '@/lib/db/messages.repo'
import type { Locale } from '@/lib/i18n/config'
import { MessagesList } from '@/components/admin/messages-list'

type Props = {
  params: Promise<{ locale: string }>
}

export default async function AdminMessagesPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('admin')
  const messages = await readAllContactMessages()

  return (
    <section>
      <p className="label text-muted">{t('messages')}</p>
      <div className="mt-6">
        {messages.length === 0 ? (
          <p className="text-muted text-body-lg mt-12">{t('noMessages')}</p>
        ) : (
          <MessagesList messages={messages} locale={locale as Locale} />
        )}
      </div>
    </section>
  )
}
