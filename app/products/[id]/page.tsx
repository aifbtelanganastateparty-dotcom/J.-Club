import Image from 'next/image'
import { notFound } from 'next/navigation'
import { allProducts } from '@/data/products'
import AddToCartButton from '@/components/AddToCartButton'

interface ProductPageProps {
  params: {
    id: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = allProducts.find((p) => p.id === params.id)

  if (!product) {
    notFound()
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="relative aspect-square rounded-lg overflow-hidden bg-charcoal-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              {product.name}
            </h1>
            <p className="text-3xl font-semibold text-charcoal-900 mb-6">
              ${product.price.toFixed(2)}
            </p>
            <div className="prose prose-lg max-w-none mb-8">
              <p className="text-charcoal-700 leading-relaxed mb-4">
                {product.description}
              </p>
              {product.highlights && product.highlights.length > 0 && (
                <ul className="mt-4 space-y-2 text-charcoal-700">
                  {product.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
              {product.badge && (
                <div className="mt-4">
                  <span className="inline-block bg-charcoal-900 text-white px-3 py-1 text-xs uppercase tracking-wider">
                    {product.badge}
                  </span>
                </div>
              )}
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium text-charcoal-900 mb-3">
                Size
              </label>
              <div className="flex gap-2">
                {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="w-12 h-12 border-2 border-charcoal-300 hover:border-charcoal-900 transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-charcoal-900"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </section>
  )
}

