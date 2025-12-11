'use client'

import Link from 'next/link'
import { ShoppingBag, Menu } from 'lucide-react'
import { useCart } from '@/context/CartContext'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/cart', label: 'Cart' },
]

export default function Header() {
  const { itemCount } = useCart()

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-charcoal-100">
      <div className="container-custom flex items-center justify-between py-4">
        <Link href="/" className="text-2xl font-serif font-bold tracking-widest">
          J. Club
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-sm uppercase tracking-[0.2em]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-charcoal-700 hover:text-charcoal-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 border border-charcoal-200 px-4 py-2 rounded-full text-sm uppercase tracking-[0.2em] hover:border-charcoal-400 transition"
          >
            <ShoppingBag size={18} />
            <span>Cart</span>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 inline-flex items-center justify-center h-6 min-w-6 rounded-full bg-charcoal-900 text-white text-xs px-1">
                {itemCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="md:hidden border border-charcoal-200 p-2 rounded-full text-charcoal-700"
            aria-label="Toggle navigation"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}

