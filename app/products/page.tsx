'use client'

import { useState } from 'react'
import ProductCard from '@/components/ProductCard'
import { allProducts } from '@/data/products'
import { ProductCategory } from '@/types/product'

const categories: (ProductCategory | 'All')[] = ['All', 'Formal', 'Outerwear', 'Casual', 'Accessories']

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>('All')

  const filteredProducts = selectedCategory === 'All' 
    ? allProducts 
    : allProducts.filter(product => product.category === selectedCategory)

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            All Products
          </h1>
          <p className="text-charcoal-600 text-lg mb-8">
            Explore our complete collection
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 text-sm uppercase tracking-wider transition-colors ${
                  selectedCategory === category
                    ? 'bg-charcoal-900 text-white'
                    : 'bg-charcoal-100 text-charcoal-700 hover:bg-charcoal-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-charcoal-600 text-lg">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
