'use client'

import { useState } from 'react'
import { ShoppingBag, Check } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { Product } from '@/types/product'

type AddToCartButtonProps = {
  product: Product
  className?: string
}

export default function AddToCartButton({ product, className = '' }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addItem(product, 1)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const stateClasses = added ? 'bg-green-600 hover:bg-green-700' : ''

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      className={`btn-primary w-full py-4 flex items-center justify-center gap-2 text-lg ${stateClasses} ${className}`}
    >
      {added ? (
        <>
          <Check size={20} />
          Added to Cart
        </>
      ) : (
        <>
          <ShoppingBag size={20} />
          Add to Cart
        </>
      )}
    </button>
  )
}


