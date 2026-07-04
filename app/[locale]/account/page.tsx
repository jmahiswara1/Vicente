import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { getSession } from '@/lib/auth'
import { ProfileForm } from '@/components/account/profile-form'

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
      <div className="mt-6 max-w-md">
        <ProfileForm user={session.user} />
        <div className="border-border mt-8 border-t pt-6">
          <div className="flex items-center justify-between py-3">
            <span className="text-muted text-body-md">Role</span>
            <span className="label text-fg-strong">{session.user.role}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
