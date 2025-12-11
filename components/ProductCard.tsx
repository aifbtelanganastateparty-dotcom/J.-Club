import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/types/product'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="group">
      <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-charcoal-100 mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {product.badge && (
          <span className="absolute top-4 left-4 bg-charcoal-900 text-white px-3 py-1 text-xs uppercase tracking-wider">
            {product.badge}
          </span>
        )}
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-1 group-hover:text-charcoal-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-charcoal-600 text-sm mb-2 line-clamp-2">
          {product.description}
        </p>
        <p className="text-2xl font-semibold">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  )
}
