import type { Product } from '@/types'

export const SEED_PRODUCTS: Product[] = [
  {
    slug: 'sutera-blouse-bone',
    name: { id: 'Blus Sutera Bone', en: 'Bone Silk Blouse' },
    description: {
      id: 'Blus sutera Garut dengan potongan kimono yang longgar. Kerah datar, kancing tersembunyi.',
      en: 'Garut silk blouse with a relaxed kimono cut. Flat collar, hidden buttons.',
    },
    category: 'tops',
    price: 1850000,
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=1200&q=80',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1200&q=80',
    ],
    featured: true,
    materials: {
      id: 'Sutera Garut, 100% sutera alami. Ditenun di pabrik keluarga di Garut, Jawa Barat.',
      en: 'Garut silk, 100% natural silk. Woven at a family mill in Garut, West Java.',
    },
    care: {
      id: 'Cuci tangan dengan air dingin. Setrika suhu rendah. Jangan gunakan pemutih.',
      en: 'Hand wash in cold water. Iron on low heat. Do not bleach.',
    },
    shipping: {
      id: 'Dikirim dalam 2-3 hari kerja. Gratis untuk pesanan di atas Rp 1.500.000.',
      en: 'Ships within 2-3 business days. Free on orders above Rp 1,500,000.',
    },
    createdAt: '2026-02-04T08:00:00Z',
  },
  {
    slug: 'linen-tunic-stone',
    name: { id: 'Tunik Linen Stone', en: 'Stone Linen Tunic' },
    description: {
      id: 'Tunik linen Bali dengan saku tempel. Potongan A-line yang membebaskan.',
      en: 'Bali linen tunic with patch pockets. A relieving A-line cut.',
    },
    category: 'tops',
    price: 1450000,
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=80',
      'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=1200&q=80',
    ],
    featured: true,
    materials: {
      id: 'Linen Bali, 100% linen. Ditenun dalam batch kecil oleh pengrajin di Ubud.',
      en: 'Bali linen, 100% linen. Woven in small batches by artisans in Ubud.',
    },
    care: {
      id: 'Cuci mesin air dingin, putaran lembut. Keringkan di tempat teduh. Setrika sedang.',
      en: 'Machine wash cold, gentle cycle. Line dry in shade. Iron on medium.',
    },
    shipping: {
      id: 'Dikirim dalam 2-3 hari kerja. Gratis untuk pesanan di atas Rp 1.500.000.',
      en: 'Ships within 2-3 business days. Free on orders above Rp 1,500,000.',
    },
    createdAt: '2026-02-04T08:00:00Z',
  },
  {
    slug: 'wide-leg-trouser-ash',
    name: { id: 'Celana Lebar Ash', en: 'Ash Wide-leg Trouser' },
    description: {
      id: 'Celana lebar dari katun-linen dengan pinggang elastis tersembunyi.',
      en: 'Wide-leg trouser in cotton-linen with hidden elastic waist.',
    },
    category: 'bottoms',
    price: 1650000,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=1200&q=80',
      'https://images.unsplash.com/photo-1551803091-e20673f15770?w=1200&q=80',
    ],
    featured: true,
    materials: {
      id: 'Katun-linen, 55% katun 45% linen. Pinggang elastis tersembunyi.',
      en: 'Cotton-linen, 55% cotton 45% linen. Hidden elastic waist.',
    },
    care: {
      id: 'Cuci mesin air dingin. Keringkan di tempat teduh. Setrika sedang.',
      en: 'Machine wash cold. Line dry in shade. Iron on medium.',
    },
    shipping: {
      id: 'Dikirim dalam 2-3 hari kerja. Gratis untuk pesanan di atas Rp 1.500.000.',
      en: 'Ships within 2-3 business days. Free on orders above Rp 1,500,000.',
    },
    createdAt: '2026-02-10T08:00:00Z',
  },
  {
    slug: 'overcoat-fog',
    name: { id: 'Overcoat Fog', en: 'Fog Overcoat' },
    description: {
      id: 'Mantel panjang wol-katun, tanpa lapisan, untuk udara pagi yang sejuk.',
      en: 'Long unlined wool-cotton coat, suited for cool morning air.',
    },
    category: 'outerwear',
    price: 3450000,
    sizes: ['S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=1200&q=80',
      'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=1200&q=80',
    ],
    featured: true,
    materials: {
      id: 'Wol-katun, 60% wol 40% katun. Tanpa lapisan, ringan namun hangat.',
      en: 'Wool-cotton, 60% wool 40% cotton. Unlined, lightweight yet warm.',
    },
    care: {
      id: 'Khusus dry clean. Jangan cuci mesin. Simpan dengan gantung.',
      en: 'Dry clean only. Do not machine wash. Store hanging.',
    },
    shipping: {
      id: 'Dikirim dalam 3-5 hari kerja. Gratis untuk pesanan di atas Rp 1.500.000.',
      en: 'Ships within 3-5 business days. Free on orders above Rp 1,500,000.',
    },
    createdAt: '2026-02-12T08:00:00Z',
  },
  {
    slug: 'dress-pebble',
    name: { id: 'Gaun Pebble', en: 'Pebble Dress' },
    description: {
      id: 'Gaun midi dengan tali bahu, dijahit dari linen ringan tenunan Lombok.',
      en: 'Midi dress with shoulder ties, sewn from lightweight Lombok-woven linen.',
    },
    category: 'dresses',
    price: 2150000,
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1495385794356-15371f348c31?w=1200&q=80',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=80',
    ],
    featured: true,
    createdAt: '2026-02-18T08:00:00Z',
  },
  {
    slug: 'shirt-shell',
    name: { id: 'Kemeja Shell', en: 'Shell Shirt' },
    description: {
      id: 'Kemeja oversize dari katun lembut, dengan kancing kelapa alami.',
      en: 'Oversized shirt in soft cotton, with natural coconut buttons.',
    },
    category: 'tops',
    price: 1250000,
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=1200&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&q=80',
    ],
    featured: false,
    createdAt: '2026-02-20T08:00:00Z',
  },
  {
    slug: 'wrap-skirt-clay',
    name: { id: 'Rok Lilit Clay', en: 'Clay Wrap Skirt' },
    description: {
      id: 'Rok lilit dengan ikat samping, jatuh sepanjang betis.',
      en: 'Side-tie wrap skirt that falls along the calf.',
    },
    category: 'bottoms',
    price: 1350000,
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1200&q=80',
      'https://images.unsplash.com/photo-1574281570877-bd815ebb50a4?w=1200&q=80',
    ],
    featured: false,
    createdAt: '2026-02-25T08:00:00Z',
  },
  {
    slug: 'jacket-mist',
    name: { id: 'Jaket Mist', en: 'Mist Jacket' },
    description: {
      id: 'Jaket pendek tanpa kerah, dengan dua saku tempel di pinggul.',
      en: 'Collarless cropped jacket with two patch pockets at the hip.',
    },
    category: 'outerwear',
    price: 2650000,
    sizes: ['S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=1200&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1200&q=80',
    ],
    featured: false,
    createdAt: '2026-02-28T08:00:00Z',
  },
  {
    slug: 'tee-cream',
    name: { id: 'Kaos Cream', en: 'Cream Tee' },
    description: {
      id: 'Kaos lengan pendek dari katun pima, jatuh lurus.',
      en: 'Pima cotton short-sleeve tee with a straight drape.',
    },
    category: 'tops',
    price: 650000,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=1200&q=80',
      'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=1200&q=80',
    ],
    featured: false,
    createdAt: '2026-03-02T08:00:00Z',
  },
  {
    slug: 'scarf-sand',
    name: { id: 'Selendang Sand', en: 'Sand Scarf' },
    description: {
      id: 'Selendang panjang dari sutera-linen dengan ujung pinggir kasar.',
      en: 'Long silk-linen scarf with raw selvedge edges.',
    },
    category: 'accessories',
    price: 750000,
    sizes: ['One size'],
    images: [
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=1200&q=80',
      'https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?w=1200&q=80',
    ],
    featured: false,
    createdAt: '2026-03-05T08:00:00Z',
  },
  {
    slug: 'belt-walnut',
    name: { id: 'Sabuk Walnut', en: 'Walnut Belt' },
    description: {
      id: 'Sabuk kulit nabati, jahit tangan oleh pengrajin di Yogyakarta.',
      en: 'Vegetable-tanned leather belt, hand stitched by Yogyakarta artisans.',
    },
    category: 'accessories',
    price: 850000,
    sizes: ['S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=1200&q=80',
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1200&q=80',
    ],
    featured: false,
    createdAt: '2026-03-08T08:00:00Z',
  },
  {
    slug: 'dress-shadow',
    name: { id: 'Gaun Shadow', en: 'Shadow Dress' },
    description: {
      id: 'Gaun panjang berbahan katun tencel, lengan tiga perempat, kerah tinggi.',
      en: 'Long tencel-cotton dress with three quarter sleeves and a high collar.',
    },
    category: 'dresses',
    price: 2350000,
    sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80',
      'https://images.unsplash.com/photo-1485231183945-fffde7cc051e?w=1200&q=80',
    ],
    featured: true,
    createdAt: '2026-03-10T08:00:00Z',
  },
]
