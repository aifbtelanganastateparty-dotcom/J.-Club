'use client'

import { useCart } from '@/context/CartContext'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2 } from 'lucide-react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCart()

  if (items.length === 0) {
    return (
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Your Cart
          </h1>
          <p className="text-charcoal-600 text-lg mb-8">
            Your cart is empty
          </p>
          <Link href="/products" className="btn-primary">
            Continue Shopping
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-12">
          Your Cart
        </h1>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-6 border-b border-charcoal-200 pb-6"
              >
                <div className="relative w-32 h-32 rounded-lg overflow-hidden bg-charcoal-100 flex-shrink-0">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <Link href={`/products/${item.product.id}`}>
                    <h3 className="text-xl font-semibold mb-2 hover:text-charcoal-600 transition-colors">
                      {item.product.name}
                    </h3>
                  </Link>
                  <p className="text-charcoal-600 mb-4">
                    ${item.product.price.toFixed(2)}
                  </p>
                  <div className="flex items-center gap-4">
                    <label className="text-sm font-medium">Quantity:</label>
                    <select
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(item.product.id, parseInt(e.target.value))
                      }
                      className="px-3 py-1 border border-charcoal-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-charcoal-900"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((qty) => (
                        <option key={qty} value={qty}>
                          {qty}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="ml-auto text-charcoal-600 hover:text-red-600 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="md:col-span-1">
            <div className="bg-charcoal-50 p-6 rounded-lg sticky top-24">
              <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="border-t border-charcoal-300 pt-4 flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button className="btn-primary w-full mb-4">
                Proceed to Checkout
              </button>
              <Link
                href="/products"
                className="block text-center text-charcoal-600 hover:text-charcoal-900 underline"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

