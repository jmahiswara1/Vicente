import { useTranslations } from 'next-intl'
import { Container } from '@/components/ui/container'
import { SectionLabel } from '@/components/editorial/section-label'

const MATERIALS = [
  { nameKey: 'material1Name', originKey: 'material1Origin', descKey: 'material1Desc' },
  { nameKey: 'material2Name', originKey: 'material2Origin', descKey: 'material2Desc' },
  { nameKey: 'material3Name', originKey: 'material3Origin', descKey: 'material3Desc' },
] as const

export function MaterialsSection() {
  const t = useTranslations('home')

  return (
    <section className="py-section-lg">
      <Container>
        <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <SectionLabel>{t('materialsLabel')}</SectionLabel>
            <h2
              className="font-display text-fg-strong mt-6 leading-[1.05]"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 300 }}
            >
              {t('materialsTitle')}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px border border-border sm:grid-cols-3">
          {MATERIALS.map((m) => (
            <div key={m.nameKey} className="bg-bg p-8 lg:p-12">
              <p className="label text-muted">{t(m.originKey)}</p>
              <h3 className="font-display text-fg-strong text-heading-xl mt-4 leading-tight">
                {t(m.nameKey)}
              </h3>
              <p className="text-muted text-body-md prose-measure mt-6">{t(m.descKey)}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
