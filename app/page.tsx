import Link from 'next/link'
import Image from 'next/image'
import ProductCard from '@/components/ProductCard'
import { featuredProducts } from '@/data/products'

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-charcoal-900 text-white overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{ opacity: 0.9 }}
          >
            <source src="/video-1.mp4" type="video/mp4" />
          </video>
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-charcoal-900/10"></div>
        </div>
        <div className="relative z-10 text-center container-custom">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">
            J. Club
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light tracking-wider">
            Premium Clothing for the Modern Gentleman
          </p>
          <Link href="/products" className="btn-primary text-lg px-8 py-4 inline-block">
            Shop Collection
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Featured Collection
            </h2>
            <p className="text-charcoal-600 text-lg max-w-2xl mx-auto">
              Handpicked pieces that define luxury and sophistication
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/products" className="btn-secondary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-charcoal-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                Crafted for Excellence
              </h2>
              <p className="text-charcoal-700 text-lg mb-4 leading-relaxed">
                At J. Club, we believe in the art of fine tailoring and timeless design. 
                Each piece in our collection is carefully curated to embody sophistication, 
                quality, and style that transcends seasons.
              </p>
              <p className="text-charcoal-700 text-lg leading-relaxed">
                Our commitment to premium materials and exceptional craftsmanship ensures 
                that every garment is an investment in your wardrobe and your confidence.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&q=80"
                alt="Craftsmanship"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

