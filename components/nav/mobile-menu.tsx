'use client'

import { useState, useCallback, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { LocaleSwitcher } from '@/components/nav/locale-switcher'
import type { User } from '@/types'

type Props = {
  user?: User | null
}

export function MobileMenu({ user }: Props) {
  const t = useTranslations()
  const [open, setOpen] = useState(false)

  const close = useCallback(() => setOpen(false), [])
  const toggle = useCallback(() => setOpen((v) => !v), [])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const links = [
    { href: ROUTES.collection, label: t('nav.collection') },
    { href: ROUTES.about, label: t('nav.about') },
    { href: ROUTES.contact, label: t('nav.contact') },
  ]

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t('nav.close') : t('nav.menu')}
        className="label text-fg-strong hover:text-fg p-2 transition-colors"
      >
        {open ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <path d="M5 5l10 10M15 5L5 15" />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden
          >
            <path d="M3 6h14M3 10h14M3 14h14" />
          </svg>
        )}
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="bg-bg border-border fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto border-t"
        >
          <div className="space-y-8 px-6 py-8">
            <nav aria-label="Mobile">
              <ul className="space-y-6">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={close}
                      className="font-display text-fg-strong text-heading-lg block leading-tight"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-border space-y-4 border-t pt-6">
              {user?.role === 'admin' ? (
                <Link href={ROUTES.admin} onClick={close} className="label text-fg-strong block">
                  {t('nav.admin')}
                </Link>
              ) : null}
              <Link
                href={user ? ROUTES.account : ROUTES.login}
                onClick={close}
                className="label text-fg-strong block"
              >
                {user ? t('nav.account') : t('nav.login')}
              </Link>
              <Link href={ROUTES.cart} onClick={close} className="label text-fg-strong block">
                {t('nav.cart')}
              </Link>
            </div>

            <div className="border-border border-t pt-6">
              <LocaleSwitcher />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
