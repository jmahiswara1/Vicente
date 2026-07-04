import { Container } from '@/components/ui/container'

export default function Loading() {
  return (
    <Container className="py-section-md">
      <div className="animate-pulse space-y-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="bg-surface h-4 w-32" />
            <div className="bg-surface mt-4 h-12 w-72 max-w-full" />
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="flex gap-8">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="bg-surface h-3 w-12" />
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-5">
              <div className="bg-surface aspect-[3/4] w-full" />
              <div className="flex items-start justify-between gap-6">
                <div className="bg-surface h-4 w-3/4" />
                <div className="bg-surface h-3 w-1/4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  )
}
