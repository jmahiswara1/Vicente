import Image from 'next/image'

type Props = {
  images: string[]
  alt: string
}

export function ProductGallery({ images, alt }: Props) {
  return (
    <div className="space-y-4">
      {images.map((src, idx) => (
        <div key={src} className="bg-surface relative aspect-[3/4] w-full overflow-hidden">
          <Image
            src={src}
            alt={idx === 0 ? alt : ''}
            fill
            priority={idx === 0}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  )
}
