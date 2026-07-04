'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { markMessageReadAction } from '@/lib/actions/messages'
import { formatDate } from '@/lib/format'
import type { Locale } from '@/lib/i18n/config'
import type { ContactMessage } from '@/types'

type Props = {
  messages: ContactMessage[]
  locale: Locale
}

export function MessagesList({ messages: initial, locale }: Props) {
  const t = useTranslations('admin')
  const [messages, setMessages] = useState(initial)

  async function onMarkRead(id: string) {
    await markMessageReadAction(id)
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read: true } : m)))
  }

  return (
    <ul className="border-border divide-border divide-y border-y">
      {messages.map((msg) => (
        <li key={msg.id} className="py-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3">
                <p className="text-fg-strong text-body-md">{msg.name}</p>
                <p className="caption text-muted">{msg.email}</p>
                {msg.read ? null : (
                  <span
                    className="bg-accent h-2 w-2 flex-shrink-0 rounded-full"
                    aria-label="unread"
                  />
                )}
              </div>
              <p className="text-muted text-body-sm mt-1">{formatDate(msg.createdAt, locale)}</p>
              <p className="text-fg text-body-md mt-3 whitespace-pre-wrap">{msg.message}</p>
            </div>
            {msg.read ? null : (
              <button
                type="button"
                onClick={() => onMarkRead(msg.id)}
                className="label text-muted hover:text-fg-strong flex-shrink-0 transition-colors"
              >
                {t('markRead')}
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
