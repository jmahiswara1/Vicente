import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { getSession } from '@/lib/auth'

type Props = {
  params: Promise<{ locale: string }>
}

export default async function AccountPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const session = await getSession()
  const t = await getTranslations('account')

  if (!session) return null

  return (
    <section>
      <p className="label text-muted">{t('profile')}</p>
      <dl className="border-border divide-border mt-6 divide-y border-y">
        <div className="flex items-center justify-between py-5">
          <dt className="text-muted text-body-md">{t('profile')}</dt>
          <dd className="text-fg-strong text-body-md">{session.user.name}</dd>
        </div>
        <div className="flex items-center justify-between py-5">
          <dt className="text-muted text-body-md">Email</dt>
          <dd className="text-fg-strong text-body-md">{session.user.email}</dd>
        </div>
        <div className="flex items-center justify-between py-5">
          <dt className="text-muted text-body-md">Role</dt>
          <dd className="label text-fg-strong">{session.user.role}</dd>
        </div>
      </dl>
    </section>
  )
}
