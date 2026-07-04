import { Container } from '@/components/ui/container'

export default function Loading() {
  return (
    <Container className="py-section-lg">
      <div className="animate-pulse space-y-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="bg-surface aspect-[3/4] w-full" />
          </div>
          <div className="space-y-6 lg:col-span-5">
            <div className="bg-surface h-4 w-24" />
            <div className="bg-surface h-10 w-3/4" />
            <div className="bg-surface h-6 w-1/3" />
            <div className="bg-surface h-px w-full" />
            <div className="bg-surface h-12 w-full" />
            <div className="bg-surface h-4 w-full" />
          </div>
        </div>
      </div>
    </Container>
  )
}
