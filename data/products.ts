import { Product } from '@/types/product'

export const baseProducts: Product[] = [
  {
    id: 'heritage-wool-blazer',
    name: 'Heritage Wool Blazer',
    description: 'Italian wool with a tailored silhouette and hand-finished lapels.',
    price: 520,
    category: 'Formal',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1200&q=80',
    badge: 'New Arrival',
    highlights: ['Half-canvas construction', 'Bemberg lining', 'Horn buttons'],
  },
  {
    id: 'midnight-tuxedo',
    name: 'Midnight Black Tuxedo',
    description: 'Modern tux with peak lapels and a refined satin finish.',
    price: 890,
    category: 'Formal',
    image: 'https://images.unsplash.com/photo-1509631171560-7e4bb40cb3a0?w=1200&q=80',
    badge: 'Limited',
    highlights: ['Slim profile', 'Satin peak lapel', 'Hand-tacked seams'],
  },
  {
    id: 'cashmere-topcoat',
    name: 'Cashmere Topcoat',
    description: 'Luxurious double-faced cashmere with a clean, minimalist cut.',
    price: 780,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&q=80',
    highlights: ['Double-faced cashmere', 'Hidden placket', 'Welt pockets'],
  },
  {
    id: 'weekend-suede-bomber',
    name: 'Weekend Suede Bomber',
    description: 'Supple suede bomber with ribbed trims and tonal hardware.',
    price: 610,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=1200&q=80',
    badge: 'Bestseller',
    highlights: ['Full-grain suede', 'Two-way zip', 'Ribbed collar & cuffs'],
  },
  {
    id: 'merino-crew',
    name: 'Merino Crew Knit',
    description: 'Fine-gauge merino sweater with a soft handfeel and tailored fit.',
    price: 220,
    category: 'Casual',
    image: 'https://images.unsplash.com/photo-1542293787938-4d273c3600cf?w=1200&q=80',
    highlights: ['Australian merino', 'Fully fashioned', 'Minimal pilling'],
  },
  {
    id: 'selvedge-denim',
    name: 'Selvedge Denim',
    description: '13oz Japanese selvedge with a classic straight taper.',
    price: 260,
    category: 'Casual',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80',
    badge: 'Editor’s Pick',
    highlights: ['13oz Japanese denim', 'Chain-stitched hems', 'Natural indigo'],
  },
  {
    id: 'city-oxford-shirt',
    name: 'City Oxford Shirt',
    description: 'Structured cotton oxford with mother-of-pearl buttons.',
    price: 160,
    category: 'Casual',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1200&q=80',
    highlights: ['Soft point collar', 'French placket', 'Tailored fit'],
  },
  {
    id: 'artisan-leather-brief',
    name: 'Artisan Leather Brief',
    description: 'Vegetable-tanned leather briefcase with brass hardware.',
    price: 450,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=1200&q=80',
    highlights: ['Veg-tan leather', 'Padded laptop sleeve', 'Removable strap'],
  },
]

export const allProducts: Product[] = baseProducts

export const featuredProducts: Product[] = baseProducts.filter((product) =>
  ['heritage-wool-blazer', 'weekend-suede-bomber', 'merino-crew'].includes(product.id)
)

export const getProductById = (id: string): Product | undefined =>
  baseProducts.find((product) => product.id === id)

